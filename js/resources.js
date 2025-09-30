// Resources Management JavaScript for Bangladesh Disaster Management

let resourcesData = {};
let updateInterval;
let stockLevelChart;

// Realistic Bangladesh resources data
const bangladeshResourcesData = {
    overview: {
        totalItems: 156000,
        lowStock: 12,
        totalValue: 82000000, // 8.2 crore BDT
        activeDistribution: 18,
        trends: {
            items: 'up',
            lowStock: 'down',
            value: 'up',
            distribution: 'up'
        }
    },
    inventory: [
        {
            id: 1,
            category: "Food Supplies",
            available: 45000,
            inUse: 12000,
            reserved: 8000,
            lowStock: 2,
            status: "adequate",
            value: 25000000
        },
        {
            id: 2,
            category: "Medical Kits",
            available: 28000,
            inUse: 8500,
            reserved: 4500,
            lowStock: 4,
            status: "low",
            value: 18000000
        },
        {
            id: 3,
            category: "Water Containers",
            available: 32000,
            inUse: 15000,
            reserved: 6000,
            lowStock: 1,
            status: "adequate",
            value: 8000000
        },
        {
            id: 4,
            category: "Shelter Materials",
            available: 18000,
            inUse: 9500,
            reserved: 3500,
            lowStock: 3,
            status: "low",
            value: 12000000
        },
        {
            id: 5,
            category: "Hygiene Kits",
            available: 22000,
            inUse: 12500,
            reserved: 4200,
            lowStock: 2,
            status: "adequate",
            value: 6500000
        },
        {
            id: 6,
            category: "Emergency Tools",
            available: 8500,
            inUse: 3200,
            reserved: 1800,
            lowStock: 0,
            status: "adequate",
            value: 4500000
        },
        {
            id: 7,
            category: "Power Generators",
            available: 450,
            inUse: 280,
            reserved: 120,
            lowStock: 5,
            status: "critical",
            value: 8000000
        }
    ],
    stockLevels: {
        labels: ["Food", "Medical", "Water", "Shelter", "Hygiene", "Tools", "Generators"],
        adequate: [45000, 28000, 32000, 18000, 22000, 8500, 450],
        low: [0, 8500, 0, 9500, 0, 0, 280],
        critical: [0, 0, 0, 0, 0, 0, 120]
    },
    lowStockAlerts: [
        {
            id: 1,
            title: "Medical Kits - Low Stock",
            description: "Only 4,200 medical kits remaining in central warehouse",
            type: "warning",
            category: "Medical Kits",
            location: "Dhaka Central Warehouse",
            time: "2 hours ago",
            priority: "medium"
        },
        {
            id: 2,
            title: "Power Generators - Critical",
            description: "Only 45 generators available, urgent restock needed",
            type: "danger",
            category: "Power Generators",
            location: "National Stockpile",
            time: "5 hours ago",
            priority: "high"
        },
        {
            id: 3,
            title: "Shelter Materials - Low",
            description: "Tent supplies running low in northern regions",
            type: "warning",
            category: "Shelter Materials",
            location: "Rangpur Division",
            time: "1 day ago",
            priority: "medium"
        }
    ],
    recentDistributions: [
        {
            id: 1,
            title: "Food Distribution - Sylhet",
            items: "2,500 food packages",
            location: "Sylhet Division",
            time: "30 minutes ago",
            status: "completed"
        },
        {
            id: 2,
            title: "Medical Supply - Chattogram",
            items: "1,200 medical kits",
            location: "Chattogram Division",
            time: "1 hour ago",
            status: "in-progress"
        },
        {
            id: 3,
            title: "Water Purification - Rangpur",
            items: "800 water containers",
            location: "Rangpur Division",
            time: "2 hours ago",
            status: "completed"
        },
        {
            id: 4,
            title: "Emergency Shelter - Barishal",
            items: "350 shelter kits",
            location: "Barishal Division",
            time: "3 hours ago",
            status: "in-progress"
        }
    ],
    pendingRequests: [
        {
            id: 1,
            title: "Emergency Medical Supplies",
            requester: "Sylhet District Hospital",
            items: "500 medical kits, 200 PPE sets",
            priority: "urgent",
            time: "1 hour ago",
            status: "pending"
        },
        {
            id: 2,
            title: "Food Aid Package",
            requester: "Rangpur Relief Camp",
            items: "2,000 food packages, 1,500 water bottles",
            priority: "high",
            time: "3 hours ago",
            status: "pending"
        },
        {
            id: 3,
            title: "Shelter Materials",
            requester: "Chattogram Field Office",
            items: "150 tents, 500 blankets",
            priority: "medium",
            time: "5 hours ago",
            status: "approved"
        },
        {
            id: 4,
            title: "Hygiene Kits",
            requester: "Khulna Community Center",
            items: "800 hygiene kits, 200 sanitation packs",
            priority: "medium",
            time: "1 day ago",
            status: "completed"
        }
    ],
    regionalDistribution: {
        sylhet: 45000,
        rangpur: 38000,
        chattogram: 42000,
        dhaka: 52000,
        khulna: 28000
    }
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Resources Management page initializing...');
    initializeResources();
    startRealTimeUpdates();
    setupEventListeners();
});

