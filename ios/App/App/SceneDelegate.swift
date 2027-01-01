import UIKit
import Capacitor
import WebKit
import StoreKit
import UniformTypeIdentifiers
import UserNotifications

// UIKit creates the single application window from Main.storyboard, as
// declared in UIApplicationSceneManifest. The storyboard's initial view
// controller is the existing Capacitor bridge; do not create a second bridge.
class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
    private let diveHaptics = DiveHapticHandler()
    private let diveNative = DiveNativeHandler()
    private weak var hapticController: WKUserContentController?

    // Use the storyboard-owned web view; do not create or replace the Capacitor bridge.
    func sceneDidBecomeActive(_ scene: UIScene) {
        installNativeBridge(attempt: 0)
    }

    private func installNativeBridge(attempt: Int) {
        guard let root = window?.rootViewController?.viewIfLoaded,
              let webView = findWebView(in: root) else {
            if attempt < 8 {
                DispatchQueue.main.asyncAfter(deadline: .now() + 0.25) { [weak self] in
                    self?.installNativeBridge(attempt: attempt + 1)
                }
            }
            return
        }
        let controller = webView.configuration.userContentController
        guard hapticController !== controller else { return }
        hapticController?.removeScriptMessageHandler(forName: "diveHaptic")
        hapticController?.removeScriptMessageHandler(forName: "diveNative111")
        controller.add(diveHaptics, name: "diveHaptic")
        controller.add(diveNative, name: "diveNative111")
        diveNative.attach(webView: webView, presenter: window?.rootViewController)
        hapticController = controller
        webView.evaluateJavaScript("window.__diveStoreUpdate111?.()") { _, _ in }
    }

    private func findWebView(in view: UIView) -> WKWebView? {
        if let webView = view as? WKWebView { return webView }
        for subview in view.subviews {
            if let webView = findWebView(in: subview) { return webView }
        }
        return nil
    }

    func scene(_ scene: UIScene, willConnectTo session: UISceneSession,
               options connectionOptions: UIScene.ConnectionOptions) {
        guard scene is UIWindowScene else { return }
        // Preserve the Capacitor 8.0 URL/universal-link forwarding path.
        if !connectionOptions.urlContexts.isEmpty {
            self.scene(scene, openURLContexts: connectionOptions.urlContexts)
        }
        for activity in connectionOptions.userActivities {
            self.scene(scene, continue: activity)
        }
    }

    func scene(_ scene: UIScene, openURLContexts URLContexts: Set<UIOpenURLContext>) {
        for context in URLContexts {
            var options: [UIApplication.OpenURLOptionsKey: Any] = [
                .openInPlace: context.options.openInPlace
            ]
            if let source = context.options.sourceApplication {
                options[.sourceApplication] = source
            }
            if let annotation = context.options.annotation {
                options[.annotation] = annotation
            }
            _ = ApplicationDelegateProxy.shared.application(
                UIApplication.shared, open: context.url, options: options)
        }
    }

    func scene(_ scene: UIScene, continue userActivity: NSUserActivity) {
        _ = ApplicationDelegateProxy.shared.application(
            UIApplication.shared, continue: userActivity, restorationHandler: { _ in })
    }
}


// Game-only tactile feedback. Devices without a haptic engine fall back silently.
private final class DiveHapticHandler: NSObject, WKScriptMessageHandler {
    private var last = Date.distantPast
    func userContentController(_ userContentController: WKUserContentController,
                               didReceive message: WKScriptMessage) {
        guard message.name == "diveHaptic", message.frameInfo.isMainFrame,
              let level = message.body as? String,
              ["critical", "warning", "success"].contains(level),
              Date().timeIntervalSince(last) > 0.5 else { return }
        last = Date()
        DispatchQueue.main.async {
            let feedback = UINotificationFeedbackGenerator()
            feedback.notificationOccurred(level == "critical" ? .error : (level == "success" ? .success : .warning))
        }
    }
}

