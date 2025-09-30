// Analytics Page JavaScript for Bangladesh Disaster Management

let analyticsData = {};
let updateInterval;
let charts = {};

// Realistic Bangladesh disaster analytics data
const bangladeshAnalyticsData = {
    overview: {
        totalIncidents: 156,
        totalAffected: 2300000,
        economicLoss: 125000000, // in BDT
        avgResponseTime: 4.2,
        trends: {
            incidents: 'up',
            affected: 'up',
            economicLoss: 'up',
            responseTime: 'down'
        }
    },
    incidentTrends: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
        data: [8, 12, 10, 15, 18, 22, 28, 25, 20, 16, 12, 9],
        floods: [5, 8, 6, 10, 12, 15, 20, 18, 14, 10, 7, 4],
        cyclones: [1, 1, 2, 3, 4, 5, 6, 5, 4, 3, 2, 1],
        landslides: [2, 3, 2, 2, 2, 2, 2, 2, 2, 3, 3, 4]
    },
    regionalImpact: {
        labels: ['Sylhet', 'Rangpur', 'Chattogram', 'Barishal', 'Dhaka', 'Khulna', 'Rajshahi', 'Mymensingh'],
        incidents: [35, 28, 22, 18, 15, 12, 10, 8],
        affected: [650000, 520000, 380000, 310000, 180000, 150000, 120000, 90000],
        colors: ['#e63946', '#f72585', '#4361ee', '#4cc9f0', '#7209b7', '#3a0ca3', '#560bad', '#480ca8']
    },
    disasterTypes: {
        labels: ['Floods', 'Cyclones', 'Landslides', 'River Erosion', 'Drought', 'Others'],
        data: [45, 25, 15, 8, 4, 3],
        colors: ['#4361ee', '#4cc9f0', '#f72585', '#e63946', '#7209b7', '#3a0ca3']
    },
    responseMetrics: {
        labels: ['Sylhet', 'Rangpur', 'Chattogram', 'Barishal', 'Dhaka'],
        responseTime: [5.2, 4.8, 3.9, 4.5, 3.2],
        successRate: [78, 82, 88, 85, 92],
        satisfaction: [7.2, 7.8, 8.5, 8.1, 9.0]
    },
    economicImpact: {
        labels: ['Agriculture', 'Infrastructure', 'Housing', 'Business', 'Healthcare'],
        loss: [45000000, 35000000, 25000000, 15000000, 5000000],
        recovery: [28000000, 22000000, 18000000, 12000000, 3000000]
    },
    seasonalPatterns: {
        labels: ['Winter', 'Spring', 'Summer', 'Monsoon', 'Autumn'],
        floods: [2, 5, 8, 25, 5],
        cyclones: [1, 2, 8, 12, 2],
        landslides: [1, 2, 3, 6, 3]
    },
    reports: [
        {
            id: 1,
            date: '2024-01-15',
            type: 'Flood',
            location: 'Sylhet Division',
            severity: 'High',
            affected: 125000,
            responseTime: '4.2h',
            status: 'Active'
        },
        {
            id: 2,
            date: '2024-01-14',
            type: 'Cyclone',
            location: 'Barishal Division',
            severity: 'Medium',
            affected: 85000,
            responseTime: '3.8h',
            status: 'Resolved'
        },
        {
            id: 3,
            date: '2024-01-13',
            type: 'Landslide',
            location: 'Chattogram Division',
            severity: 'High',
            affected: 2500,
            responseTime: '5.1h',
            status: 'Active'
        },
        {
            id: 4,
            date: '2024-01-12',
            type: 'River Erosion',
            location: 'Rangpur Division',
            severity: 'Medium',
            affected: 15000,
            responseTime: '4.5h',
            status: 'Pending'
        },
        {
            id: 5,
            date: '2024-01-11',
            type: 'Flood',
            location: 'Khulna Division',
            severity: 'Low',
            affected: 8000,
            responseTime: '3.2h',
            status: 'Resolved'
        }
    ]
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Analytics page initializing...');
    initializeAnalytics();
    startRealTimeUpdates();
    setupEventListeners();
});

// Initialize Analytics
function initializeAnalytics() {
    loadAnalyticsData();
    initializeCharts();
    updateAnalyticsUI();
    console.log('Analytics page initialized successfully');
}

