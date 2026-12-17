// Copies the website (../site) into www/ so Capacitor can package it. The AdSense ads.txt and the admin page are not needed in the app.
const fs = require("fs"), path = require("path");
const src = path.join(__dirname, "..", "..", "site"), dst = path.join(__dirname, "..", "www");
fs.rmSync(dst, { recursive: true, force: true });
fs.cpSync(src, dst, { recursive: true });
for (const f of ["ads.txt", "admin.html", "_redirects"]) fs.rmSync(path.join(dst, f), { force: true });
fs.rmSync(path.join(dst, "js", "admin.js"), { force: true });
console.log("Copied site to www");