// Initialize Resources Management
function initializeResources() {
    loadResourcesData();
    initializeCharts();
    updateResourcesUI();
    console.log('Resources Management page initialized successfully');
}

// Load resources data
function loadResourcesData() {
    resourcesData = bangladeshResourcesData;
    console.log('Resources data loaded successfully');
}

// Initialize Charts
function initializeCharts() {
    createStockLevelChart();
}

// Create Stock Level Chart
function createStockLevelChart() {
    const ctx = document.getElementById('stockLevelChart');
    if (!ctx) return;

    stockLevelChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: resourcesData.stockLevels.labels,
            datasets: [
                {
                    label: 'Adequate Stock',
                    data: resourcesData.stockLevels.adequate,
                    backgroundColor: 'rgba(76, 201, 240, 0.8)',
                    borderColor: '#4cc9f0',
                    borderWidth: 1
                },
                {
                    label: 'Low Stock',
                    data: resourcesData.stockLevels.low,
                    backgroundColor: 'rgba(247, 37, 133, 0.8)',
                    borderColor: '#f72585',
                    borderWidth: 1
                },
                {
                    label: 'Critical',
                    data: resourcesData.stockLevels.critical,
                    backgroundColor: 'rgba(230, 57, 70, 0.8)',
                    borderColor: '#e63946',
                    borderWidth: 1
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'top',
                    labels: {
                        color: 'rgba(255, 255, 255, 0.7)',
                        padding: 15,
                        usePointStyle: true
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(13, 19, 33, 0.95)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#4361ee',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return `${context.dataset.label}: ${context.parsed.y.toLocaleString()} units`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.7)',
                        callback: function(value) {
                            if (value >= 1000) {
                                return (value / 1000).toFixed(0) + 'K';
                            }
                            return value;
                        }
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.7)'
                    }
                }
            }
        }
    });
}

