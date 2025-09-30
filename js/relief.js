// Relief Operations JavaScript for Bangladesh Disaster Management

let reliefData = {};
let updateInterval;
let progressChart, distributionChart;

// Realistic Bangladesh relief operations data
const bangladeshReliefData = {
    overview: {
        activeOperations: 8,
        completedOperations: 24,
        activeTeams: 156,
        beneficiaries: 45200,
        trends: {
            active: 'up',
            completed: 'up',
            teams: 'up',
            beneficiaries: 'up'
        }
    },
    operations: [
        {
            id: 1,
            name: "Sylhet Flood Relief 2024",
            type: "flood",
            priority: "critical",
            status: "active",
            location: "Sylhet Division",
            startDate: "2024-01-10",
            progress: 65,
            teams: 28,
            beneficiaries: 12500,
            resources: {
                food: 85,
                water: 90,
                medicine: 70,
                shelter: 75
            },
            description: "Emergency relief for flood-affected communities in haor basin",
            coordinator: "Dr. Rahman Ali",
            contact: "+8801712345678"
        },
        {
            id: 2,
            name: "Coastal Cyclone Response",
            type: "cyclone",
            priority: "high",
            status: "active",
            location: "Chattogram, Barishal",
            startDate: "2024-01-12",
            progress: 45,
            teams: 22,
            beneficiaries: 8500,
            resources: {
                food: 70,
                water: 75,
                medicine: 65,
                shelter: 80
            },
            description: "Cyclone preparedness and emergency response in coastal areas",
            coordinator: "Ms. Fatima Begum",
            contact: "+8801812345678"
        },
        {
            id: 3,
            name: "Landslide Rescue Operation",
            type: "landslide",
            priority: "high",
            status: "active",
            location: "Chittagong Hill Tracts",
            startDate: "2024-01-14",
            progress: 35,
            teams: 18,
            beneficiaries: 1200,
            resources: {
                food: 60,
                water: 65,
                medicine: 80,
                shelter: 55
            },
            description: "Search and rescue operations in landslide-affected hilly areas",
            coordinator: "Mr. Karim Ahmed",
            contact: "+8801912345678"
        },
        {
            id: 4,
            name: "Northern Districts Flood Aid",
            type: "flood",
            priority: "medium",
            status: "active",
            location: "Rangpur Division",
            startDate: "2024-01-08",
            progress: 80,
            teams: 32,
            beneficiaries: 9800,
            resources: {
                food: 90,
                water: 85,
                medicine: 75,
                shelter: 70
            },
            description: "Ongoing flood relief in northern river basin areas",
            coordinator: "Dr. Sultana Akter",
            contact: "+8801612345678"
        },
        {
            id: 5,
            name: "Medical Camp - Khulna Region",
            type: "medical",
            priority: "medium",
            status: "active",
            location: "Khulna Division",
            startDate: "2024-01-15",
            progress: 25,
            teams: 15,
            beneficiaries: 3200,
            resources: {
                food: 50,
                water: 60,
                medicine: 90,
                shelter: 40
            },
            description: "Mobile medical camps for affected coastal communities",
            coordinator: "Dr. Nasir Uddin",
            contact: "+8801512345678"
        }
    ],
    deployment: {
        medical: 28,
        rescue: 18,
        logistics: 42,
        assessment: 15
    },
    distribution: {
        labels: ["Food Packages", "Water Containers", "Medical Kits", "Shelter Materials", "Hygiene Kits"],
        data: [12500, 8900, 4500, 3200, 6800],
        colors: ["#4361ee", "#4cc9f0", "#f72585", "#7209b7", "#3a0ca3"]
    },
    activities: [
        {
            id: 1,
            title: "Medical supplies delivered to Sylhet",
            type: "medical",
            operation: "Sylhet Flood Relief 2024",
            time: "30 minutes ago"
        },
        {
            id: 2,
            title: "New rescue team deployed to hill tracts",
            type: "rescue",
            operation: "Landslide Rescue Operation",
            time: "1 hour ago"
        },
        {
            id: 3,
            title: "Food distribution completed in Rangpur",
            type: "logistics",
            operation: "Northern Districts Flood Aid",
            time: "2 hours ago"
        },
        {
            id: 4,
            title: "Damage assessment in coastal areas",
            type: "assessment",
            operation: "Coastal Cyclone Response",
            time: "3 hours ago"
        },
        {
            id: 5,
            title: "Emergency shelter setup in Kurigram",
            type: "logistics",
            operation: "Northern Districts Flood Aid",
            time: "4 hours ago"
        }
    ],
    timeline: [
        {
            id: 1,
            title: "Operation Planning Completed",
            description: "Initial assessment and resource planning finalized",
            status: "completed",
            date: "2024-01-14",
            time: "10:00 AM"
        },
        {
            id: 2,
            title: "Team Deployment Started",
            description: "First response teams deployed to affected areas",
            status: "completed",
            date: "2024-01-14",
            time: "02:30 PM"
        },
        {
            id: 3,
            title: "Resource Distribution",
            description: "Emergency supplies distribution in progress",
            status: "in-progress",
            date: "2024-01-15",
            time: "09:00 AM"
        },
        {
            id: 4,
            title: "Medical Camp Setup",
            description: "Mobile medical camps being established",
            status: "pending",
            date: "2024-01-16",
            time: "08:00 AM"
        },
        {
            id: 5,
            title: "Operation Review Meeting",
            description: "Progress review and next steps planning",
            status: "pending",
            date: "2024-01-17",
            time: "11:00 AM"
        }
    ]
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Relief Operations page initializing...');
    initializeReliefOperations();
    startRealTimeUpdates();
    setupEventListeners();
});

