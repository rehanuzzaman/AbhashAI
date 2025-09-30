// AbhashAI Bangladesh Disaster Management Dashboard - Main JavaScript

let dashboardData = {};
let updateInterval;
let disasterChart;

// Realistic Bangladesh disaster data :cite[1]
const bangladeshDisasterData = {
    stats: {
        activeAlerts: 12,
        affectedPeople: 2300000,
        activeShelters: 156,
        responseTeams: 89
    },
    alerts: [
        {
            id: 1,
            title: "Flood Warning - Northern Districts",
            description: "Heavy rainfall expected in Rangpur and Sylhet divisions in next 48 hours",
            type: "warning",
            priority: "high",
            location: "Rangpur, Sylhet",
            time: "2 hours ago"
        },
        {
            id: 2,
            title: "Cyclone Alert - Coastal Areas",
            description: "Low pressure forming in Bay of Bengal, may intensify into cyclonic storm",
            type: "danger",
            priority: "critical",
            location: "Barishal, Chattogram, Khulna",
            time: "5 hours ago"
        },
        {
            id: 3,
            title: "Landslide Risk - Chittagong Hill Tracts",
            description: "Continuous rainfall increasing landslide risk in hilly areas",
            type: "warning",
            priority: "medium",
            location: "Chattogram Division",
            time: "1 day ago"
        },
        {
            id: 4,
            title: "River Erosion - Jamuna Basin",
            description: "Increasing river erosion reported in Sirajganj and Bogura districts",
            type: "info",
            priority: "medium",
            location: "Rajshahi Division",
            time: "1 day ago"
        }
    ],
    activities: [
        {
            id: 1,
            title: "Relief materials distributed in Kurigram",
            type: "relief",
            time: "30 minutes ago"
        },
        {
            id: 2,
            title: "New shelter opened in Sunamganj",
            type: "shelter",
            time: "1 hour ago"
        },
        {
            id: 3,
            title: "Medical team deployed to Cox's Bazar",
            type: "medical",
            time: "2 hours ago"
        },
        {
            id: 4,
            title: "Emergency meeting with DDMC completed",
            type: "meeting",
            time: "3 hours ago"
        }
    ],
    regionalStatus: [
        { name: "Sylhet Division", status: "high", alerts: 4 },
        { name: "Rangpur Division", status: "high", alerts: 3 },
        { name: "Chattogram Division", status: "medium", alerts: 2 },
        { name: "Barishal Division", status: "medium", alerts: 2 },
        { name: "Dhaka Division", status: "low", alerts: 1 },
        { name: "Khulna Division", status: "low", alerts: 1 },
        { name: "Rajshahi Division", status: "low", alerts: 1 },
        { name: "Mymensingh Division", status: "low", alerts: 0 }
    ],
    disasterDistribution: {
        labels: ["Floods", "Cyclones", "Landslides", "River Erosion", "Drought"],
        data: [45, 25, 15, 10, 5],
        colors: ["#4361ee", "#4cc9f0", "#f72585", "#e63946", "#7209b7"]
    }
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Dashboard initializing...');
    initializeDashboard();
    startRealTimeUpdates();
    setupEventListeners();
});

// Initialize Dashboard
function initializeDashboard() {
    loadDashboardData();
    initializeCharts();
    updateDashboardUI();
    console.log('Dashboard initialized successfully');
}

// Load dashboard data
function loadDashboardData() {
    dashboardData = bangladeshDisasterData;
    console.log('Dashboard data loaded successfully');
}

// Initialize Charts
function initializeCharts() {
    const ctx = document.getElementById('disasterChart');
    if (!ctx) return;

    disasterChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: dashboardData.disasterDistribution.labels,
            datasets: [{
                data: dashboardData.disasterDistribution.data,
                backgroundColor: dashboardData.disasterDistribution.colors,
                borderColor: 'rgba(255, 255, 255, 0.1)',
                borderWidth: 2,
                hoverOffset: 4
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        color: 'rgba(255, 255, 255, 0.7)',
                        padding: 15,
                        usePointStyle: true,
                        font: {
                            size: 11
                        }
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(13, 19, 33, 0.95)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#4361ee',
                    borderWidth: 1,
                    padding: 12,
                    cornerRadius: 8
                }
            },
            cutout: '60%',
            animation: {
                animateScale: true,
                animateRotate: true
            }
        }
    });
}