// Load analytics data
function loadAnalyticsData() {
    analyticsData = bangladeshAnalyticsData;
    console.log('Analytics data loaded successfully');
}

// Initialize all charts
function initializeCharts() {
    createIncidentTrendChart();
    createRegionalImpactChart();
    createDisasterTypeChart();
    createResponseMetricsChart();
    createEconomicImpactChart();
    createSeasonalPatternChart();
}

// Create Incident Trend Chart
function createIncidentTrendChart() {
    const ctx = document.getElementById('incidentTrendChart');
    if (!ctx) return;

    charts.incidentTrend = new Chart(ctx, {
        type: 'line',
        data: {
            labels: analyticsData.incidentTrends.labels,
            datasets: [
                {
                    label: 'Total Incidents',
                    data: analyticsData.incidentTrends.data,
                    borderColor: '#4361ee',
                    backgroundColor: 'rgba(67, 97, 238, 0.1)',
                    borderWidth: 3,
                    fill: true,
                    tension: 0.4
                },
                {
                    label: 'Floods',
                    data: analyticsData.incidentTrends.floods,
                    borderColor: '#4cc9f0',
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    tension: 0.4
                },
                {
                    label: 'Cyclones',
                    data: analyticsData.incidentTrends.cyclones,
                    borderColor: '#f72585',
                    backgroundColor: 'transparent',
                    borderWidth: 2,
                    borderDash: [5, 5],
                    tension: 0.4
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
                    mode: 'index',
                    intersect: false,
                    backgroundColor: 'rgba(13, 19, 33, 0.95)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#4361ee',
                    borderWidth: 1
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.7)'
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

// Create Regional Impact Chart
function createRegionalImpactChart() {
    const ctx = document.getElementById('regionalImpactChart');
    if (!ctx) return;

    charts.regionalImpact = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: analyticsData.regionalImpact.labels,
            datasets: [{
                label: 'Incidents',
                data: analyticsData.regionalImpact.incidents,
                backgroundColor: analyticsData.regionalImpact.colors,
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
                    borderWidth: 1
                }
            },
            scales: {
                y: {
                    beginAtZero: true,
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.7)'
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

// Create Disaster Type Chart
function createDisasterTypeChart() {
    const ctx = document.getElementById('disasterTypeChart');
    if (!ctx) return;

    charts.disasterType = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: analyticsData.disasterTypes.labels,
            datasets: [{
                data: analyticsData.disasterTypes.data,
                backgroundColor: analyticsData.disasterTypes.colors,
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
                        usePointStyle: true
                    }
                },
                tooltip: {
                    backgroundColor: 'rgba(13, 19, 33, 0.95)',
                    titleColor: '#fff',
                    bodyColor: '#fff',
                    borderColor: '#4361ee',
                    borderWidth: 1
                }
            },
            cutout: '60%'
        }
    });
}

// Create Response Metrics Chart
function createResponseMetricsChart() {
    const ctx = document.getElementById('responseMetricsChart');
    if (!ctx) return;

    charts.responseMetrics = new Chart(ctx, {
        type: 'radar',
        data: {
            labels: ['Response Time (hrs)', 'Success Rate (%)', 'Satisfaction (10)', 'Resource Usage', 'Coordination'],
            datasets: [
                {
                    label: 'Sylhet Division',
                    data: [5.2, 78, 7.2, 85, 75],
                    borderColor: '#e63946',
                    backgroundColor: 'rgba(230, 57, 70, 0.1)',
                    borderWidth: 2
                },
                {
                    label: 'National Average',
                    data: [4.2, 85, 8.1, 80, 82],
                    borderColor: '#4361ee',
                    backgroundColor: 'rgba(67, 97, 238, 0.1)',
                    borderWidth: 2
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
                }
            },
            scales: {
                r: {
                    angleLines: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    pointLabels: {
                        color: 'rgba(255, 255, 255, 0.7)'
                    },
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.5)',
                        backdropColor: 'transparent'
                    }
                }
            }
        }
    });
}

// Create Economic Impact Chart
function createEconomicImpactChart() {
    const ctx = document.getElementById('economicImpactChart');
    if (!ctx) return;

    charts.economicImpact = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: analyticsData.economicImpact.labels,
            datasets: [
                {
                    label: 'Loss (BDT)',
                    data: analyticsData.economicImpact.loss,
                    backgroundColor: 'rgba(230, 57, 70, 0.8)',
                    borderColor: '#e63946',
                    borderWidth: 1
                },
                {
                    label: 'Recovery (BDT)',
                    data: analyticsData.economicImpact.recovery,
                    backgroundColor: 'rgba(76, 201, 240, 0.8)',
                    borderColor: '#4cc9f0',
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
                    callbacks: {
                        label: function(context) {
                            let value = context.parsed.y;
                            if (value >= 10000000) {
                                return `৳${(value / 10000000).toFixed(1)}Cr`;
                            } else if (value >= 100000) {
                                return `৳${(value / 100000).toFixed(1)}L`;
                            }
                            return `৳${value.toLocaleString()}`;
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
                            if (value >= 10000000) return `৳${(value / 10000000).toFixed(0)}Cr`;
                            if (value >= 100000) return `৳${(value / 100000).toFixed(0)}L`;
                            return `৳${value}`;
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

// Create Seasonal Pattern Chart
function createSeasonalPatternChart() {
    const ctx = document.getElementById('seasonalPatternChart');
    if (!ctx) return;

    charts.seasonalPattern = new Chart(ctx, {
        type: 'polarArea',
        data: {
            labels: analyticsData.seasonalPatterns.labels,
            datasets: [{
                data: [25, 15, 20, 45, 12],
                backgroundColor: [
                    'rgba(67, 97, 238, 0.8)',
                    'rgba(76, 201, 240, 0.8)',
                    'rgba(247, 37, 133, 0.8)',
                    'rgba(230, 57, 70, 0.8)',
                    'rgba(114, 9, 183, 0.8)'
                ],
                borderColor: 'rgba(255, 255, 255, 0.1)',
                borderWidth: 2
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
                        usePointStyle: true
                    }
                }
            },
            scales: {
                r: {
                    grid: {
                        color: 'rgba(255, 255, 255, 0.1)'
                    },
                    ticks: {
                        color: 'rgba(255, 255, 255, 0.5)',
                        backdropColor: 'transparent'
                    }
                }
            }
        }
    });
}

// Setup Event Listeners
function setupEventListeners() {
    // Refresh buttons
    document.getElementById('refreshTrendChart')?.addEventListener('click', () => refreshChart('incidentTrend'));
    document.getElementById('refreshRegionalChart')?.addEventListener('click', () => refreshChart('regionalImpact'));
    document.getElementById('refreshDistributionChart')?.addEventListener('click', () => refreshChart('disasterType'));
    document.getElementById('refreshResponseChart')?.addEventListener('click', () => refreshChart('responseMetrics'));
    document.getElementById('refreshEconomicChart')?.addEventListener('click', () => refreshChart('economicImpact'));
    document.getElementById('refreshSeasonalChart')?.addEventListener('click', () => refreshChart('seasonalPattern'));
    document.getElementById('refreshReports')?.addEventListener('click', refreshReports);
    document.getElementById('filterReports')?.addEventListener('click', filterReports);
    
    // Export and time range
    document.getElementById('exportReport')?.addEventListener('click', exportReport);
    document.getElementById('timeRange')?.addEventListener('change', handleTimeRangeChange);
}

// Update Analytics UI
function updateAnalyticsUI() {
    updateOverviewMetrics();
    updateReportsTable();
    updateLastUpdated();
}

// Update overview metrics
function updateOverviewMetrics() {
    document.getElementById('totalIncidents').textContent = analyticsData.overview.totalIncidents;
    document.getElementById('totalAffected').textContent = formatNumber(analyticsData.overview.totalAffected);
    document.getElementById('economicLoss').textContent = formatCurrency(analyticsData.overview.economicLoss);
    document.getElementById('avgResponse').textContent = `${analyticsData.overview.avgResponseTime}h`;
}

// Update reports table
function updateReportsTable() {
    const tbody = document.getElementById('reportsTableBody');
    if (!tbody) return;

    tbody.innerHTML = '';
    
    analyticsData.reports.forEach(report => {
        const row = document.createElement('tr');
        
        const statusClass = `status-${report.status.toLowerCase()}`;
        const severityClass = `severity-${report.severity.toLowerCase()}`;
        
        row.innerHTML = `
            <td>${formatDate(report.date)}</td>
            <td>${report.type}</td>
            <td>${report.location}</td>
            <td class="${severityClass}">${report.severity}</td>
            <td>${formatNumber(report.affected)}</td>
            <td>${report.responseTime}</td>
            <td><span class="status-badge ${statusClass}">${report.status}</span></td>
        `;
        
        tbody.appendChild(row);
    });
}

// Format date
function formatDate(dateString) {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-BD', {
        day: '2-digit',
        month: 'short',
        year: 'numeric'
    });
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

// Format large numbers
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

// Refresh individual chart
function refreshChart(chartName) {
    if (charts[chartName]) {
        // Simulate data update
        simulateChartDataUpdate(chartName);
        charts[chartName].update();
        showNotification(`${getChartDisplayName(chartName)} refreshed`);
    }
}

// Get display name for charts
function getChartDisplayName(chartName) {
    const names = {
        'incidentTrend': 'Incident Trend Chart',
        'regionalImpact': 'Regional Impact Chart',
        'disasterType': 'Disaster Type Chart',
        'responseMetrics': 'Response Metrics Chart',
        'economicImpact': 'Economic Impact Chart',
        'seasonalPattern': 'Seasonal Pattern Chart'
    };
    return names[chartName] || 'Chart';
}

// Simulate chart data updates
function simulateChartDataUpdate(chartName) {
    if (!analyticsData.incidentTrends) return;

    // Add small random variations to make updates realistic
    analyticsData.incidentTrends.data = analyticsData.incidentTrends.data.map(value => 
        Math.max(5, value + Math.floor(Math.random() * 3) - 1)
    );
    
    analyticsData.overview.totalIncidents = Math.max(140, 
        analyticsData.overview.totalIncidents + Math.floor(Math.random() * 5) - 2);
    
    analyticsData.overview.totalAffected = Math.max(2000000, 
        analyticsData.overview.totalAffected + Math.floor(Math.random() * 50000) - 25000);
}

// Refresh reports
function refreshReports() {
    showNotification('Reports data refreshed');
    updateReportsTable();
}

// Filter reports (placeholder)
function filterReports() {
    showNotification('Filter options will be available soon');
}

// Handle time range change
function handleTimeRangeChange(event) {
    const timeRange = event.target.value;
    showNotification(`Time range changed to: ${getTimeRangeDisplayName(timeRange)}`);
    // In a real app, this would reload data for the selected time range
}

// Get time range display name
function getTimeRangeDisplayName(timeRange) {
    const names = {
        '7d': 'Last 7 Days',
        '30d': 'Last 30 Days',
        '90d': 'Last 90 Days',
        '1y': 'Last Year'
    };
    return names[timeRange] || timeRange;
}

// Export report
function exportReport() {
    showNotification('Exporting analytics report...');
    // Simulate export process
    setTimeout(() => {
        showNotification('Report exported successfully as PDF');
    }, 1500);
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
    console.log('Analytics real-time updates started (5 second interval)');
}

// Simulate comprehensive data updates
function simulateDataUpdate() {
    // Update overview metrics with realistic variations
    analyticsData.overview.totalIncidents = Math.max(140, 
        analyticsData.overview.totalIncidents + Math.floor(Math.random() * 3) - 1);
    
    analyticsData.overview.totalAffected = Math.max(2000000, 
        analyticsData.overview.totalAffected + Math.floor(Math.random() * 20000) - 10000);
    
    analyticsData.overview.economicLoss = Math.max(100000000, 
        analyticsData.overview.economicLoss + Math.floor(Math.random() * 5000000) - 2500000);
    
    analyticsData.overview.avgResponseTime = Math.max(3.5, 
        Math.min(5.5, analyticsData.overview.avgResponseTime + (Math.random() * 0.2 - 0.1)));
    
    // Update all charts
    Object.keys(charts).forEach(chartName => {
        if (charts[chartName]) {
            charts[chartName].update('none');
        }
    });
    
    // Update UI
    updateAnalyticsUI();
    
    console.log('Analytics data updated at:', new Date().toLocaleTimeString());
}

// Stop real-time updates
function stopRealTimeUpdates() {
    if (updateInterval) {
        clearInterval(updateInterval);
        console.log('Analytics real-time updates stopped');
    }
}

// Export for global access
window.Analytics = {
    initializeAnalytics,
    startRealTimeUpdates,
    stopRealTimeUpdates
};

console.log('Analytics page JS loaded successfully');