// Initialize Relief Operations
function initializeReliefOperations() {
    loadReliefData();
    initializeCharts();
    updateReliefUI();
    console.log('Relief Operations page initialized successfully');
}

// Load relief data
function loadReliefData() {
    reliefData = bangladeshReliefData;
    console.log('Relief data loaded successfully');
}

// Initialize Charts
function initializeCharts() {
    createProgressChart();
    createDistributionChart();
}

// Create Progress Chart
function createProgressChart() {
    const ctx = document.getElementById('progressChart');
    if (!ctx) return;

    const operationProgress = reliefData.operations.map(op => op.progress);
    const operationNames = reliefData.operations.map(op => op.name.substring(0, 15) + '...');

    progressChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: operationNames,
            datasets: [{
                label: 'Progress %',
                data: operationProgress,
                backgroundColor: [
                    'rgba(76, 201, 240, 0.8)',
                    'rgba(67, 97, 238, 0.8)',
                    'rgba(247, 37, 133, 0.8)',
                    'rgba(114, 9, 183, 0.8)',
                    'rgba(58, 12, 163, 0.8)'
                ],
                borderColor: 'rgba(255, 255, 255, 0.1)',
                borderWidth: 1,
                borderRadius: 6
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    display: false
                },
                tooltip: {
                    backgroundColor: 'rgba(13, 19, 33, 0.95)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#4361ee',
                    borderWidth: 1,
                    callbacks: {
                        label: function(context) {
                            return `Progress: ${context.parsed.y}%`;
                        }
                    }
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    max: 100,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.7)',
                        callback: function(value) {
                            return value + '%';
                        }
                    }
                },
                x: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.7)',
                        font: {
                            size: 10
                        }
                    }
                }
            }
        }
    });
}

// Create Distribution Chart
function createDistributionChart() {
    const ctx = document.getElementById('distributionChart');
    if (!ctx) return;

    distributionChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: reliefData.distribution.labels,
            datasets: [{
                data: reliefData.distribution.data,
                backgroundColor: reliefData.distribution.colors,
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
                            size: 10
                        }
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
                            return `${context.label}: ${context.parsed.toLocaleString()} units`;
                        }
                    }
                }
            },
            cutout: '60%'
        }
    });
}

// Setup Event Listeners
function setupEventListeners() {
    // Refresh buttons
    document.getElementById('refreshOperations')?.addEventListener('click', refreshOperations);
    document.getElementById('refreshProgress')?.addEventListener('click', refreshProgress);
    document.getElementById('refreshDeployment')?.addEventListener('click', refreshDeployment);
    document.getElementById('refreshDistribution')?.addEventListener('click', refreshDistribution);
    document.getElementById('refreshActivities')?.addEventListener('click', refreshActivities);
    document.getElementById('refreshTimeline')?.addEventListener('click', refreshTimeline);
    
    // Export and filter
    document.getElementById('exportOperations')?.addEventListener('click', exportOperations);
    document.getElementById('filterOperations')?.addEventListener('click', filterOperations);
    document.getElementById('newOperation')?.addEventListener('click', newOperation);
    
    // Quick actions
    document.getElementById('deployTeam')?.addEventListener('click', deployTeam);
    document.getElementById('allocateResources')?.addEventListener('click', allocateResources);
    document.getElementById('createOperation')?.addEventListener('click', createOperation);
    document.getElementById('generateReport')?.addEventListener('click', generateReport);
    
    // Operation item clicks
    document.addEventListener('click', function(e) {
        if (e.target.closest('.operation-item')) {
            const operationItem = e.target.closest('.operation-item');
            const operationId = operationItem.dataset.operationId;
            viewOperationDetails(operationId);
        }
        
        if (e.target.closest('.btn-small.primary')) {
            const button = e.target.closest('.btn-small.primary');
            const operationId = button.dataset.operationId;
            manageOperation(operationId);
        }
    });
}

