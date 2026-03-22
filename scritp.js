// Dummy Shareholders Data (36 shareholders with random shares)
const shareholders = [
    { id: 1, name: "John Anderson", shares: 1250, price: 45.20, eps: 2.85, pe: 15.86 },
    { id: 2, name: "Sarah Johnson", shares: 890, price: 52.75, eps: 3.42, pe: 15.42 },
    { id: 3, name: "Michael Chen", shares: 2100, price: 38.90, eps: 2.41, pe: 16.14 },
    { id: 4, name: "Emily Davis", shares: 450, price: 67.30, eps: 4.85, pe: 13.88 },
    { id: 5, name: "David Wilson", shares: 1675, price: 41.50, eps: 2.93, pe: 14.16 },
    { id: 6, name: "Lisa Martinez", shares: 3200, price: 29.85, eps: 1.92, pe: 15.55 },
    { id: 7, name: "James Taylor", shares: 780, price: 73.20, eps: 5.21, pe: 14.05 },
    { id: 8, name: "Patricia Brown", shares: 560, price: 88.45, eps: 6.34, pe: 13.95 },
    { id: 9, name: "Robert Garcia", shares: 1950, price: 34.60, eps: 2.23, pe: 15.52 },
    { id: 10, name: "Jennifer Miller", shares: 430, price: 94.30, eps: 7.12, pe: 13.25 },
    { id: 11, name: "William Rodriguez", shares: 2840, price: 26.75, eps: 1.68, pe: 15.92 },
    { id: 12, name: "Elizabeth Martinez", shares: 620, price: 56.90, eps: 3.89, pe: 14.63 },
    { id: 13, name: "Richard Hernandez", shares: 1450, price: 47.15, eps: 3.12, pe: 15.11 },
    { id: 14, name: "Susan Lopez", shares: 390, price: 102.50, eps: 7.85, pe: 13.06 },
    { id: 15, name: "Thomas Gonzalez", shares: 1730, price: 39.40, eps: 2.56, pe: 15.39 },
    { id: 16, name: "Jessica Wilson", shares: 820, price: 63.75, eps: 4.43, pe: 14.39 },
    { id: 17, name: "Charles Anderson", shares: 510, price: 81.20, eps: 5.67, pe: 14.32 },
    { id: 18, name: "Karen Thomas", shares: 2350, price: 31.50, eps: 1.98, pe: 15.91 },
    { id: 19, name: "Christopher Jackson", shares: 680, price: 71.85, eps: 5.03, pe: 14.28 },
    { id: 20, name: "Nancy White", shares: 420, price: 97.60, eps: 7.34, pe: 13.30 },
    { id: 21, name: "Daniel Harris", shares: 1920, price: 36.25, eps: 2.34, pe: 15.49 },
    { id: 22, name: "Betty Martin", shares: 750, price: 58.40, eps: 4.02, pe: 14.53 },
    { id: 23, name: "Paul Thompson", shares: 1130, price: 43.90, eps: 2.89, pe: 15.19 },
    { id: 24, name: "Sandra Garcia", shares: 480, price: 78.30, eps: 5.45, pe: 14.37 },
    { id: 25, name: "Mark Martinez", shares: 1670, price: 40.15, eps: 2.68, pe: 14.98 },
    { id: 26, name: "Ashley Robinson", shares: 540, price: 86.75, eps: 6.12, pe: 14.17 },
    { id: 27, name: "Steven Clark", shares: 2030, price: 33.80, eps: 2.15, pe: 15.72 },
    { id: 28, name: "Kimberly Lewis", shares: 710, price: 62.50, eps: 4.28, pe: 14.60 },
    { id: 29, name: "Edward Lee", shares: 890, price: 55.20, eps: 3.75, pe: 14.72 },
    { id: 30, name: "Donna Walker", shares: 380, price: 105.30, eps: 8.12, pe: 12.97 },
    { id: 31, name: "Brian Hall", shares: 1540, price: 44.65, eps: 2.98, pe: 14.98 },
    { id: 32, name: "Carol Allen", shares: 620, price: 69.80, eps: 4.85, pe: 14.39 },
    { id: 33, name: "Kevin Young", shares: 1880, price: 37.45, eps: 2.41, pe: 15.54 },
    { id: 34, name: "Laura King", shares: 510, price: 82.90, eps: 5.89, pe: 14.07 },
    { id: 35, name: "Jason Wright", shares: 2750, price: 28.60, eps: 1.83, pe: 15.63 },
    { id: 36, name: "Megan Scott", shares: 430, price: 92.40, eps: 6.78, pe: 13.63 }
];

