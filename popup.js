document.addEventListener('DOMContentLoaded', () => {
    loadSubscriptions();

    document.getElementById('subForm').addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('serviceName').value.trim();
        const cost = parseFloat(document.getElementById('serviceCost').value);
        const expiry = document.getElementById('expiryDate').value;

        if (!name || isNaN(cost) || !expiry) return;

        const newSub = {
            id: Date.now().toString(),
            name,
            cost,
            expiry
        };

        chrome.storage.sync.get(['subscriptions'], (data) => {
            const subs = data.subscriptions || [];
            subs.push(newSub);
            chrome.storage.sync.set({ subscriptions: subs }, () => {
                document.getElementById('subForm').reset();
                loadSubscriptions();
            });
        });
    });
});

function loadSubscriptions() {
    chrome.storage.sync.get(['subscriptions'], (data) => {
        const subs = data.subscriptions || [];
        const listEl = document.getElementById('subList');
        const totalEl = document.getElementById('totalSpend');
        listEl.innerHTML = '';

        let total = 0;

        if (subs.length === 0) {
            listEl.innerHTML = '<p style="color: #8b949e; font-size: 0.85rem; text-align: center; padding: 10px;">No active subscriptions tracked.</p>';
            totalEl.textContent = '$0.00';
            return;
        }

        subs.forEach(sub => {
            total += sub.cost;
            const item = document.createElement('div');
            item.className = 'sub-item';

            // Calculate days remaining
            const today = new Date();
            const expDate = new Date(sub.expiry);
            const diffTime = expDate - today;
            const diffDays = Math.ceil(diffTime / (1000 * 60 * 60 * 24));

            let statusText = `Renews in ${diffDays} days`;
            let statusColor = '#8b949e';
            if (diffDays <= 3 && diffDays >= 0) {
                statusText = `⚠️ Renews in ${diffDays} days!`;
                statusColor = '#ff3366';
            } else if (diffDays < 0) {
                statusText = `⚠️ Renewal overdue!`;
                statusColor = '#ff3366';
            }

            item.innerHTML = `
                <div class="sub-info">
                    <h4>${sub.name}</h4>
                    <p style="color: ${statusColor}; font-weight: 500;">${statusText}</p>
                </div>
                <div class="sub-right">
                    <span class="sub-price">$${sub.cost.toFixed(2)}</span>
                    <button class="delete-btn" onclick="deleteSub('${sub.id}')">&times;</button>
                </div>
            `;
            listEl.appendChild(item);
        });

        totalEl.textContent = `$${total.toFixed(2)}`;
    });
}

window.deleteSub = function(id) {
    chrome.storage.sync.get(['subscriptions'], (data) => {
        let subs = data.subscriptions || [];
        subs = subs.filter(sub => sub.id !== id);
        chrome.storage.sync.set({ subscriptions: subs }, () => {
            loadSubscriptions();
        });
    });
};
