import UIKit
import Capacitor
import WebKit

// UIKit creates the single application window from Main.storyboard, as
// declared in UIApplicationSceneManifest. The storyboard's initial view
// controller is the existing Capacitor bridge; do not create a second bridge.
class SceneDelegate: UIResponder, UIWindowSceneDelegate {
    var window: UIWindow?
    private let diveHaptics = DiveHapticHandler()
    private weak var hapticController: WKUserContentController?

    // Use the storyboard-owned web view; do not create or replace the Capacitor bridge.
    func sceneDidBecomeActive(_ scene: UIScene) {
        guard let root = window?.rootViewController?.viewIfLoaded,
              let webView = findWebView(in: root) else { return }
        let controller = webView.configuration.userContentController
        guard hapticController !== controller else { return }
        hapticController?.removeScriptMessageHandler(forName: "diveHaptic")
        controller.add(diveHaptics, name: "diveHaptic")
        hapticController = controller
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
              ["critical", "warning"].contains(level),
              Date().timeIntervalSince(last) > 0.5 else { return }
        last = Date()
        DispatchQueue.main.async {
            let feedback = UINotificationFeedbackGenerator()
            feedback.notificationOccurred(level == "critical" ? .error : .warning)
        }
    }
}