// Native Apple purchasing and user-authorized Files access. The app's local save is
// still owned by the existing Capacitor web view. No remote service or secret is required.
private final class DiveNativeHandler: NSObject, WKScriptMessageHandler, UIDocumentPickerDelegate {
    private weak var webView: WKWebView?
    private weak var presenter: UIViewController?
    private var listener: Task<Void, Never>?
    private var pending: [String: StoreKit.Transaction] = [:]
    private var pickerID: String?
    private var pickerMode: String?
    private var tempExport: URL?
    private let prefix = "com.keeneydiving.deepblue."
    private let allowed = ["vacation.chuuk","vacation.florida","vacation.caribbean","vacation.scapa","vacation.cave","vacation.worldwide","technical.pass","cash.2500","cash.6000","cash.18000","cash.40000","cash.100000","supporter","cosmetic.drysuit","cosmetic.finbcd","cosmetic.vintage","cosmetic.boat","cosmetic.shop","cosmetic.diver","business.advanced"]
    private let bookmarkKey = "GLWD.BackupFolder.111"
    private let filePrefix = "GLWD-backup-"
    private var productIDs: [String] { allowed.map { prefix + $0 } }
    private var appFolder: URL {
        FileManager.default.urls(for: .documentDirectory, in: .userDomainMask)[0].appendingPathComponent("Great Lakes Wreck Diver Backups", isDirectory: true)
    }

    func attach(webView: WKWebView, presenter: UIViewController?) {
        self.webView = webView
        self.presenter = presenter
        guard listener == nil else { return }
        listener = Task { @MainActor [weak self] in
            for await result in StoreKit.Transaction.updates {
                guard !Task.isCancelled else { break }
                if case .verified(let tx) = result, let self = self, self.productIDs.contains(tx.productID) {
                    if tx.revocationDate == nil { self.pending[String(tx.id)] = tx }
                    self.webView?.evaluateJavaScript("window.__diveStoreUpdate111?.()") { _, _ in }
                }
            }
        }
    }
    deinit { listener?.cancel() }