// User data
let userData = {
    name: "Felix Rowland",
    address: "11 Grims Road, NYC",
    investorProfile: "Accredited Investor",
    transactionHistory: [],
    portfolio: [],
    availableBalance: 0,
    waitingPeriodEnds: null,
    tradingEnabled: false
};

// Real-time price simulation
let priceUpdateInterval;
let marketChart;
let portfolioChart;
let performanceChart;

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initializeUser();
    initializeEventListeners();
    startPriceSimulation();
    loadShareholdersTable();
    updateUI();
    startCountdownTimer();
    initializeCharts();
});

// Initialize user with waiting period (7 days from now)
function initializeUser() {
    const now = new Date();
    userData.waitingPeriodEnds = new Date(now.getTime() + 7 * 24 * 60 * 60 * 1000);
    userData.tradingEnabled = false;
    
    // Load saved data from localStorage
    const savedData = localStorage.getItem('tradingPlatformData');
    if (savedData) {
        const parsed = JSON.parse(savedData);
        userData.portfolio = parsed.portfolio || [];
        userData.transactionHistory = parsed.transactionHistory || [];
        userData.availableBalance = parsed.availableBalance || 0;
    }
}

// Event Listeners
function initializeEventListeners() {
    // Navigation
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const page = link.dataset.page;
            switchPage(page);
        });
    });
    
    // Search functionality
    document.getElementById('searchShareholder')?.addEventListener('input', (e) => {
        filterShareholders(e.target.value);
    });
    
    // Order type toggles
    document.getElementById('buyOrderType')?.addEventListener('change', (e) => {
        const limitPriceGroup = document.getElementById('buyLimitPriceGroup');
        limitPriceGroup.style.display = e.target.value === 'limit' ? 'block' : 'none';
        updateBuyEstimate();
    });
    
    document.getElementById('sellOrderType')?.addEventListener('change', (e) => {
        const limitPriceGroup = document.getElementById('sellLimitPriceGroup');
        limitPriceGroup.style.display = e.target.value === 'limit' ? 'block' : 'none';
        updateSellEstimate();
    });
    
    // Quantity inputs
    document.getElementById('buyQuantity')?.addEventListener('input', updateBuyEstimate);
    document.getElementById('buyShareholder')?.addEventListener('change', updateBuyEstimate);
    document.getElementById('buyLimitPrice')?.addEventListener('input', updateBuyEstimate);
    
    document.getElementById('sellQuantity')?.addEventListener('input', updateSellEstimate);
    document.getElementById('sellShareholder')?.addEventListener('change', updateSellEstimate);
    document.getElementById('sellLimitPrice')?.addEventListener('input', updateSellEstimate);
    
    // Order submissions
    document.getElementById('buyOrderForm')?.addEventListener('submit', handleBuyOrder);
    document.getElementById('sellOrderForm')?.addEventListener('submit', handleSellOrder);
    
    // History filter
    document.getElementById('historyFilter')?.addEventListener('change', filterHistory);
}

// Switch between pages
function switchPage(pageName) {
    document.querySelectorAll('.page').forEach(page => {
        page.classList.remove('active');
    });
    document.getElementById(pageName).classList.add('active');
    
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
        if (link.dataset.page === pageName) {
            link.classList.add('active');
        }
    });
    
    // Refresh data when switching pages
    if (pageName === 'portfolio') {
        updatePortfolioPage();
    } else if (pageName === 'history') {
        updateHistoryPage();
    } else if (pageName === 'trade') {
        updateTradePage();
    }
}