// Setup Event Listeners
function setupEventListeners() {
    // Refresh buttons
    document.getElementById('refreshInventory')?.addEventListener('click', refreshInventory);
    document.getElementById('refreshStockChart')?.addEventListener('click', refreshStockChart);
    document.getElementById('refreshDistributionMap')?.addEventListener('click', refreshDistributionMap);
    document.getElementById('refreshAlerts')?.addEventListener('click', refreshAlerts);
    document.getElementById('refreshDistributions')?.addEventListener('click', refreshDistributions);
    document.getElementById('refreshRequests')?.addEventListener('click', refreshRequests);
    
    // Export and actions
    document.getElementById('exportInventory')?.addEventListener('click', exportInventory);
    document.getElementById('filterResources')?.addEventListener('click', filterResources);
    document.getElementById('addResource')?.addEventListener('click', addResource);
    document.getElementById('requestSupply')?.addEventListener('click', requestSupply);
    
    // Quick actions
    document.getElementById('quickRequest')?.addEventListener('click', quickRequest);
    document.getElementById('inventoryCheck')?.addEventListener('click', inventoryCheck);
    document.getElementById('transferResources')?.addEventListener('click', transferResources);
    document.getElementById('generateReport')?.addEventListener('click', generateReport);
    
    // Region clicks
    document.querySelectorAll('.region').forEach(region => {
        region.addEventListener('click', function() {
            const regionName = this.dataset.region;
            viewRegionDetails(regionName);
        });
    });
    
    // Table actions
    document.addEventListener('click', function(e) {
        if (e.target.closest('.btn-table.primary')) {
            const button = e.target.closest('.btn-table.primary');
            const category = button.dataset.category;
            manageCategory(category);
        }
        
        if (e.target.closest('.btn-table.secondary')) {
            const button = e.target.closest('.btn-table.secondary');
            const category = button.dataset.category;
            viewCategoryDetails(category);
        }
        
        if (e.target.closest('.request-item')) {
            const requestItem = e.target.closest('.request-item');
            const requestId = requestItem.dataset.requestId;
            viewRequestDetails(requestId);
        }
    });
}

// Update Resources UI
function updateResourcesUI() {
    updateOverviewMetrics();
    updateInventoryTable();
    updateLowStockAlerts();
    updateRecentDistributions();
    updatePendingRequests();
    updateLastUpdated();
}

// Update overview metrics
function updateOverviewMetrics() {
    document.getElementById('totalItems').textContent = formatNumber(resourcesData.overview.totalItems);
    document.getElementById('lowStock').textContent = resourcesData.overview.lowStock;
    document.getElementById('totalValue').textContent = formatCurrency(resourcesData.overview.totalValue);
    document.getElementById('activeDistribution').textContent = resourcesData.overview.activeDistribution;
}

// Update inventory table
function updateInventoryTable() {
    const tableBody = document.getElementById('inventoryTableBody');
    if (!tableBody) return;

    tableBody.innerHTML = '';
    
    resourcesData.inventory.forEach(item => {
        const row = document.createElement('tr');
        
        const statusClass = `status-${item.status}`;
        const totalStock = item.available + item.inUse + item.reserved;
        
        row.innerHTML = `
            <td>
                <strong>${item.category}</strong>
            </td>
            <td>${formatNumber(item.available)}</td>
            <td>${formatNumber(item.inUse)}</td>
            <td>${formatNumber(item.reserved)}</td>
            <td>${item.lowStock}</td>
            <td>
                <span class="stock-status ${statusClass}">${item.status}</span>
            </td>
            <td>
                <div class="table-actions">
                    <button class="btn-table primary" data-category="${item.category}">
                        <i class="fas fa-edit"></i>
                        Manage
                    </button>
                    <button class="btn-table secondary" data-category="${item.category}">
                        <i class="fas fa-chart-bar"></i>
                        Report
                    </button>
                </div>
            </td>
        `;
        
        tableBody.appendChild(row);
    });
}

// Update low stock alerts
function updateLowStockAlerts() {
    const alertsContainer = document.getElementById('lowStockAlerts');
    if (!alertsContainer) return;

    alertsContainer.innerHTML = '';
    
    resourcesData.lowStockAlerts.forEach(alert => {
        const alertElement = document.createElement('div');
        alertElement.className = `alert-item ${alert.priority}`;
        
        const iconClass = `alert-icon ${alert.type}`;
        const icon = getAlertIcon(alert.type);
        
        alertElement.innerHTML = `
            <div class="${iconClass}">
                <i class="${icon}"></i>
            </div>
            <div class="alert-content">
                <div class="alert-title">${alert.title}</div>
                <div class="alert-desc">${alert.description}</div>
                <div class="alert-meta">
                    <span><i class="fas fa-map-marker-alt"></i> ${alert.location}</span>
                    <span><i class="fas fa-clock"></i> ${alert.time}</span>
                </div>
            </div>
        `;
        
        alertsContainer.appendChild(alertElement);
    });
}