// Update Relief UI
function updateReliefUI() {
    updateOverviewMetrics();
    updateOperationsList();
    updateActivitiesList();
    updateTimeline();
    updateLastUpdated();
}

// Update overview metrics
function updateOverviewMetrics() {
    document.getElementById('activeOperations').textContent = reliefData.overview.activeOperations;
    document.getElementById('completedOperations').textContent = reliefData.overview.completedOperations;
    document.getElementById('activeTeams').textContent = reliefData.overview.activeTeams;
    document.getElementById('beneficiaries').textContent = formatNumber(reliefData.overview.beneficiaries);
}

// Update operations list
function updateOperationsList() {
    const operationsContainer = document.getElementById('activeOperationsList');
    if (!operationsContainer) return;

    operationsContainer.innerHTML = '';
    
    reliefData.operations.forEach(operation => {
        const operationElement = document.createElement('div');
        operationElement.className = `operation-item ${operation.priority}`;
        operationElement.dataset.operationId = operation.id;
        
        const statusClass = `status-${operation.status}`;
        const priorityClass = operation.priority;
        
        operationElement.innerHTML = `
            <div class="operation-header">
                <div>
                    <div class="operation-title">${operation.name}</div>
                    <div class="operation-meta">
                        <div class="operation-meta-item">
                            <i class="fas fa-map-marker-alt"></i>
                            <span>${operation.location}</span>
                        </div>
                        <div class="operation-meta-item">
                            <i class="fas fa-users"></i>
                            <span>${operation.teams} teams</span>
                        </div>
                        <div class="operation-meta-item">
                            <i class="fas fa-user-friends"></i>
                            <span>${formatNumber(operation.beneficiaries)} beneficiaries</span>
                        </div>
                    </div>
                </div>
                <div class="operation-status ${statusClass}">${operation.status}</div>
            </div>
            
            <div class="operation-progress">
                <div class="progress-info">
                    <span class="progress-label">Operation Progress</span>
                    <span class="progress-value">${operation.progress}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" style="width: ${operation.progress}%"></div>
                </div>
            </div>
            
            <div class="operation-actions">
                <button class="btn-small primary" data-operation-id="${operation.id}">
                    <i class="fas fa-cog"></i>
                    Manage
                </button>
                <button class="btn-small secondary">
                    <i class="fas fa-info-circle"></i>
                    Details
                </button>
            </div>
        `;
        
        operationsContainer.appendChild(operationElement);
    });
}

// Update activities list
function updateActivitiesList() {
    const activitiesContainer = document.getElementById('recentActivities');
    if (!activitiesContainer) return;

    activitiesContainer.innerHTML = '';
    
    reliefData.activities.forEach(activity => {
        const activityElement = document.createElement('div');
        activityElement.className = 'activity-item';
        
        const iconClass = `activity-icon ${activity.type}`;
        
        activityElement.innerHTML = `
            <div class="${iconClass}">
                <i class="fas ${getActivityIcon(activity.type)}"></i>
            </div>
            <div class="activity-content">
                <div class="activity-title">${activity.title}</div>
                <div class="activity-meta">
                    <span>${activity.operation}</span>
                    <span>${activity.time}</span>
                </div>
            </div>
        `;
        
        activitiesContainer.appendChild(activityElement);
    });
}

