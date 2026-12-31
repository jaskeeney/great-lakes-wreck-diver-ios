from pathlib import Path
import json, shutil, re, plistlib, os
root=Path(__file__).resolve().parents[1]
app=root/'ios/App/App'
assets=app/'Assets.xcassets'
icons=assets/'AppIcon.appiconset'
icons.mkdir(parents=True,exist_ok=True)
for f in icons.iterdir():
    if f.is_file(): f.unlink()
shutil.copy(root/'assets/AppIcon.png',icons/'AppIcon.png')
(icons/'Contents.json').write_text(json.dumps({'images':[{'filename':'AppIcon.png','idiom':'universal','platform':'ios','size':'1024x1024'}],'info':{'author':'xcode','version':1}},indent=2))
plist=app/'Info.plist'
with plist.open('rb') as f: p=plistlib.load(f)
p['CFBundleDisplayName']='Great Lakes Wreck Diver'
p['GADApplicationIdentifier']='ca-app-pub-3940256099942544~1458002511'
p['GADDelayAppMeasurementInit']=True
p['SKAdNetworkItems']=[{'SKAdNetworkIdentifier':'cstr6suwn9.skadnetwork'}]
p['UISupportedInterfaceOrientations']=['UIInterfaceOrientationPortrait']
p['UISupportedInterfaceOrientations~ipad']=['UIInterfaceOrientationPortrait']
p['UIRequiresFullScreen']=True
# Keep scene adoption even if a later Capacitor sync restores older defaults.
p.pop('UIMainStoryboardFile',None)
p['UIApplicationSceneManifest']={
    'UIApplicationSupportsMultipleScenes':False,
    'UISceneConfigurations':{'UIWindowSceneSessionRoleApplication':[{
        'UISceneConfigurationName':'Default Configuration',
        'UISceneDelegateClassName':'$(PRODUCT_MODULE_NAME).SceneDelegate',
        'UISceneStoryboardFile':'Main'}]}
}
with plist.open('wb') as f: plistlib.dump(p,f)
project=root/'ios/App/App.xcodeproj/project.pbxproj'
s=project.read_text()
s=re.sub(r'TARGETED_DEVICE_FAMILY\s*=\s*[^;]+;', 'TARGETED_DEVICE_FAMILY = "1,2";',s)
version=json.loads((root/'package.json').read_text())['version']
if not re.fullmatch(r'[0-9]+\.[0-9]+\.[0-9]+',version): raise ValueError('Invalid marketing version')
s=re.sub(r'MARKETING_VERSION\s*=\s*[^;]+;', f'MARKETING_VERSION = {version};',s)
build=os.environ.get('BUILD_NUMBER','1')
if not re.fullmatch(r'[1-9][0-9]*',build): raise ValueError('Invalid build number')
s=re.sub(r'CURRENT_PROJECT_VERSION\s*=\s*[^;]+;', f'CURRENT_PROJECT_VERSION = {build};',s)
project.write_text(s)
# Change splash background to match the dark underwater opening; preserve storyboard structure.
splash=app/'Base.lproj/LaunchScreen.storyboard'
if splash.exists():
    text=splash.read_text()
    text=re.sub(r'<color key="backgroundColor"[^>]*/>', '<color key="backgroundColor" red="0.027" green="0.106" blue="0.129" alpha="1" colorSpace="custom" customColorSpace="sRGB"/>',text)
    splash.write_text(text)
# Replace the default Capacitor splash imagery with our own centered artwork.
splashset=assets/'Splash.imageset'
if splashset.exists():
    files=json.loads((splashset/'Contents.json').read_text()).get('images',[])
    for e in files:
        if e.get('filename'): shutil.copy(root/'assets/Launch.png',splashset/e['filename'])
print('Configured iPhone and iPad app, icon, launch artwork and display name.')