// Update recent distributions
function updateRecentDistributions() {
    const distributionsContainer = document.getElementById('recentDistributions');
    if (!distributionsContainer) return;

    distributionsContainer.innerHTML = '';
    
    resourcesData.recentDistributions.forEach(distribution => {
        const distributionElement = document.createElement('div');
        distributionElement.className = 'distribution-item';
        
        distributionElement.innerHTML = `
            <div class="distribution-icon">
                <i class="fas fa-truck-loading"></i>
            </div>
            <div class="distribution-content">
                <div class="distribution-title">${distribution.title}</div>
                <div class="distribution-meta">
                    <span>${distribution.items}</span>
                    <span>${distribution.location}</span>
                    <span>${distribution.time}</span>
                </div>
            </div>
        `;
        
        distributionsContainer.appendChild(distributionElement);
    });
}

// Update pending requests
function updatePendingRequests() {
    const requestsContainer = document.getElementById('pendingRequests');
    if (!requestsContainer) return;

    requestsContainer.innerHTML = '';
    
    resourcesData.pendingRequests.forEach(request => {
        const requestElement = document.createElement('div');
        requestElement.className = `request-item ${request.priority}`;
        requestElement.dataset.requestId = request.id;
        
        const iconClass = `request-icon ${request.status}`;
        const icon = getRequestIcon(request.status);
        
        requestElement.innerHTML = `
            <div class="${iconClass}">
                <i class="${icon}"></i>
            </div>
            <div class="request-content">
                <div class="request-title">${request.title}</div>
                <div class="request-meta">
                    <span>${request.requester}</span>
                    <span>${request.items}</span>
                    <span>${request.time}</span>
                </div>
            </div>
            <div class="request-actions">
                <button class="btn-table primary">
                    <i class="fas fa-check"></i>
                </button>
                <button class="btn-table secondary">
                    <i class="fas fa-times"></i>
                </button>
            </div>
        `;
        
        requestsContainer.appendChild(requestElement);
    });
}

// Get alert icon
function getAlertIcon(type) {
    switch(type) {
        case 'warning': return 'fas fa-exclamation-triangle';
        case 'danger': return 'fas fa-skull-crossbones';
        default: return 'fas fa-bell';
    }
}

// Get request icon
function getRequestIcon(status) {
    switch(status) {
        case 'pending': return 'fas fa-clock';
        case 'urgent': return 'fas fa-exclamation';
        case 'approved': return 'fas fa-check-circle';
        case 'completed': return 'fas fa-check-double';
        default: return 'fas fa-file-alt';
    }
}

// Format numbers
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// Format currency for Bangladesh
function formatCurrency(amount) {
    if (amount >= 10000000) {
        return `৳${(amount / 10000000).toFixed(1)}Cr`;
    } else if (amount >= 100000) {
        return `৳${(amount / 100000).toFixed(1)}L`;
    }
    return `৳${amount.toLocaleString()}`;
}

// Update last updated time
function updateLastUpdated() {
    const lastUpdatedElement = document.getElementById('lastUpdated');
    if (lastUpdatedElement) {
        lastUpdatedElement.textContent = new Date().toLocaleTimeString();
    }
}

// Refresh functions
function refreshInventory() {
    showNotification('Inventory data refreshed');
    updateInventoryTable();
}

function refreshStockChart() {
    showNotification('Stock chart updated');
    if (stockLevelChart) {
        stockLevelChart.update();
    }
}

function refreshDistributionMap() {
    showNotification('Distribution map updated');
    // In a real app, this would update regional distribution data
}

function refreshAlerts() {
    showNotification('Alerts list refreshed');
    updateLowStockAlerts();
}

function refreshDistributions() {
    showNotification('Distributions list updated');
    updateRecentDistributions();
}