// Update timeline
function updateTimeline() {
    const timelineContainer = document.getElementById('operationTimeline');
    if (!timelineContainer) return;

    timelineContainer.innerHTML = '';
    
    reliefData.timeline.forEach(item => {
        const timelineElement = document.createElement('div');
        timelineElement.className = `timeline-item ${item.status}`;
        
        timelineElement.innerHTML = `
            <div class="timeline-content">
                <div class="timeline-title">${item.title}</div>
                <div class="timeline-desc">${item.description}</div>
                <div class="timeline-meta">
                    <span>${item.date}</span>
                    <span>${item.time}</span>
                </div>
            </div>
        `;
        
        timelineContainer.appendChild(timelineElement);
    });
}

// Get activity icon
function getActivityIcon(type) {
    switch(type) {
        case 'medical': return 'fa-first-aid';
        case 'rescue': return 'fa-life-ring';
        case 'logistics': return 'fa-truck';
        case 'assessment': return 'fa-clipboard-check';
        default: return 'fa-tasks';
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

// Update last updated time
function updateLastUpdated() {
    const lastUpdatedElement = document.getElementById('lastUpdated');
    if (lastUpdatedElement) {
        lastUpdatedElement.textContent = new Date().toLocaleTimeString();
    }
}

// Refresh functions
function refreshOperations() {
    showNotification('Operations list refreshed');
    updateOperationsList();
}

function refreshProgress() {
    showNotification('Progress chart updated');
    if (progressChart) {
        progressChart.update();
    }
}

function refreshDeployment() {
    showNotification('Deployment stats refreshed');
    // In a real app, this would update deployment data
}

function refreshDistribution() {
    showNotification('Distribution chart updated');
    if (distributionChart) {
        distributionChart.update();
    }
}

function refreshActivities() {
    showNotification('Activities list refreshed');
    updateActivitiesList();
}

function refreshTimeline() {
    showNotification('Timeline updated');
    updateTimeline();
}

// Action functions
function exportOperations() {
    showNotification('Exporting operations data...');
    setTimeout(() => {
        showNotification('Operations data exported successfully');
    }, 1500);
}

function filterOperations() {
    showNotification('Filter options will be available soon');
}

function newOperation() {
    showNotification('Opening new operation form...');
}

function deployTeam() {
    showNotification('Opening team deployment interface...');
}

function allocateResources() {
    showNotification('Opening resource allocation panel...');
}

function createOperation() {
    showNotification('Creating new relief operation...');
}

function generateReport() {
    showNotification('Generating operations report...');
    setTimeout(() => {
        showNotification('Report generated successfully');
    }, 2000);
}

// Operation management
function viewOperationDetails(operationId) {
    const operation = reliefData.operations.find(op => op.id == operationId);
    if (operation) {
        showNotification(`Viewing details for: ${operation.name}`);
    }
}

function manageOperation(operationId) {
    const operation = reliefData.operations.find(op => op.id == operationId);
    if (operation) {
        showNotification(`Managing operation: ${operation.name}`);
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
    console.log('Relief Operations real-time updates started (5 second interval)');
}

// Simulate data updates
function simulateDataUpdate() {
    // Update operation progress with realistic variations
    reliefData.operations.forEach(operation => {
        if (operation.status === 'active') {
            // Increment progress by 1-3% but don't exceed 100%
            operation.progress = Math.min(100, operation.progress + Math.floor(Math.random() * 3) + 1);
            
            // Randomly update beneficiary counts
            operation.beneficiaries = Math.max(1000, 
                operation.beneficiaries + Math.floor(Math.random() * 200) - 100);
            
            // Randomly update team counts
            operation.teams = Math.max(5, 
                operation.teams + Math.floor(Math.random() * 2) - 1);
        }
    });
    
    // Update overview metrics
    reliefData.overview.beneficiaries = Math.max(40000,
        reliefData.overview.beneficiaries + Math.floor(Math.random() * 1000) - 500);
    
    reliefData.overview.activeTeams = Math.max(140,
        reliefData.overview.activeTeams + Math.floor(Math.random() * 5) - 2);
    
    // Update UI
    updateReliefUI();
    
    // Update charts
    if (progressChart) {
        progressChart.update('none');
    }
    
    console.log('Relief Operations data updated at:', new Date().toLocaleTimeString());
}

// Stop real-time updates
function stopRealTimeUpdates() {
    if (updateInterval) {
        clearInterval(updateInterval);
        console.log('Relief Operations real-time updates stopped');
    }
}

// Export for global access
window.ReliefOperations = {
    initializeReliefOperations,
    startRealTimeUpdates,
    stopRealTimeUpdates,
    refreshOperations
};

console.log('Relief Operations page JS loaded successfully');