document.addEventListener('DOMContentLoaded', () => {
    const bitcoinCountElement = document.getElementById('bitcoin-count');
    const clickBtn = document.getElementById('click-btn');
    const upgradeBtn = document.getElementById('upgrade-btn');

    let bitcoinCount = 0;
    let upgradeCost = 10;
    let bitcoinsPerSecond = 0;

    clickBtn.addEventListener('click', () => {
        bitcoinCount++;
        updateBitcoinCount();
    });

    upgradeBtn.addEventListener('click', () => {
        if (bitcoinCount >= upgradeCost) {
            bitcoinCount -= upgradeCost;
            bitcoinsPerSecond++;
            upgradeCost = Math.ceil(upgradeCost * 1.5);
            updateBitcoinCount();
            updateUpgradeButton();
        }
    });

    function updateBitcoinCount() {
        bitcoinCountElement.textContent = Math.floor(bitcoinCount);
    }

    function updateUpgradeButton() {
        upgradeBtn.textContent = `Buy Upgrade (Cost: ${upgradeCost} Bitcoins)`;
    }

    setInterval(() => {
        bitcoinCount += bitcoinsPerSecond;
        updateBitcoinCount();
    }, 1000);
});