chrome.runtime.onInstalled.addListener(() => {
    console.log("SubGuardian Extension Installed.");
    // Set up daily alarm check
    chrome.alarms.create('checkRenewals', { periodInMinutes: 1440 });
});

chrome.alarms.onAlarm.addListener((alarm) => {
    if (alarm.name === 'checkRenewals') {
        chrome.storage.sync.get(['subscriptions'], (data) => {
            const subs = data.subscriptions || [];
            const today = new Date();

            subs.forEach(sub => {
                const expDate = new Date(sub.expiry);
                const diffTime = expDate - today;
                const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

                if (diffDays === 3 || diffDays === 1) {
                    chrome.notifications.create({
                        type: 'basic',
                        iconUrl: 'icon.png',
                        title: `⚠️ Subscription Renewal Alert`,
                        message: `Your trial or subscription for ${sub.name} ($${sub.cost}) renews in ${diffDays} day(s)!`
                    });
                }
            });
        });
    }
});
