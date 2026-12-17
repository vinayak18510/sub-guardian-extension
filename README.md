# SubGuardian — Free Trial & Subscription Watcher

A lightweight, consumer-facing browser extension built with Manifest V3 to help users track recurring subscriptions, monitor free trials, and avoid unwanted automatic renewal charges.

---

## 🚀 Features
- **Subscription Tracking:** Log service names, monthly costs, and renewal/expiry dates.
- **Dynamic Countdown Badges:** Automatically calculates days remaining until renewal, highlighting urgent items.
- **Smart Background Alerts:** Service worker alarms that check subscription timelines daily and trigger browser notifications before trials convert to paid plans.
- **Sync Storage:** Persists user data securely across browser sessions using `chrome.storage.sync`.

---

## 🛠️ Tech Stack
- **Manifest Version:** 3
- **Languages:** JavaScript (ES6+), HTML5, CSS3
- **APIs:** Chrome Storage, Chrome Alarms, Chrome Notifications

---

## 📦 How to Load in Your Browser (Brave / Chrome / Edge)

1. Open your browser and go to `chrome://extensions/` (or `brave://extensions/`).
2. Turn on **Developer mode** in the top right corner.
3. Click **Load unpacked** in the top left.
4. Select the folder: `C:\Users\vinay\sub-guardian-extension`
5. The SubGuardian icon will appear in your browser toolbar! Click it to start tracking subscriptions.