// Setup Event Listeners
function setupEventListeners() {
    // Refresh buttons
    document.getElementById('refreshAlerts')?.addEventListener('click', refreshAlerts);
    document.getElementById('refreshChart')?.addEventListener('click', refreshChart);
    document.getElementById('refreshActivities')?.addEventListener('click', refreshActivities);
    document.getElementById('refreshRegional')?.addEventListener('click', refreshRegional);

    // Alert badge
    document.querySelector('.alert-badge')?.addEventListener('click', showAllAlerts);
}

// Update Dashboard UI
function updateDashboardUI() {
    updateStats();
    updateAlertsList();
    updateActivitiesList();
    updateRegionalStatus();
    updateLastUpdated();
}

// Update statistics
function updateStats() {
    document.getElementById('activeAlerts').textContent = dashboardData.stats.activeAlerts;
    document.getElementById('affectedPeople').textContent = formatNumber(dashboardData.stats.affectedPeople);
    document.getElementById('activeShelters').textContent = dashboardData.stats.activeShelters;
    document.getElementById('responseTeams').textContent = dashboardData.stats.responseTeams;
}

// Update alerts list
function updateAlertsList() {
    const alertsContainer = document.getElementById('emergencyAlerts');
    if (!alertsContainer) return;

    alertsContainer.innerHTML = '';
    
    dashboardData.alerts.forEach(alert => {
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

    // Update alert badge count
    const alertCount = document.querySelector('.alert-count');
    if (alertCount) {
        alertCount.textContent = dashboardData.alerts.length;
    }
}

// Update activities list
function updateActivitiesList() {
    const activitiesContainer = document.getElementById('activitiesList');
    if (!activitiesContainer) return;

    activitiesContainer.innerHTML = '';
    
    dashboardData.activities.forEach(activity => {
        const activityElement = document.createElement('div');
        activityElement.className = 'activity-item';
        
        const icon = getActivityIcon(activity.type);
        const iconClass = getActivityIconClass(activity.type);
        
        activityElement.innerHTML = `
            <div class="activity-icon ${iconClass}">
                <i class="${icon}"></i>
            </div>
            <div class="activity-content">
                <div class="activity-title">${activity.title}</div>
                <div class="activity-time">${activity.time}</div>
            </div>
        `;
        
        activitiesContainer.appendChild(activityElement);
    });
}

// Update regional status
function updateRegionalStatus() {
    const regionalContainer = document.getElementById('regionalStatus');
    if (!regionalContainer) return;

    regionalContainer.innerHTML = '';
    
    dashboardData.regionalStatus.forEach(region => {
        const regionElement = document.createElement('div');
        regionElement.className = 'regional-item';
        
        regionElement.innerHTML = `
            <div class="region-name">${region.name}</div>
            <div class="region-status status-${region.status}">
                ${region.status.toUpperCase()} (${region.alerts} alerts)
            </div>
        `;
        
        regionalContainer.appendChild(regionElement);
    });
}

// Update last updated time
function updateLastUpdated() {
    const lastUpdatedElement = document.getElementById('lastUpdated');
    if (lastUpdatedElement) {
        lastUpdatedElement.textContent = new Date().toLocaleTimeString();
    }
}

// Get alert icon based on type
function getAlertIcon(type) {
    switch(type) {
        case 'warning': return 'fas fa-exclamation-triangle';
        case 'danger': return 'fas fa-skull-crossbones';
        case 'info': return 'fas fa-info-circle';
        default: return 'fas fa-bell';
    }
}

// Get activity icon based on type
function getActivityIcon(type) {
    switch(type) {
        case 'relief': return 'fas fa-box';
        case 'shelter': return 'fas fa-home';
        case 'medical': return 'fas fa-first-aid';
        case 'meeting': return 'fas fa-users';
        default: return 'fas fa-tasks';
    }
}

// Get activity icon class based on type
function getActivityIconClass(type) {
    switch(type) {
        case 'relief': return 'warning';
        case 'shelter': return 'success';
        case 'medical': return 'danger';
        case 'meeting': return 'info';
        default: return 'warning';
    }
}

// Format large numbers with commas
function formatNumber(num) {
    if (num >= 1000000) {
        return (num / 1000000).toFixed(1) + 'M';
    } else if (num >= 1000) {
        return (num / 1000).toFixed(1) + 'K';
    }
    return num.toString();
}

// Simulate real-time data updates :cite[7]
function simulateDataUpdate() {
    // Randomly update stats with realistic variations
    dashboardData.stats.activeAlerts = Math.max(5, 
        dashboardData.stats.activeAlerts + Math.floor(Math.random() * 3) - 1);
    
    dashboardData.stats.affectedPeople = Math.max(1500000, 
        dashboardData.stats.affectedPeople + Math.floor(Math.random() * 50000) - 25000);
    
    dashboardData.stats.activeShelters = Math.max(120, 
        dashboardData.stats.activeShelters + Math.floor(Math.random() * 5) - 2);
    
    dashboardData.stats.responseTeams = Math.max(75, 
        dashboardData.stats.responseTeams + Math.floor(Math.random() * 4) - 1);
    
    // Update disaster distribution slightly
    if (dashboardData.disasterDistribution) {
        dashboardData.disasterDistribution.data = 
            dashboardData.disasterDistribution.data.map(value => 
                Math.max(2, Math.min(50, value + Math.floor(Math.random() * 3) - 1))
            );
    }
    
    // Update UI
    updateDashboardUI();
    
    // Update chart if it exists
    if (disasterChart) {
        disasterChart.data.datasets[0].data = dashboardData.disasterDistribution.data;
        disasterChart.update('none');
    }
    
    console.log('Data updated at:', new Date().toLocaleTimeString());
}

// Start real-time updates :cite[7]
function startRealTimeUpdates() {
    // Update immediately
    simulateDataUpdate();
    
    // Set interval for updates every 5 seconds
    updateInterval = setInterval(simulateDataUpdate, 5000);
    console.log('Real-time updates started (5 second interval)');
}

// Refresh functions for buttons
function refreshAlerts() {
    showNotification('Alerts refreshed successfully');
    updateAlertsList();
}

function refreshChart() {
    showNotification('Chart data refreshed');
    if (disasterChart) {
        disasterChart.update();
    }
}

function refreshActivities() {
    showNotification('Activities updated');
    updateActivitiesList();
}

function refreshRegional() {
    showNotification('Regional status refreshed');
    updateRegionalStatus();
}

function showAllAlerts() {
    showNotification('Showing all emergency alerts');
}

// Show notification
function showNotification(message) {
    // Create notification element
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.innerHTML = `
        <div class="notification-content">
            <i class="fas fa-info-circle"></i>
            <span>${message}</span>
        </div>
    `;
    
    // Add styles for notification if not already added
    if (!document.querySelector('#notification-styles')) {
        const style = document.createElement('style');
        style.id = 'notification-styles';
        style.textContent = `
            .notification {
                position: fixed;
                top: 20px;
                right: 20px;
                background: rgba(67, 97, 238, 0.95);
                backdrop-filter: blur(10px);
                color: white;
                padding: 12px 20px;
                border-radius: 10px;
                box-shadow: 0 8px 25px rgba(0, 0, 0, 0.3);
                z-index: 1000;
                animation: slideInRight 0.3s ease, fadeOut 0.3s ease 2.7s forwards;
                border: 1px solid rgba(255, 255, 255, 0.1);
            }
            .notification-content {
                display: flex;
                align-items: center;
                gap: 10px;
            }
            @keyframes slideInRight {
                from { transform: translateX(100%); opacity: 0; }
                to { transform: translateX(0); opacity: 1; }
            }
            @keyframes fadeOut {
                from { opacity: 1; }
                to { opacity: 0; }
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(notification);
    
    // Remove notification after 3 seconds
    setTimeout(() => {
        if (notification.parentNode) {
            notification.parentNode.removeChild(notification);
        }
    }, 3000);
}

// Stop real-time updates (for cleanup)
function stopRealTimeUpdates() {
    if (updateInterval) {
        clearInterval(updateInterval);
        console.log('Real-time updates stopped');
    }
}

// Export for global access
window.Dashboard = {
    initializeDashboard,
    startRealTimeUpdates,
    stopRealTimeUpdates,
    simulateDataUpdate
};

console.log('AbhashAI Dashboard JS loaded successfully');