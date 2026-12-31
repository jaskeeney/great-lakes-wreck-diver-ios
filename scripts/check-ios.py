#!/usr/bin/env python3
"""Static checks for the native iOS startup configuration, usable on CI."""
from pathlib import Path
import json
import plistlib
import re
import xml.etree.ElementTree as ET

root = Path(__file__).resolve().parents[1]
app = root / "ios/App/App"
info = plistlib.loads((app / "Info.plist").read_bytes())
project = (root / "ios/App/App.xcodeproj/project.pbxproj").read_text()
scene = info["UIApplicationSceneManifest"]
assert scene["UIApplicationSupportsMultipleScenes"] is False
assert "UIMainStoryboardFile" not in info, "Legacy launch storyboard must not be configured"
configs = scene["UISceneConfigurations"]["UIWindowSceneSessionRoleApplication"]
assert len(configs) == 1
assert configs[0]["UISceneConfigurationName"] == "Default Configuration"
assert configs[0]["UISceneDelegateClassName"] == "$(PRODUCT_MODULE_NAME).SceneDelegate"
assert configs[0]["UISceneStoryboardFile"] == "Main"
main = ET.parse(app / "Base.lproj/Main.storyboard").getroot()
root_id = main.attrib["initialViewController"]
controllers = [e for e in main.iter("viewController") if e.get("id") == root_id]
assert len(controllers) == 1
assert controllers[0].get("customClass") == "CAPBridgeViewController"
assert controllers[0].get("customModule") == "Capacitor"
delegate = (app / "AppDelegate.swift").read_text()
scene_delegate = (app / "SceneDelegate.swift").read_text()
assert "configurationForConnecting" in delegate and "SceneDelegate.self" in delegate
assert "UIWindowSceneDelegate" in scene_delegate and "var window: UIWindow?" in scene_delegate
assert "UIWindow(windowScene:" not in scene_delegate, "Storyboard must be sole window owner"
assert "CAPBridgeViewController()" not in scene_delegate, "Do not create duplicate bridge"
for file in ["AppDelegate.swift", "SceneDelegate.swift"]:
    assert (app / file).is_file()
    regex = rf"([0-9A-F]{{24}}) /\* {re.escape(file)} in Sources \*/ = \{{isa = PBXBuildFile; fileRef = ([0-9A-F]{{24}})"
    build_id, file_id = re.search(regex, project).groups()
    assert f"{build_id} /* {file} in Sources */," in project
    assert f"{file_id} /* {file} */," in project
assert project.count("PRODUCT_BUNDLE_IDENTIFIER = com.keeneydiving.deepblue;") == 2
version = json.loads((root / "package.json").read_text())["version"]
assert re.findall(r"MARKETING_VERSION\s*=\s*([^;]+);", project) == [version, version]
assert re.findall(r'TARGETED_DEVICE_FAMILY\s*=\s*"([^"]+)";', project) == ["1,2", "1,2"]
assert info["UISupportedInterfaceOrientations~ipad"] == ["UIInterfaceOrientationPortrait"]
config = json.loads((root / "capacitor.config.json").read_text())
assert config["appId"] == "com.keeneydiving.deepblue"
assert config["server"] == {"hostname":"localhost","iosScheme":"capacitor"}
assert (root / "index.html").read_bytes() == (root / "www/index.html").read_bytes()
print(f"iOS {version} static checks passed: scene manifest, storyboard, scene delegate target membership, bundle identity, and marketing version.")