// Load shareholders table
function loadShareholdersTable() {
    const tbody = document.getElementById('shareholdersList');
    if (!tbody) return;
    
    tbody.innerHTML = '';
    shareholders.forEach(shareholder => {
        const row = tbody.insertRow();
        const totalValue = shareholder.shares * shareholder.price;
        
        row.innerHTML = `
            <td><strong>${shareholder.name}</strong></td>
            <td>${shareholder.shares.toLocaleString()}</td>
            <td>$${shareholder.price.toFixed(2)}</td>
            <td>$${totalValue.toLocaleString()}</td>
            <td>$${shareholder.eps.toFixed(2)}</td>
            <td>${shareholder.pe.toFixed(2)}</td>
            <td><button class="btn-small" onclick="quickTrade(${shareholder.id})">Trade</button></td>
        `;
    });
}

// Filter shareholders
function filterShareholders(searchTerm) {
    const tbody = document.getElementById('shareholdersList');
    if (!tbody) return;
    
    const filtered = shareholders.filter(s => 
        s.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    
    tbody.innerHTML = '';
    filtered.forEach(shareholder => {
        const row = tbody.insertRow();
        const totalValue = shareholder.shares * shareholder.price;
        
        row.innerHTML = `
            <td><strong>${shareholder.name}</strong></td>
            <td>${shareholder.shares.toLocaleString()}</td>
            <td>$${shareholder.price.toFixed(2)}</td>
            <td>$${totalValue.toLocaleString()}</td>
            <td>$${shareholder.eps.toFixed(2)}</td>
            <td>${shareholder.pe.toFixed(2)}</td>
            <td><button class="btn-small" onclick="quickTrade(${shareholder.id})">Trade</button></td>
        `;
    });
}

// Quick trade from shareholders table
window.quickTrade = function(shareholderId) {
    const shareholder = shareholders.find(s => s.id === shareholderId);
    if (shareholder) {
        switchPage('trade');
        const buySelect = document.getElementById('buyShareholder');
        if (buySelect) {
            buySelect.value = shareholderId;
            updateBuyEstimate();
        }
        showNotification(`Ready to trade ${shareholder.name}`, 'info');
    }
};

// Update UI elements
function updateUI() {
    // Update balance displays
    const balanceElements = ['availableBalance', 'availableBalanceTrade'];
    balanceElements.forEach(id => {
        const el = document.getElementById(id);
        if (el) el.textContent = `$${userData.availableBalance.toFixed(2)}`;
    });
    
    // Update portfolio value
    const portfolioValue = calculatePortfolioValue();
    document.getElementById('portfolioValue').textContent = `$${portfolioValue.toFixed(2)}`;
    document.getElementById('portfolioValueSummary').textContent = `$${portfolioValue.toFixed(2)}`;
    
    // Update transaction count
    document.getElementById('transactionCount').textContent = userData.transactionHistory.length;
    
    // Update total return
    const totalInvested = calculateTotalInvested();
    const totalReturn = portfolioValue - totalInvested;
    document.getElementById('totalReturn').textContent = `${totalReturn >= 0 ? '+' : ''}$${totalReturn.toFixed(2)}`;
    
    // Update total holdings
    const totalHoldings = userData.portfolio.reduce((sum, item) => sum + item.quantity, 0);
    document.getElementById('totalHoldings').textContent = totalHoldings;
    document.getElementById('totalInvested').textContent = `$${totalInvested.toFixed(2)}`;
}

// Calculate portfolio value
function calculatePortfolioValue() {
    let total = 0;
    userData.portfolio.forEach(holding => {
        const shareholder = shareholders.find(s => s.id === holding.shareholderId);
        if (shareholder) {
            total += holding.quantity * shareholder.price;
        }
    });
    return total;
}

// Calculate total invested
function calculateTotalInvested() {
    let total = 0;
    userData.portfolio.forEach(holding => {
        total += holding.quantity * holding.averagePrice;
    });
    return total;
}

// Start countdown timer
function startCountdownTimer() {
    function updateTimer() {
        const now = new Date();
        const timeLeft = userData.waitingPeriodEnds - now;
        
        if (timeLeft <= 0) {
            userData.tradingEnabled = true;
            document.getElementById('days').textContent = '00';
            document.getElementById('hours').textContent = '00';
            document.getElementById('minutes').textContent = '00';
            document.getElementById('seconds').textContent = '00';
            
            // Enable trading buttons
            const buyBtn = document.getElementById('buyBtn');
            const sellBtn = document.getElementById('sellBtn');
            if (buyBtn) buyBtn.disabled = false;
            if (sellBtn) sellBtn.disabled = false;
            
            // Show notification once
            if (!userData.notificationShown) {
                showNotification('Your 7-day waiting period is complete! You can now start trading.', 'success');
                userData.notificationShown = true;
            }
            return;
        }
        
        userData.tradingEnabled = false;
        const days = Math.floor(timeLeft / (1000 * 60 * 60 * 24));
        const hours = Math.floor((timeLeft % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((timeLeft % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((timeLeft % (1000 * 60)) / 1000);
        
        document.getElementById('days').textContent = String(days).padStart(2, '0');
        document.getElementById('hours').textContent = String(hours).padStart(2, '0');
        document.getElementById('minutes').textContent = String(minutes).padStart(2, '0');
        document.getElementById('seconds').textContent = String(seconds).padStart(2, '0');
        
        // Disable trading buttons
        const buyBtn = document.getElementById('buyBtn');
        const sellBtn = document.getElementById('sellBtn');
        if (buyBtn) buyBtn.disabled = true;
        if (sellBtn) sellBtn.disabled = true;
    }
    
    updateTimer();
    setInterval(updateTimer, 1000);
}

// Start price simulation (random price fluctuations)
function startPriceSimulation() {
    priceUpdateInterval = setInterval(() => {
        shareholders.forEach(shareholder => {
            // Random price change between -2% and +2%
            const change = (Math.random() - 0.5) * 0.04;
            const newPrice = shareholder.price * (1 + change);
            shareholder.price = Math.max(0.01, parseFloat(newPrice.toFixed(2)));
            
            // Update EPS and PE ratio accordingly
            shareholder.eps = parseFloat((shareholder.eps * (1 + change * 0.5)).toFixed(2));
            shareholder.pe = parseFloat((shareholder.price / shareholder.eps).toFixed(2));
        });
        
        // Update UI if on relevant pages
        const activePage = document.querySelector('.page.active').id;
        if (activePage === 'dashboard') {
            loadShareholdersTable();
            updateMarketChart();
        } else if (activePage === 'portfolio') {
            updatePortfolioPage();
        } else if (activePage === 'trade') {
            updateTradePage();
        }
        
        updateUI();
        updatePortfolioChart();
        updatePerformanceChart();
        
        // Show price change notification (occasionally)
        if (Math.random() < 0.1) {
            const randomShareholder = shareholders[Math.floor(Math.random() * shareholders.length)];
            showNotification(`${randomShareholder.name} price changed to $${randomShareholder.price.toFixed(2)}`, 'info');
        }
    }, 5000);
}

// Handle buy order
function handleBuyOrder(e) {
    e.preventDefault();
    
    if (!userData.tradingEnabled) {
        showNotification('Please wait for the 7-day waiting period to complete before trading.', 'warning');
        return;
    }
    
    const shareholderId = parseInt(document.getElementById('buyShareholder').value);
    const orderType = document.getElementById('buyOrderType').value;
    const quantity = parseInt(document.getElementById('buyQuantity').value);
    const limitPrice = orderType === 'limit' ? parseFloat(document.getElementById('buyLimitPrice').value) : null;
    
    const shareholder = shareholders.find(s => s.id === shareholderId);
    if (!shareholder) {
        showNotification('Please select a shareholder', 'error');
        return;
    }
    
    let executionPrice;
    if (orderType === 'market') {
        executionPrice = shareholder.price;
    } else {
        executionPrice = limitPrice;
        if (limitPrice < shareholder.price) {
            showNotification(`Limit order placed at $${limitPrice}. Will execute when price reaches this level.`, 'info');
            // In a real app, we'd store this as a pending order
            addToTransactionHistory(shareholderId, shareholder.name, 'buy', orderType, quantity, limitPrice, limitPrice * quantity * 0.001);
            updateUI();
            saveToLocalStorage();
            return;
        }
    }
    
    const totalCost = executionPrice * quantity;
    const fees = totalCost * 0.001; // 0.1% fee
    
    if (totalCost + fees > userData.availableBalance) {
        showNotification('Insufficient balance!', 'error');
        return;
    }
    
    // Execute order
    userData.availableBalance -= (totalCost + fees);
    
    // Update portfolio
    const existingHolding = userData.portfolio.find(p => p.shareholderId === shareholderId);
    if (existingHolding) {
        const totalShares = existingHolding.quantity + quantity;
        const totalValue = (existingHolding.quantity * existingHolding.averagePrice) + (quantity * executionPrice);
        existingHolding.averagePrice = totalValue / totalShares;
        existingHolding.quantity = totalShares;
    } else {
        userData.portfolio.push({
            shareholderId: shareholderId,
            shareholderName: shareholder.name,
            quantity: quantity,
            averagePrice: executionPrice
        });
    }
    
    addToTransactionHistory(shareholderId, shareholder.name, 'buy', orderType, quantity, executionPrice, fees);
    showNotification(`Successfully bought ${quantity} shares of ${shareholder.name} at $${executionPrice.toFixed(2)}`, 'success');
    
    updateUI();
    saveToLocalStorage();
    
    // Reset form
    document.getElementById('buyOrderForm').reset();
    document.getElementById('buyLimitPriceGroup').style.display = 'none';
}

// Handle sell order
function handleSellOrder(e) {
    e.preventDefault();
    
    if (!userData.tradingEnabled) {
        showNotification('Please wait for the 7-day waiting period to complete before trading.', 'warning');
        return;
    }
    
    const shareholderId = parseInt(document.getElementById('sellShareholder').value);
    const orderType = document.getElementById('sellOrderType').value;
    const quantity = parseInt(document.getElementById('sellQuantity').value);
    const limitPrice = orderType === 'limit' ? parseFloat(document.getElementById('sellLimitPrice').value) : null;
    
    const shareholder = shareholders.find(s => s.id === shareholderId);
    const holding = userData.portfolio.find(p => p.shareholderId === shareholderId);
    
    if (!holding || holding.quantity < quantity) {
        showNotification('Insufficient shares to sell!', 'error');
        return;
    }
    
    let executionPrice;
    if (orderType === 'market') {
        executionPrice = shareholder.price;
    } else {
        executionPrice = limitPrice;
        if (limitPrice > shareholder.price) {
            showNotification(`Limit order placed at $${limitPrice}. Will execute when price reaches this level.`, 'info');
            addToTransactionHistory(shareholderId, shareholder.name, 'sell', orderType, quantity, limitPrice, limitPrice * quantity * 0.001);
            updateUI();
            saveToLocalStorage();
            return;
        }
    }
    
    const totalRevenue = executionPrice * quantity;
    const fees = totalRevenue * 0.001;
    const profit = (executionPrice - holding.averagePrice) * quantity;
    
    // Execute order
    userData.availableBalance += (totalRevenue - fees);
    
    // Update portfolio
    if (holding.quantity === quantity) {
        userData.portfolio = userData.portfolio.filter(p => p.shareholderId !== shareholderId);
    } else {
        holding.quantity -= quantity;
    }
    
    addToTransactionHistory(shareholderId, shareholder.name, 'sell', orderType, quantity, executionPrice, fees);
    showNotification(`Successfully sold ${quantity} shares of ${shareholder.name} at $${executionPrice.toFixed(2)}. Profit: $${profit.toFixed(2)}`, 'success');
    
    updateUI();
    saveToLocalStorage();
    
    // Reset form
    document.getElementById('sellOrderForm').reset();
    document.getElementById('sellLimitPriceGroup').style.display = 'none';
}

// Add to transaction history
function addToTransactionHistory(shareholderId, shareholderName, type, orderType, quantity, price, fees) {
    const transaction = {
        id: Date.now(),
        date: new Date(),
        shareholderId,
        shareholderName,
        type,
        orderType,
        quantity,
        price,
        total: price * quantity,
        fees,
        status: 'Executed'
    };
    
    userData.transactionHistory.unshift(transaction);
}

// Update trade page
function updateTradePage() {
    // Populate buy dropdown
    const buySelect = document.getElementById('buyShareholder');
    if (buySelect) {
        buySelect.innerHTML = '<option value="">Select a shareholder...</option>';
        shareholders.forEach(s => {
            buySelect.innerHTML += `<option value="${s.id}">${s.name} - $${s.price.toFixed(2)}</option>`;
        });
    }
    
    // Populate sell dropdown with owned shares
    const sellSelect = document.getElementById('sellShareholder');
    if (sellSelect) {
        sellSelect.innerHTML = '<option value="">Select a holding...</option>';
        userData.portfolio.forEach(holding => {
            const shareholder = shareholders.find(s => s.id === holding.shareholderId);
            if (shareholder) {
                sellSelect.innerHTML += `<option value="${holding.shareholderId}">${shareholder.name} - ${holding.quantity} shares @ $${shareholder.price.toFixed(2)}</option>`;
            }
        });
    }
    
    updateBuyEstimate();
    updateSellEstimate();
}

// Update buy estimate
function updateBuyEstimate() {
    const shareholderId = parseInt(document.getElementById('buyShareholder')?.value);
    const quantity = parseInt(document.getElementById('buyQuantity')?.value) || 0;
    const orderType = document.getElementById('buyOrderType')?.value;
    let price = 0;
    
    if (shareholderId) {
        const shareholder = shareholders.find(s => s.id === shareholderId);
        if (shareholder) {
            if (orderType === 'market') {
                price = shareholder.price;
            } else {
                price = parseFloat(document.getElementById('buyLimitPrice')?.value) || 0;
            }
        }
    }
    
    const total = price * quantity;
    document.getElementById('buyEstimatedCost').textContent = `$${total.toFixed(2)}`;
}

// Update sell estimate
function updateSellEstimate() {
    const shareholderId = parseInt(document.getElementById('sellShareholder')?.value);
    const quantity = parseInt(document.getElementById('sellQuantity')?.value) || 0;
    const orderType = document.getElementById('sellOrderType')?.value;
    let price = 0;
    
    if (shareholderId) {
        const shareholder = shareholders.find(s => s.id === shareholderId);
        if (shareholder) {
            if (orderType === 'market') {
                price = shareholder.price;
            } else {
                price = parseFloat(document.getElementById('sellLimitPrice')?.value) || 0;
            }
        }
        
        const holding = userData.portfolio.find(p => p.shareholderId === shareholderId);
        if (holding) {
            document.getElementById('availableShares').textContent = holding.quantity;
            document.getElementById('maxSellNote').textContent = `Maximum: ${holding.quantity} shares`;
            document.getElementById('sellQuantity').max = holding.quantity;
        }
    }
    
    const total = price * quantity;
    document.getElementById('sellEstimatedRevenue').textContent = `$${total.toFixed(2)}`;
}

// Update portfolio page
function updatePortfolioPage() {
    const tbody = document.getElementById('portfolioHoldings');
    if (!tbody) return;
    
    if (userData.portfolio.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" class="empty-state">No holdings yet. Start trading after the waiting period!</td></tr>';
        return;
    }
    
    tbody.innerHTML = '';
    userData.portfolio.forEach(holding => {
        const shareholder = shareholders.find(s => s.id === holding.shareholderId);
        if (shareholder) {
            const totalValue = holding.quantity * shareholder.price;
            const profit = totalValue - (holding.quantity * holding.averagePrice);
            const returnPercent = (profit / (holding.quantity * holding.averagePrice)) * 100;
            
            const row = tbody.insertRow();
            row.innerHTML = `
                <td><strong>${shareholder.name}</strong></td>
                <td>${holding.quantity}</td>
                <td>$${shareholder.price.toFixed(2)}</td>
                <td>$${totalValue.toFixed(2)}</td>
                <td>$${holding.averagePrice.toFixed(2)}</td>
                <td style="color: ${profit >= 0 ? '#48bb78' : '#f56565'}">${profit >= 0 ? '+' : ''}$${profit.toFixed(2)}</td>
                <td style="color: ${returnPercent >= 0 ? '#48bb78' : '#f56565'}">${returnPercent >= 0 ? '+' : ''}${returnPercent.toFixed(2)}%</td>
            `;
        }
    });
    
    updatePortfolioChart();
    updatePerformanceChart();
}

// Update history page
function updateHistoryPage() {
    const filter = document.getElementById('historyFilter')?.value || 'all';
    filterHistory(filter);
}

function filterHistory(filter = null) {
    if (!filter) {
        filter = document.getElementById('historyFilter')?.value || 'all';
    }
    
    let filteredTransactions = userData.transactionHistory;
    if (filter !== 'all') {
        filteredTransactions = userData.transactionHistory.filter(t => t.type === filter);
    }
    
    const tbody = document.getElementById('transactionHistory');
    if (!tbody) return;
    
    if (filteredTransactions.length === 0) {
        tbody.innerHTML = '<tr><td colspan="9" class="empty-state">No transactions found.</td></tr>';
        return;
    }
    
    tbody.innerHTML = '';
    filteredTransactions.forEach(transaction => {
        const row = tbody.insertRow();
        row.innerHTML = `
            <td>${new Date(transaction.date).toLocaleString()}</td>
            <td style="color: ${transaction.type === 'buy' ? '#48bb78' : '#f56565'}">
                <strong>${transaction.type.toUpperCase()}</strong>
            </td>
            <td>${transaction.shareholderName}</td>
            <td>${transaction.orderType}</td>
            <td>${transaction.quantity}</td>
            <td>$${transaction.price.toFixed(2)}</td>
            <td>$${transaction.total.toFixed(2)}</td>
            <td>$${transaction.fees.toFixed(2)}</td>
            <td><span class="status-badge success">${transaction.status}</span></td>
        `;
    });
}

// Initialize charts
function initializeCharts() {
    const ctx = document.getElementById('marketChart')?.getContext('2d');
    if (ctx) {
        marketChart = new Chart(ctx, {
            type: 'line',
            data: {
                labels: Array.from({length: 30}, (_, i) => `Day ${i+1}`),
                datasets: [{
                    label: 'Market Index',
                    data: generateMockMarketData(),
                    borderColor: '#667eea',
                    backgroundColor: 'rgba(102, 126, 234, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        display: false
                    }
                }
            }
        });
    }
    
    updatePortfolioChart();
    updatePerformanceChart();
}

function updateMarketChart() {
    if (marketChart) {
        marketChart.data.datasets[0].data = generateMockMarketData();
        marketChart.update();
    }
}

function updatePortfolioChart() {
    const ctx = document.getElementById('portfolioChart')?.getContext('2d');
    if (!ctx) return;
    
    if (portfolioChart) {
        portfolioChart.destroy();
    }
    
    const labels = userData.portfolio.map(p => p.shareholderName);
    const data = userData.portfolio.map(p => {
        const shareholder = shareholders.find(s => s.id === p.shareholderId);
        return shareholder ? p.quantity * shareholder.price : 0;
    });
    
    if (labels.length === 0) {
        portfolioChart = new Chart(ctx, {
            type: 'pie',
            data: {
                labels: ['No Holdings'],
                datasets: [{
                    data: [1],
                    backgroundColor: ['#e2e8f0']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true
            }
        });
        return;
    }
    
    portfolioChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: [
                    '#667eea', '#48bb78', '#f56565', '#ed8936', '#4299e1',
                    '#9f7aea', '#fbbf24', '#38b2ac', '#f687b3', '#a0aec0'
                ]
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom'
                }
            }
        }
    });
}

function updatePerformanceChart() {
    const ctx = document.getElementById('performanceChart')?.getContext('2d');
    if (!ctx) return;
    
    if (performanceChart) {
        performanceChart.destroy();
    }
    
    // Generate mock performance data based on transactions
    const performanceData = [];
    const dates = [];
    let runningValue = 10000; // Starting value
    
    for (let i = 0; i < 30; i++) {
        const change = (Math.random() - 0.5) * 0.05;
        runningValue = runningValue * (1 + change);
        performanceData.push(runningValue);
        dates.push(`Day ${i+1}`);
    }
    
    performanceChart = new Chart(ctx, {
        type: 'line',
        data: {
            labels: dates,
            datasets: [{
                label: 'Portfolio Performance',
                data: performanceData,
                borderColor: '#48bb78',
                backgroundColor: 'rgba(72, 187, 120, 0.1)',
                tension: 0.4,
                fill: true
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'top'
                }
            }
        }
    });
}

// Generate mock market data
function generateMockMarketData() {
    const data = [];
    let value = 1000;
    for (let i = 0; i < 30; i++) {
        const change = (Math.random() - 0.5) * 0.03;
        value = value * (1 + change);
        data.push(value);
    }
    return data;
}

// Show notification
function showNotification(message, type = 'info') {
    const container = document.getElementById('notificationContainer');
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    
    const icon = type === 'success' ? 'fa-check-circle' : 
                 type === 'error' ? 'fa-exclamation-circle' : 
                 type === 'warning' ? 'fa-exclamation-triangle' : 'fa-info-circle';
    
    notification.innerHTML = `
        <i class="fas ${icon}"></i>
        <span>${message}</span>
    `;
    
    container.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            notification.remove();
        }, 300);
    }, 5000);
}