function refreshRequests() {
    showNotification('Requests list refreshed');
    updatePendingRequests();
}

// Action functions
function exportInventory() {
    showNotification('Exporting inventory data...');
    setTimeout(() => {
        showNotification('Inventory data exported successfully');
    }, 1500);
}

function filterResources() {
    showNotification('Filter options will be available soon');
}

function addResource() {
    showNotification('Opening resource addition form...');
}

function requestSupply() {
    showNotification('Opening supply request form...');
}

function quickRequest() {
    showNotification('Creating emergency supply request...');
}

function inventoryCheck() {
    showNotification('Starting inventory audit process...');
}

function transferResources() {
    showNotification('Opening resource transfer interface...');
}

function generateReport() {
    showNotification('Generating stock status report...');
    setTimeout(() => {
        showNotification('Report generated successfully');
    }, 2000);
}

// Region and category management
function viewRegionDetails(regionName) {
    const regionData = resourcesData.regionalDistribution[regionName];
    if (regionData) {
        showNotification(`Viewing resources in ${regionName}: ${formatNumber(regionData)} items`);
    }
}

function manageCategory(category) {
    showNotification(`Managing category: ${category}`);
}

function viewCategoryDetails(category) {
    showNotification(`Viewing details for: ${category}`);
}

function viewRequestDetails(requestId) {
    const request = resourcesData.pendingRequests.find(req => req.id == requestId);
    if (request) {
        showNotification(`Viewing request: ${request.title}`);
    }
}

// Show notification
function showNotification(message) {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-info-circle"></i>
            <span>${message}</span>
        </div>
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// Start real-time updates
function startRealTimeUpdates() {
    // Update immediately
    simulateDataUpdate();
    
    // Set interval for updates every 5 seconds
    updateInterval = setInterval(simulateDataUpdate, 5000);
    console.log('Resources Management real-time updates started (5 second interval)');
}

// Simulate data updates
function simulateDataUpdate() {
    // Update inventory with realistic variations
    resourcesData.inventory.forEach(item => {
        // Randomly update available stock
        item.available = Math.max(0, 
            item.available + Math.floor(Math.random() * 200) - 100);
        
        // Randomly update in-use items
        item.inUse = Math.max(0, 
            item.inUse + Math.floor(Math.random() * 100) - 50);
        
        // Update low stock count based on available items
        const lowStockThreshold = item.available < (item.available + item.inUse + item.reserved) * 0.1;
        item.lowStock = lowStockThreshold ? 1 : 0;
        
        // Update status
        if (item.available < item.inUse * 0.2) {
            item.status = 'critical';
        } else if (item.available < item.inUse * 0.5) {
            item.status = 'low';
        } else {
            item.status = 'adequate';
        }
    });
    
    // Update overview metrics
    resourcesData.overview.totalItems = resourcesData.inventory.reduce((sum, item) => 
        sum + item.available + item.inUse + item.reserved, 0);
    
    resourcesData.overview.lowStock = resourcesData.inventory.filter(item => 
        item.status === 'low' || item.status === 'critical').length;
    
    resourcesData.overview.totalValue = resourcesData.inventory.reduce((sum, item) => 
        sum + item.value, 0);
    
    resourcesData.overview.activeDistribution = Math.max(10, 
        resourcesData.overview.activeDistribution + Math.floor(Math.random() * 3) - 1);
    
    // Update UI
    updateResourcesUI();
    
    // Update chart
    if (stockLevelChart) {
        stockLevelChart.update('none');
    }
    
    console.log('Resources data updated at:', new Date().toLocaleTimeString());
}

// Stop real-time updates
function stopRealTimeUpdates() {
    if (updateInterval) {
        clearInterval(updateInterval);
        console.log('Resources Management real-time updates stopped');
    }
}

// Export for global access
window.ResourcesManagement = {
    initializeResources,
    startRealTimeUpdates,
    stopRealTimeUpdates,
    refreshInventory
};

console.log('Resources Management page JS loaded successfully');