    func userContentController(_ controller: WKUserContentController, didReceive message: WKScriptMessage) {
        guard message.name == "diveNative111", message.frameInfo.isMainFrame,
              let data = message.body as? [String: Any], let id = data["id"] as? String,
              let action = data["action"] as? String, id.count < 30 else { return }
        // Handler is registered only on the local Capacitor bridge, never on arbitrary pages.
        guard message.frameInfo.securityOrigin.protocol == "capacitor" || webView?.url?.scheme == "capacitor" else { return }
        Task { @MainActor [weak self] in
            guard let self = self else { return }
            do {
                switch action {
                case "store":
                    self.reply(id, result: try await self.storeState())
                case "restore":
                    try await AppStore.sync()
                    self.reply(id, result: try await self.storeState())
                case "purchase":
                    guard let productID = data["product"] as? String, self.productIDs.contains(productID),
                          let product = try await Product.products(for: [productID]).first else {
                        self.reply(id, error: "This product is not configured or unavailable from Apple."); return
                    }
                    var status = "Purchase status updated."
                    switch try await product.purchase() {
                    case .success(let verification):
                        switch verification {
                        case .verified(let tx):
                            self.pending[String(tx.id)] = tx
                            status = "Verified by Apple."
                        case .unverified:
                            status = "Apple could not verify the transaction. Nothing was unlocked."
                        }
                    case .userCancelled: status = "Purchase cancelled."
                    case .pending: status = "Purchase pending Apple approval."
                    @unknown default: status = "Purchase status unavailable."
                    }
                    var response = try await self.storeState()
                    response["message"] = status
                    self.reply(id, result: response)
                case "ack":
                    for txID in (data["transactions"] as? [String] ?? []).prefix(100) {
                        if let tx = self.pending.removeValue(forKey: txID) { await tx.finish() }
                    }
                    self.reply(id, result: ["message": "Acknowledged"])
                case "folder":
                    self.presentPicker(id: id, mode: "folder", picker: UIDocumentPickerViewController(forOpeningContentTypes: [.folder], asCopy: false))
                case "import":
                    self.presentPicker(id: id, mode: "import", picker: UIDocumentPickerViewController(forOpeningContentTypes: [.json], asCopy: true))
                case "export":
                    guard let text = data["text"] as? String, let name = data["name"] as? String,
                          text.utf8.count <= 12_000_000,
                          ["Great-Lakes-Wreck-Diver-Backup.json","Great-Lakes-Dive-Log.csv","Great-Lakes-Beta-Feedback.txt"].contains(name) else {
                        self.reply(id, error: "Invalid export file."); return
                    }
                    let dir = FileManager.default.temporaryDirectory.appendingPathComponent(UUID().uuidString, isDirectory: true)
                    try FileManager.default.createDirectory(at: dir, withIntermediateDirectories: true)
                    let url = dir.appendingPathComponent(name)
                    try Data(text.utf8).write(to: url, options: .atomic)
                    self.tempExport = url
                    self.presentPicker(id: id, mode: "export", picker: UIDocumentPickerViewController(forExporting: [url], asCopy: true))
                case "backup":
                    guard let text = data["text"] as? String, text.utf8.count <= 12_000_000 else {
                        self.reply(id, error: "Invalid backup."); return
                    }
                    self.reply(id, result: ["message": try self.saveBackup(text)])
                case "entitlements120":
                    self.reply(id, result: ["entitlements": await self.verifiedEntitlements120()])
                case "notify120":
                    let enabled = data["enabled"] as? Bool ?? false
                    let center = UNUserNotificationCenter.current()
                    let reminderID = "glwd.weekly.expedition"
                    if !enabled {
                        center.removePendingNotificationRequests(withIdentifiers: [reminderID])
                        self.reply(id, result: ["enabled": false, "message": "Weekly reminder disabled."])
                        return
                    }
                    let granted = try await center.requestAuthorization(options: [.alert, .sound])
                    guard granted else {
                        self.reply(id, result: ["enabled": false, "message": "Notifications are not permitted. You can change this in iOS Settings."])
                        return
                    }
                    let content = UNMutableNotificationContent()
                    content.title = "Great Lakes Wreck Diver"
                    content.body = "A new week of optional expeditions and challenges is ready."
                    content.sound = .default
                    var date = DateComponents()
                    date.weekday = 2
                    date.hour = 9
                    let trigger = UNCalendarNotificationTrigger(dateMatching: date, repeats: true)
                    try await center.add(UNNotificationRequest(identifier: reminderID, content: content, trigger: trigger))
                    self.reply(id, result: ["enabled": true, "message": "Weekly reminders enabled for Mondays at 9 AM."])
                case "sharedBackups120":
                    self.reply(id, result: ["backups": try self.sharedBackups120()])
                case "backups":
                    let files = self.backupFiles(self.appFolder).prefix(5)
                    let backups = files.compactMap { try? String(contentsOf: $0, encoding: .utf8) }
                    self.reply(id, result: ["backups": backups])
                default: self.reply(id, error: "Unknown native operation.")
                }
            } catch {
                self.reply(id, error: error.localizedDescription)
            }
        }
    }

    @MainActor private func verifiedEntitlements120() async -> [String] {
        var entitlements: [String] = []
        for await result in StoreKit.Transaction.currentEntitlements {
            if case .verified(let tx) = result, productIDs.contains(tx.productID), tx.revocationDate == nil {
                entitlements.append(tx.productID)
            }
        }
        return entitlements
    }