// Save data to localStorage
function saveToLocalStorage() {
    const dataToSave = {
        portfolio: userData.portfolio,
        transactionHistory: userData.transactionHistory,
        availableBalance: userData.availableBalance
    };
    localStorage.setItem('tradingPlatformData', JSON.stringify(dataToSave));
}

// Add slideOut animation
const style = document.createElement('style');
style.textContent = `
    @keyframes slideOut {
        from {
            transform: translateX(0);
            opacity: 1;
        }
        to {
            transform: translateX(100%);
            opacity: 0;
        }
    }
    
    .btn-small {
        padding: 0.3rem 0.8rem;
        background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
        color: white;
        border: none;
        border-radius: 5px;
        cursor: pointer;
        font-size: 0.8rem;
        transition: all 0.3s ease;
    }
    
    .btn-small:hover {
        transform: translateY(-1px);
        box-shadow: 0 2px 5px rgba(0, 0, 0, 0.2);
    }
    
    .status-badge {
        padding: 0.2rem 0.5rem;
        border-radius: 5px;
        font-size: 0.75rem;
        font-weight: 600;
    }
    
    .status-badge.success {
        background: #c6f6d5;
        color: #22543d;
    }
    
    .status-badge.pending {
        background: #feebc8;
        color: #7b341e;
    }
`;
document.head.appendChild(style);