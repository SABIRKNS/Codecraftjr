// Run after "npx cap add android". Adds the AdMob app ID and removes the advertising-ID permission (apps for children must not use it).
const fs = require("fs"), path = require("path");
const file = path.join(__dirname, "..", "android", "app", "src", "main", "AndroidManifest.xml");
let x = fs.readFileSync(file, "utf8");
const appId = process.env.ADMOB_APP_ID || "ca-app-pub-3940256099942544~3347511713"; // Google's TEST app id
if (!x.includes('xmlns:tools')) x = x.replace("<manifest ", '<manifest xmlns:tools="http://schemas.android.com/tools" ');
if (!x.includes("com.google.android.gms.ads.APPLICATION_ID"))
  x = x.replace("</application>", `    <meta-data android:name="com.google.android.gms.ads.APPLICATION_ID" android:value="${appId}"/>\n    </application>`);
if (!x.includes("AD_ID"))
  x = x.replace("</manifest>", `    <uses-permission android:name="com.google.android.gms.permission.AD_ID" tools:node="remove"/>\n</manifest>`);
fs.writeFileSync(file, x);
console.log("Patched manifest with AdMob app id:", appId);