    @MainActor private func storeState() async throws -> [String: Any] {
        let entitlements = await verifiedEntitlements120()
        // Product lookup can fail offline without preventing receipt verification.
        let products = (try? await Product.products(for: productIDs)) ?? []
        for await result in StoreKit.Transaction.unfinished {
            if case .verified(let tx) = result, productIDs.contains(tx.productID), tx.revocationDate == nil {
                pending[String(tx.id)] = tx
            }
        }
        let transactions: [[String: String]] = pending.values.filter { $0.revocationDate == nil }.map { tx in
            var environment = "Production"
            if #available(iOS 16.0, *) {
                if tx.environment == .sandbox { environment = "Sandbox" }
                else if tx.environment == .xcode { environment = "Xcode" }
            } else if Bundle.main.appStoreReceiptURL?.lastPathComponent == "sandboxReceipt" {
                environment = "Sandbox"
            }
            return ["id": String(tx.id), "product": tx.productID, "environment": environment]
        }
        return ["products": products.map { ["id": $0.id, "price": $0.displayPrice] },
                "entitlements": entitlements, "transactions": transactions]
    }

    @MainActor private func reply(_ id: String, result: [String: Any] = [:], error: String? = nil) {
        var data: [String: Any] = ["id": id, "result": result]
        if let error = error { data["error"] = error }
        guard let bytes = try? JSONSerialization.data(withJSONObject: data),
              let json = String(data: bytes, encoding: .utf8) else { return }
        webView?.evaluateJavaScript("window.__diveNative111?.(" + json + ")") { _, _ in }
    }

    @MainActor private func presentPicker(id: String, mode: String, picker: UIDocumentPickerViewController) {
        guard pickerID == nil, let presenter = presenter else {
            reply(id, error: "A file picker is already open or unavailable."); return
        }
        pickerID = id
        pickerMode = mode
        picker.delegate = self
        picker.allowsMultipleSelection = false
        var top = presenter
        while let presented = top.presentedViewController { top = presented }
        top.present(picker, animated: true)
    }

    func documentPicker(_ controller: UIDocumentPickerViewController, didPickDocumentsAt urls: [URL]) {
        guard let id = pickerID, let mode = pickerMode else { return }
        pickerID = nil; pickerMode = nil
        Task { @MainActor [weak self] in
            guard let self = self else { return }
            defer { self.cleanExport() }
            guard let url = urls.first else { self.reply(id, error: "No file selected."); return }
            let scoped = url.startAccessingSecurityScopedResource()
            defer { if scoped { url.stopAccessingSecurityScopedResource() } }
            do {
                if mode == "folder" {
                    let bookmark = try url.bookmarkData(options: .minimalBookmark, includingResourceValuesForKeys: nil, relativeTo: nil)
                    UserDefaults.standard.set(bookmark, forKey: self.bookmarkKey)
                    self.reply(id, result: ["message": "Backup folder selected."])
                } else if mode == "import" {
                    let size = try url.resourceValues(forKeys: [.fileSizeKey]).fileSize ?? 0
                    guard size <= 12_000_000 else { self.reply(id, error: "Backup too large."); return }
                    let data = try Data(contentsOf: url)
                    guard data.count <= 12_000_000, let text = String(data: data, encoding: .utf8) else {
                        self.reply(id, error: "Invalid backup file."); return
                    }
                    self.reply(id, result: ["text": text])
                } else {
                    self.reply(id, result: ["message": "File exported."])
                }
            } catch { self.reply(id, error: error.localizedDescription) }
        }
    }
    func documentPickerWasCancelled(_ controller: UIDocumentPickerViewController) {
        guard let id = pickerID else { return }
        pickerID = nil; pickerMode = nil
        Task { @MainActor [weak self] in self?.cleanExport(); self?.reply(id, error: "File selection cancelled.") }
    }
    private func cleanExport() {
        if let url = tempExport { try? FileManager.default.removeItem(at: url.deletingLastPathComponent()) }
        tempExport = nil
    }
    private func backupFiles(_ directory: URL) -> [URL] {
        let urls = (try? FileManager.default.contentsOfDirectory(at: directory, includingPropertiesForKeys: nil)) ?? []
        return urls.filter { $0.lastPathComponent.hasPrefix(filePrefix) && $0.pathExtension == "json" }
            .sorted { $0.lastPathComponent > $1.lastPathComponent }
    }
    private func writeBackup(_ contents: Data, directory: URL, name: String) throws {
        try FileManager.default.createDirectory(at: directory, withIntermediateDirectories: true)
        try contents.write(to: directory.appendingPathComponent(name), options: .atomic)
        for old in backupFiles(directory).dropFirst(5) { try? FileManager.default.removeItem(at: old) }
    }
    private func sharedBackups120() throws -> [String] {
        guard let bookmark = UserDefaults.standard.data(forKey: bookmarkKey) else {
            throw NSError(domain: "GLWD", code: 1, userInfo: [NSLocalizedDescriptionKey: "Select the shared Files folder first."])
        }
        var stale = false
        let url = try URL(resolvingBookmarkData: bookmark, options: [], relativeTo: nil, bookmarkDataIsStale: &stale)
        guard url.startAccessingSecurityScopedResource() else {
            throw NSError(domain: "GLWD", code: 2, userInfo: [NSLocalizedDescriptionKey: "Reselect the shared Files folder."])
        }
        defer { url.stopAccessingSecurityScopedResource() }
        if stale {
            let data = try url.bookmarkData(options: .minimalBookmark, includingResourceValuesForKeys: nil, relativeTo: nil)
            UserDefaults.standard.set(data, forKey: bookmarkKey)
        }
        let folder = url.appendingPathComponent("Great Lakes Wreck Diver Backups", isDirectory: true)
        var result: [String] = []
        var waiting = false
        var total = 0
        for file in backupFiles(folder).prefix(5) {
            if let values = try? file.resourceValues(forKeys: [.isUbiquitousItemKey, .ubiquitousItemDownloadingStatusKey, .fileSizeKey]) {
                if values.isUbiquitousItem == true && values.ubiquitousItemDownloadingStatus == .notDownloaded {
                    try? FileManager.default.startDownloadingUbiquitousItem(at: file)
                    waiting = true
                    continue
                }
                if (values.fileSize ?? 0) > 12_000_000 { continue }
            }
            if let data = try? Data(contentsOf: file), data.count <= 12_000_000,
               total + data.count <= 24_000_000, let text = String(data: data, encoding: .utf8) {
                result.append(text)
                total += data.count
            }
        }
        if result.isEmpty && waiting {
            throw NSError(domain: "GLWD", code: 3, userInfo: [NSLocalizedDescriptionKey: "iCloud files are downloading. Try Review shared saves again shortly."])
        }
        return result
    }
    private func saveBackup(_ text: String) throws -> String {
        let data = Data(text.utf8)
        let name = filePrefix + String(Int(Date().timeIntervalSince1970 * 1000)) + "-" + String(UUID().uuidString.prefix(8)) + ".json"
        try writeBackup(data, directory: appFolder, name: name)
        guard let bookmark = UserDefaults.standard.data(forKey: bookmarkKey) else {
            return "Backup saved on this device. Choose an external Files folder for extra protection."
        }
        do {
            var stale = false
            let url = try URL(resolvingBookmarkData: bookmark, options: [], relativeTo: nil, bookmarkDataIsStale: &stale)
            guard url.startAccessingSecurityScopedResource() else { return "Backup saved locally; reselect your external Files folder." }
            defer { url.stopAccessingSecurityScopedResource() }
            if stale {
                let newBookmark = try url.bookmarkData(options: .minimalBookmark, includingResourceValuesForKeys: nil, relativeTo: nil)
                UserDefaults.standard.set(newBookmark, forKey: bookmarkKey)
            }
            try writeBackup(data, directory: url.appendingPathComponent("Great Lakes Wreck Diver Backups", isDirectory: true), name: name)
            return "Backup saved locally and to your selected Files folder."
        } catch {
            return "Backup saved locally. External Files folder unavailable; please reselect it."
        }
    }
}
