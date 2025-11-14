document.addEventListener('DOMContentLoaded', () => {
    // --- DOM Elements ---
    const bitcoinCountElement = document.getElementById('bitcoin-count');
    const clickBtn = document.getElementById('click-btn');
    const clickUpgradeBtn = document.getElementById('click-upgrade-btn');
    const autoMinerBtn = document.getElementById('auto-miner-btn');
    const prestigeBtn = document.getElementById('prestige-btn');
    const prestigePointsElement = document.getElementById('prestige-points');
    const achievementsList = document.getElementById('achievements-list');

    // --- Game State Variables ---
    let gameState = {
        bitcoinCount: 0,
        clickPower: 1,
        clickUpgradeCost: 10,
        autoMinerCost: 25,
        bitcoinsPerSecond: 0,
        prestigePoints: 0,
        prestigeCost: 1000000,
        totalClicks: 0,
        totalBitcoinsEarned: 0
    };

    // --- Achievements ---
    const achievements = [
        { name: 'First Click', condition: () => gameState.totalClicks >= 1, unlocked: false },
        { name: 'Bitcoin Beginner', condition: () => gameState.totalBitcoinsEarned >= 100, unlocked: false },
        { name: 'Millionaire', condition: () => gameState.totalBitcoinsEarned >= 1000000, unlocked: false },
        { name: 'First Prestige', condition: () => gameState.prestigePoints >= 1, unlocked: false },
    ];

    // --- Event Listeners ---
    clickBtn.addEventListener('click', () => {
        gameState.bitcoinCount += gameState.clickPower;
        gameState.totalClicks++;
        gameState.totalBitcoinsEarned += gameState.clickPower;
        updateAll();
    });

    clickUpgradeBtn.addEventListener('click', () => {
        if (gameState.bitcoinCount >= gameState.clickUpgradeCost) {
            gameState.bitcoinCount -= gameState.clickUpgradeCost;
            gameState.clickPower++;
            gameState.clickUpgradeCost = Math.ceil(gameState.clickUpgradeCost * 1.8);
            updateAll();
        }
    });

    autoMinerBtn.addEventListener('click', () => {
        if (gameState.bitcoinCount >= gameState.autoMinerCost) {
            gameState.bitcoinCount -= gameState.autoMinerCost;
            gameState.bitcoinsPerSecond++;
            gameState.autoMinerCost = Math.ceil(gameState.autoMinerCost * 1.5);
            updateAll();
        }
    });

    prestigeBtn.addEventListener('click', () => {
        if (gameState.bitcoinCount >= gameState.prestigeCost) {
            const newPrestigePoints = Math.floor(Math.log10(gameState.bitcoinCount));
            gameState.prestigePoints += newPrestigePoints;
            resetGameForPrestige();
            updateAll();
        }
    });

    // --- Update Functions ---
    function updateBitcoinCount() {
        const prestigeBonus = 1 + (gameState.prestigePoints * 0.1);
        const finalBps = gameState.bitcoinsPerSecond * prestigeBonus;
        const passiveEarnings = finalBps / 10;
        gameState.bitcoinCount += passiveEarnings;
        gameState.totalBitcoinsEarned += passiveEarnings;

        bitcoinCountElement.textContent = Math.floor(gameState.bitcoinCount);
    }

    function updateUI() {
        bitcoinCountElement.textContent = Math.floor(gameState.bitcoinCount);
        clickUpgradeBtn.textContent = `Upgrade Click (Cost: ${gameState.clickUpgradeCost})`;
        autoMinerBtn.textContent = `Buy Miner (Cost: ${gameState.autoMinerCost})`;
        prestigeBtn.textContent = `Prestige (Cost: ${gameState.prestigeCost.toLocaleString()})`;
        prestigePointsElement.textContent = gameState.prestigePoints;

        // Trigger flash animation
        bitcoinCountElement.classList.add('flash');
        setTimeout(() => bitcoinCountElement.classList.remove('flash'), 500);
    }

    function checkAchievements() {
        achievements.forEach(ach => {
            if (!ach.unlocked && ach.condition()) {
                ach.unlocked = true;
                const li = document.createElement('li');
                li.textContent = ach.name;
                achievementsList.appendChild(li);
            }
        });
    }

    function updateAll() {
        updateUI();
        checkAchievements();
    }

    // --- Game Logic Functions ---
    function resetGameForPrestige() {
        gameState.bitcoinCount = 0;
        gameState.clickPower = 1;
        gameState.clickUpgradeCost = 10;
        gameState.autoMinerCost = 25;
        gameState.bitcoinsPerSecond = 0;
        gameState.prestigeCost = Math.ceil(gameState.prestigeCost * 10);
    }

    // --- Game Loop ---
    setInterval(() => {
        updateBitcoinCount();
        updateAll();
    }, 100);

    // Initial UI setup
    updateAll();
});