# CodeSprouts: setup guide

What you have:

- `site/` is the website: the course (ages 5-20, with Calm mode), parent login, learner profiles, progress saved online, ads, and the admin dashboard (`/admin.html`).
- `android-app/` turns the same site into an Android app, with a native AdMob banner. It shares the same logins and progress as the website.
- `setup/firestore.rules` are the database security rules.
- `site-only.zip` is just the `site` folder, ready to drag into Netlify.

Everything below is point and click. Do the steps in this order.

## 1. Firebase (logins and saved progress). About 10 minutes, free

1. Go to https://console.firebase.google.com and click **Add project**. Name it CodeSprouts. You can switch Google Analytics off.
2. In the left menu open **Build > Authentication > Get started > Email/Password**, switch it on, Save.
3. Open **Build > Firestore Database > Create database**. Choose a location near you and **Production mode**.
4. In Firestore open the **Rules** tab. Delete what is there, paste everything from `setup/firestore.rules`, and press **Publish**.
5. Click the gear icon > **Project settings**. Under **Your apps** click the web icon `</>`, name it CodeSprouts, and register it. Copy the four values `apiKey`, `authDomain`, `projectId`, `appId`.
6. Open `site/site-config.js` in Notepad (or any text editor), paste the four values between the quotes, and save.

## 2. Put it on Netlify

1. Go to https://app.netlify.com/drop (log in).
2. Drag the **site** folder (not the zip) onto the page. In a minute you get a web address like `something.netlify.app`.
3. Back in Firebase: **Authentication > Settings > Authorized domains > Add domain** and add that Netlify address (without https://). Logins will not work until you do this.
4. Optional: in Netlify, **Domain management** lets you add your own domain.
5. Whenever you change a file, drag the folder onto the same site's **Deploys** page to update it.

## 3. Make yourself the admin

1. Open your site, tap **Create account**, and make an account with your email. (Admin uses the same login.)
2. Open `your-site/admin.html` and sign in. It will say "not an admin yet" and show a long ID. Copy it.
3. In Firebase Firestore click **Start collection**, name it `admins`, and for **Document ID** paste the ID. Add no fields (if it insists on one, add a field `ok` = true). Save.
4. Refresh `admin.html`. You now see learners, progress, content stats and settings.

## 4. Ads

**Website (AdSense)**

1. In AdSense go to **Sites** and add your Netlify address. Create one **Display ad unit** (Ads > By ad unit) and note its numeric ad unit ID.
2. Open `site/ads.txt` and put your publisher ID (the numbers after `ca-pub-`) in place of the zeros. Redeploy.
3. Optional but recommended for site verification: paste your `ca-pub-...` into the empty `google-adsense-account` line in `site/index.html`. Redeploy.
4. In `admin.html` > **Settings and ads**: tick **Show ads**, paste your publisher ID and ad unit ID, Save. Ads appear on the next page load.
5. Because this is a children's site, in AdSense set the site as **child-directed** (Sites > your site > Site settings). The app also marks every ad request as child-directed.

Where ads show: the grown-ups area and the bottom of the course map. Never inside lessons, missions or quizzes, and never for Calm mode learners. This is deliberate: it keeps the course usable for sensory-sensitive learners and keeps you inside Google's rules for children's content. Google may review the site, and you are responsible for following AdSense policy.

**Android (AdMob)**

AdSense is not allowed inside apps, so the Android app uses AdMob. Create an AdMob app and a **Banner** ad unit, and paste the banner ID (`ca-app-pub-.../...`) in the admin settings. The AdMob **app ID** (with a `~`) goes in GitHub as described below. Until then, Google test ads are used.

## 5. Android app

You need a free GitHub account.

1. On GitHub create a **new repository** (private is fine).
2. Upload the whole project folder contents (`site`, `android-app`, `.github`, `setup`) with **Add file > Upload files**. Make sure the `.github` folder is included.
3. Optional: **Settings > Secrets and variables > Actions > Variables > New variable** named `ADMOB_APP_ID` with your AdMob app ID.
4. Go to the **Actions** tab, choose **Build Android APK**, press **Run workflow**. After a few minutes, open the finished run and download **CodeSprouts-debug-apk**.
5. Copy the APK to an Android phone and open it (allow installs from this source when asked). It uses the same accounts and progress as the website.

That gives you a test APK. To put it on Google Play you also need a Play Console developer account (one-time fee), a signed release build, and to pass Google Play's **Families policy** review because children use it. Ask me and I will prepare the release build and checklist.

## Things to know

- The Firebase connection, the Android build and live ads were written but could not be tested in my workspace (it cannot reach Google servers). The website, login screens, learner profiles, sync logic, Calm mode, ads placement and admin dashboard were tested against a stand-in database. Expect to fix small things on the first real run, and tell me what you see.
- The AI helper is switched off here as you chose. The Hint button and Fix-it library replace it.
- Calm mode and the ages 15-20 option are a starting point. The same JavaScript course serves ages 5-20 (Sparks 5-8, Explorers 9-11, Builders 12-20). I'm not a clinician: please try it with autistic learners and their families and with an occupational therapist or special educator, and adjust. Tell me what to change.
- `site/privacy.html` is a template. Fill in the highlighted parts and have it checked for your country before launch.
- The admin dashboard is protected by Firebase rules, not by hiding the page. Never add someone to the `admins` collection unless you want them to see all learners.
