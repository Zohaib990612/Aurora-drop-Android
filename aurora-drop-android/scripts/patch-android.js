const fs=require('fs');
const path=require('path');
const root=path.join(__dirname,'..','android','app','src','main');
const manifest=path.join(root,'AndroidManifest.xml');
let xml=fs.readFileSync(manifest,'utf8');
xml=xml.replace(/<activity([\s\S]*?)android:name="\.MainActivity"([\s\S]*?)>/, (m,a,b)=>{
  let tag='<activity'+a+'android:name=".MainActivity"'+b;
  if(!tag.includes('android:screenOrientation')) tag=tag.replace('>', ' android:screenOrientation="portrait">');
  return tag;
});
fs.writeFileSync(manifest,xml);
const javaDir=path.join(root,'java','com','auroradrop','game');
fs.mkdirSync(javaDir,{recursive:true});
const java=`package com.auroradrop.game;\n\nimport android.os.Bundle;\nimport android.view.View;\nimport android.webkit.JavascriptInterface;\nimport com.getcapacitor.BridgeActivity;\n\npublic class MainActivity extends BridgeActivity {\n  @Override public void onCreate(Bundle savedInstanceState) {\n    super.onCreate(savedInstanceState);\n    getWindow().getDecorView().setSystemUiVisibility(\n      View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN |\n      View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN |\n      View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);\n    getBridge().getWebView().addJavascriptInterface(new Object() {\n      @JavascriptInterface public void exitApp() { runOnUiThread(() -> finish()); }\n    }, "AndroidBridge");\n  }\n  @Override public void onWindowFocusChanged(boolean hasFocus) {\n    super.onWindowFocusChanged(hasFocus);\n    if (hasFocus) getWindow().getDecorView().setSystemUiVisibility(\n      View.SYSTEM_UI_FLAG_IMMERSIVE_STICKY | View.SYSTEM_UI_FLAG_FULLSCREEN |\n      View.SYSTEM_UI_FLAG_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_FULLSCREEN |\n      View.SYSTEM_UI_FLAG_LAYOUT_HIDE_NAVIGATION | View.SYSTEM_UI_FLAG_LAYOUT_STABLE);\n  }\n}\n`;
fs.writeFileSync(path.join(javaDir,'MainActivity.java'),java);
