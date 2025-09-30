// Risk Zones Map JavaScript for Bangladesh Disaster Management

let map;
let riskZones = [];
let currentMarkers = [];
let updateInterval;
let satelliteMode = false;
let selectedZone = null;

// Realistic Bangladesh risk zones data
const bangladeshRiskZones = {
    zones: [
        {
            id: 1,
            name: "Sylhet Haor Basin",
            type: "flood",
            riskLevel: "extreme",
            coordinates: [24.5, 91.2],
            radius: 25000,
            population: "1.8M",
            lastIncident: "Major Flood - Jun 2022",
            division: "sylhet",
            description: "Low-lying wetland area prone to monsoon flooding",
            alerts: 4,
            shelters: 45
        },
        {
            id: 2,
            name: "Cox's Bazar Coastal Belt",
            type: "cyclone",
            riskLevel: "extreme",
            coordinates: [21.5, 92.0],
            radius: 20000,
            population: "2.3M",
            lastIncident: "Cyclone Mocha - May 2023",
            division: "chattogram",
            description: "Coastal region vulnerable to cyclones and storm surges",
            alerts: 3,
            shelters: 38
        },
        {
            id: 3,
            name: "Rangpur River Basin",
            type: "flood",
            riskLevel: "high",
            coordinates: [25.8, 89.0],
            radius: 30000,
            population: "3.2M",
            lastIncident: "River Flood - Aug 2023",
            division: "rangpur",
            description: "Brahmaputra river basin with frequent flooding",
            alerts: 2,
            shelters: 52
        },
        {
            id: 4,
            name: "Chittagong Hill Tracts",
            type: "landslide",
            riskLevel: "high",
            coordinates: [22.8, 92.2],
            radius: 18000,
            population: "1.6M",
            lastIncident: "Landslide - Jul 2023",
            division: "chattogram",
            description: "Hilly terrain susceptible to landslides during heavy rain",
            alerts: 3,
            shelters: 28
        },
        {
            id: 5,
            name: "Barishal Coastal Zone",
            type: "cyclone",
            riskLevel: "high",
            coordinates: [22.3, 90.5],
            radius: 22000,
            population: "2.1M",
            lastIncident: "Storm Surge - Sep 2023",
            division: "barishal",
            description: "Southern coastal area affected by cyclones",
            alerts: 2,
            shelters: 41
        },
        {
            id: 6,
            name: "Dhaka City Region",
            type: "earthquake",
            riskLevel: "medium",
            coordinates: [23.8, 90.4],
            radius: 15000,
            population: "12.5M",
            lastIncident: "Minor Tremor - Jan 2023",
            division: "dhaka",
            description: "Urban area with moderate seismic risk",
            alerts: 1,
            shelters: 85
        },
        {
            id: 7,
            name: "Khulna Sundarbans",
            type: "cyclone",
            riskLevel: "medium",
            coordinates: [22.0, 89.5],
            radius: 28000,
            population: "1.2M",
            lastIncident: "Coastal Flood - May 2023",
            division: "khulna",
            description: "Mangrove forest region with cyclone risk",
            alerts: 1,
            shelters: 32
        },
        {
            id: 8,
            name: "Rajshahi River Erosion",
            type: "river-erosion",
            riskLevel: "medium",
            coordinates: [24.4, 88.6],
            radius: 12000,
            population: "850K",
            lastIncident: "Bank Erosion - Oct 2023",
            division: "rajshahi",
            description: "Padma river erosion prone areas",
            alerts: 2,
            shelters: 24
        },
        {
            id: 9,
            name: "Mymensingh Flood Plains",
            type: "flood",
            riskLevel: "low",
            coordinates: [24.8, 90.4],
            radius: 16000,
            population: "1.1M",
            lastIncident: "Local Flood - Aug 2023",
            division: "mymensingh",
            description: "Moderate flood risk agricultural area",
            alerts: 0,
            shelters: 36
        }
    ],
    alerts: [
        {
            id: 1,
            title: "Flood Warning - Sylhet Region",
            description: "Heavy rainfall expected in haor basin areas",
            type: "warning",
            priority: "high",
            location: "Sylhet Division",
            time: "2 hours ago",
            zoneId: 1
        },
        {
            id: 2,
            title: "Cyclone Alert - Coastal Areas",
            description: "Low pressure system developing in Bay of Bengal",
            type: "danger",
            priority: "critical",
            location: "Chattogram, Barishal",
            time: "5 hours ago",
            zoneId: 2
        },
        {
            id: 3,
            title: "Landslide Risk - Hill Tracts",
            description: "Continuous rainfall increasing landslide probability",
            type: "warning",
            priority: "medium",
            location: "Chittagong Hill Tracts",
            time: "1 day ago",
            zoneId: 4
        },
        {
            id: 4,
            title: "River Erosion - Northern Districts",
            description: "Increasing erosion reported along Brahmaputra",
            type: "info",
            priority: "medium",
            location: "Rangpur Division",
            time: "1 day ago",
            zoneId: 3
        }
    ],
    activities: {
        1: [
            { id: 1, title: "Relief distribution ongoing", type: "relief", time: "1 hour ago" },
            { id: 2, title: "Shelter capacity increased", type: "shelter", time: "3 hours ago" },
            { id: 3, title: "Medical team deployed", type: "medical", time: "5 hours ago" }
        ],
        2: [
            { id: 1, title: "Cyclone preparedness meeting", type: "meeting", time: "2 hours ago" },
            { id: 2, title: "Coastal evacuation planned", type: "evacuation", time: "4 hours ago" }
        ],
        3: [
            { id: 1, title: "Flood monitoring active", type: "monitoring", time: "30 minutes ago" },
            { id: 2, title: "Emergency supplies dispatched", type: "relief", time: "2 hours ago" }
        ]
    }
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Risk Zones page initializing...');
    initializeMap();
    startRealTimeUpdates();
    setupEventListeners();
    updateStats();
    updateAlertsList();
});

// Initialize Map
function initializeMap() {
    console.log('Initializing Bangladesh Risk Zones Map...');
    
    // Create map centered on Bangladesh
    map = L.map('bangladeshMap').setView([23.6850, 90.3563], 7);
    
    // Add base tile layer
    const osmLayer = L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 12,
        minZoom: 6
    }).addTo(map);
    
    // Add satellite layer (initially hidden)
    const satelliteLayer = L.tileLayer('https://{s}.tile.opentopomap.org/{z}/{x}/{y}.png', {
        attribution: '© OpenStreetMap contributors',
        maxZoom: 12,
        minZoom: 6
    });
    
    // Store layers for later use
    window.mapLayers = {
        base: osmLayer,
        satellite: satelliteLayer
    };
    
    // Add risk zones
    addRiskZones();
    
    console.log('Map initialized successfully');
}

// Add risk zones to map
function addRiskZones() {
    bangladeshRiskZones.zones.forEach(zone => {
        const color = getRiskColor(zone.riskLevel);
        const opacity = getRiskOpacity(zone.riskLevel);
        
        // Create circle for the risk zone
        const circle = L.circle(zone.coordinates, {
            color: color,
            fillColor: color,
            fillOpacity: opacity,
            weight: 2,
            radius: zone.radius
        }).addTo(map);
        
        // Store zone data with circle
        circle.zoneData = zone;
        
        // Add popup
        circle.bindPopup(createZonePopup(zone), {
            className: 'risk-zone-popup'
        });
        
        // Add click event
        circle.on('click', function(e) {
            selectZone(zone, circle);
        });
        
        // Add hover effects
        circle.on('mouseover', function(e) {
            this.setStyle({
                weight: 3,
                fillOpacity: opacity + 0.1
            });
        });
        
        circle.on('mouseout', function(e) {
            if (selectedZone !== zone) {
                this.setStyle({
                    weight: 2,
                    fillOpacity: opacity
                });
            }
        });
        
        currentMarkers.push(circle);
        
        // Add zone marker
        addZoneMarker(zone);
    });
}

// Add zone marker with icon
function addZoneMarker(zone) {
    const icon = L.divIcon({
        className: `risk-marker ${zone.riskLevel}`,
        html: `<div class="marker-pin ${zone.riskLevel}"><i class="fas ${getDisasterIcon(zone.type)}"></i></div>`,
        iconSize: [30, 30],
        iconAnchor: [15, 15]
    });
    
    const marker = L.marker(zone.coordinates, { icon: icon }).addTo(map);
    
    marker.bindPopup(createZonePopup(zone), {
        className: 'risk-zone-popup'
    });
    
    marker.on('click', function(e) {
        selectZone(zone);
    });
    
    currentMarkers.push(marker);
}

// Create zone popup content
function createZonePopup(zone) {
    return `
        <div class="popup-header">
            <h3>${zone.name}</h3>
            <div class="risk-level ${zone.riskLevel}">${zone.riskLevel.toUpperCase()} RISK</div>
        </div>
        <div class="popup-details">
            <p><strong>Type:</strong> ${zone.type}</p>
            <p><strong>Population:</strong> ${zone.population}</p>
            <p><strong>Division:</strong> ${zone.division}</p>
            <p><strong>Alerts:</strong> ${zone.alerts} active</p>
            <p><strong>Shelters:</strong> ${zone.shelters} available</p>
            <p><strong>Last Incident:</strong> ${zone.lastIncident}</p>
        </div>
    `;
}

// Get risk color
function getRiskColor(riskLevel) {
    switch(riskLevel) {
        case 'extreme': return '#7209b7';
        case 'high': return '#e63946';
        case 'medium': return '#f72585';
        case 'low': return '#4cc9f0';
        default: return '#a7c957';
    }
}

// Get risk opacity
function getRiskOpacity(riskLevel) {
    switch(riskLevel) {
        case 'extreme': return 0.4;
        case 'high': return 0.3;
        case 'medium': return 0.2;
        case 'low': return 0.1;
        default: return 0.1;
    }
}

// Get disaster icon
function getDisasterIcon(type) {
    switch(type) {
        case 'flood': return 'fa-water';
        case 'cyclone': return 'fa-wind';
        case 'landslide': return 'fa-mountain';
        case 'earthquake': return 'fa-hill-rockslide';
        case 'river-erosion': return 'fa-water';
        default: return 'fa-triangle-exclamation';
    }
}

// Select zone
function selectZone(zone, circle = null) {
    selectedZone = zone;
    
    // Update details panel
    updateZoneDetails(zone);
    
    // Highlight selected zone
    currentMarkers.forEach(marker => {
        if (marker.zoneData && marker.zoneData.id === zone.id) {
            marker.setStyle({
                weight: 4,
                fillOpacity: getRiskOpacity(zone.riskLevel) + 0.15
            });
            if (!circle && marker instanceof L.Circle) {
                map.setView(marker.getLatLng(), 9);
            }
        } else if (marker.zoneData) {
            marker.setStyle({
                weight: 2,
                fillOpacity: getRiskOpacity(marker.zoneData.riskLevel)
            });
        }
    });
    
    // Open popup if circle is provided
    if (circle) {
        circle.openPopup();
    }
    
    showNotification(`Selected: ${zone.name}`);
}

// Update zone details
function updateZoneDetails(zone) {
    document.getElementById('selectedZone').textContent = zone.name;
    document.getElementById('zoneRiskLevel').textContent = zone.riskLevel.toUpperCase();
    document.getElementById('zoneRiskLevel').className = `risk-badge ${zone.riskLevel}`;
    document.getElementById('zoneDisasterType').textContent = zone.type.charAt(0).toUpperCase() + zone.type.slice(1);
    document.getElementById('zonePopulation').textContent = zone.population;
    document.getElementById('zoneLastIncident').textContent = zone.lastIncident;
    
    // Update activities
    updateZoneActivities(zone.id);
}

// Update zone activities
function updateZoneActivities(zoneId) {
    const activitiesContainer = document.getElementById('zoneActivities');
    const activities = bangladeshRiskZones.activities[zoneId] || [];
    
    if (activities.length === 0) {
        activitiesContainer.innerHTML = `
            <div class="activity-placeholder">
                <i class="fas fa-map-marker-alt"></i>
                <p>No recent activities for this zone</p>
            </div>
        `;
        return;
    }
    
    activitiesContainer.innerHTML = '';
    
    activities.forEach(activity => {
        const activityElement = document.createElement('div');
        activityElement.className = 'activity-item';
        
        const icon = getActivityIcon(activity.type);
        
        activityElement.innerHTML = `
            <div class="activity-icon">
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

// Get activity icon
function getActivityIcon(type) {
    switch(type) {
        case 'relief': return 'fas fa-box';
        case 'shelter': return 'fas fa-home';
        case 'medical': return 'fas fa-first-aid';
        case 'meeting': return 'fas fa-users';
        case 'evacuation': return 'fas fa-truck';
        case 'monitoring': return 'fas fa-binoculars';
        default: return 'fas fa-tasks';
    }
}

// Setup event listeners
function setupEventListeners() {
    // Filter controls
    document.getElementById('disasterType')?.addEventListener('change', filterZones);
    document.getElementById('riskLevel')?.addEventListener('change', filterZones);
    document.getElementById('division')?.addEventListener('change', filterZones);
    
    // Map controls
    document.getElementById('toggleSatellite')?.addEventListener('click', toggleSatellite);
    document.getElementById('refreshMap')?.addEventListener('click', refreshMap);
    document.getElementById('zoomIn')?.addEventListener('click', zoomIn);
    document.getElementById('zoomOut')?.addEventListener('click', zoomOut);
    document.getElementById('resetView')?.addEventListener('click', resetView);
    
    // Zone actions
    document.getElementById('clearSelection')?.addEventListener('click', clearSelection);
    document.getElementById('viewAlerts')?.addEventListener('click', viewAlerts);
    document.getElementById('allocateResources')?.addEventListener('click', allocateResources);
    document.getElementById('generateReport')?.addEventListener('click', generateReport);
    
    // Layer controls
    document.getElementById('floodLayer')?.addEventListener('change', updateLayers);
    document.getElementById('cycloneLayer')?.addEventListener('change', updateLayers);
    document.getElementById('landslideLayer')?.addEventListener('change', updateLayers);
    document.getElementById('sheltersLayer')?.addEventListener('change', updateLayers);
    
    // Refresh alerts
    document.getElementById('refreshAlerts')?.addEventListener('click', refreshAlerts);
}

// Filter zones
function filterZones() {
    const disasterType = document.getElementById('disasterType').value;
    const riskLevel = document.getElementById('riskLevel').value;
    const division = document.getElementById('division').value;
    
    // Clear current markers
    currentMarkers.forEach(marker => map.removeLayer(marker));
    currentMarkers = [];
    
    // Filter zones
    const filteredZones = bangladeshRiskZones.zones.filter(zone => {
        const typeMatch = disasterType === 'all' || zone.type === disasterType;
        const riskMatch = riskLevel === 'all' || zone.riskLevel === riskLevel;
        const divisionMatch = division === 'all' || zone.division === division;
        
        return typeMatch && riskMatch && divisionMatch;
    });
    
    // Add filtered zones
    filteredZones.forEach(zone => {
        const color = getRiskColor(zone.riskLevel);
        const opacity = getRiskOpacity(zone.riskLevel);
        
        const circle = L.circle(zone.coordinates, {
            color: color,
            fillColor: color,
            fillOpacity: opacity,
            weight: 2,
            radius: zone.radius
        }).addTo(map);
        
        circle.zoneData = zone;
        circle.bindPopup(createZonePopup(zone), {
            className: 'risk-zone-popup'
        });
        
        circle.on('click', function(e) {
            selectZone(zone, circle);
        });
        
        currentMarkers.push(circle);
        addZoneMarker(zone);
    });
    
    showNotification(`Showing ${filteredZones.length} risk zones`);
}

// Toggle satellite view
function toggleSatellite() {
    satelliteMode = !satelliteMode;
    
    if (satelliteMode) {
        map.removeLayer(window.mapLayers.base);
        map.addLayer(window.mapLayers.satellite);
        document.getElementById('toggleSatellite').innerHTML = '<i class="fas fa-map"></i> Map View';
    } else {
        map.removeLayer(window.mapLayers.satellite);
        map.addLayer(window.mapLayers.base);
        document.getElementById('toggleSatellite').innerHTML = '<i class="fas fa-satellite"></i> Satellite';
    }
    
    showNotification(satelliteMode ? 'Satellite view activated' : 'Map view activated');
}

// Refresh map
function refreshMap() {
    showNotification('Map data refreshed');
    updateStats();
    updateAlertsList();
}

// Zoom controls
function zoomIn() {
    map.zoomIn();
}

function zoomOut() {
    map.zoomOut();
}

function resetView() {
    map.setView([23.6850, 90.3563], 7);
    clearSelection();
}

// Clear selection
function clearSelection() {
    selectedZone = null;
    
    // Reset all zones to default style
    currentMarkers.forEach(marker => {
        if (marker.zoneData) {
            marker.setStyle({
                weight: 2,
                fillOpacity: getRiskOpacity(marker.zoneData.riskLevel)
            });
        }
    });
    
    // Reset details panel
    document.getElementById('selectedZone').textContent = 'Click on a zone on the map';
    document.getElementById('zoneRiskLevel').textContent = '-';
    document.getElementById('zoneRiskLevel').className = 'risk-badge';
    document.getElementById('zoneDisasterType').textContent = '-';
    document.getElementById('zonePopulation').textContent = '-';
    document.getElementById('zoneLastIncident').textContent = '-';
    
    document.getElementById('zoneActivities').innerHTML = `
        <div class="activity-placeholder">
            <i class="fas fa-map-marker-alt"></i>
            <p>Select a zone to view activities</p>
        </div>
    `;
}

// Zone actions
function viewAlerts() {
    if (!selectedZone) {
        showNotification('Please select a zone first');
        return;
    }
    showNotification(`Viewing alerts for ${selectedZone.name}`);
}

function allocateResources() {
    if (!selectedZone) {
        showNotification('Please select a zone first');
        return;
    }
    showNotification(`Allocating resources to ${selectedZone.name}`);
}

function generateReport() {
    if (!selectedZone) {
        showNotification('Please select a zone first');
        return;
    }
    showNotification(`Generating report for ${selectedZone.name}`);
}

// Update layers based on checkboxes
function updateLayers() {
    // This would control which risk zones are visible
    // For now, we'll just show a notification
    showNotification('Map layers updated');
}

// Update stats
function updateStats() {
    const extremeZones = bangladeshRiskZones.zones.filter(zone => zone.riskLevel === 'extreme').length;
    const highZones = bangladeshRiskZones.zones.filter(zone => zone.riskLevel === 'high').length;
    const totalAffected = bangladeshRiskZones.zones.reduce((sum, zone) => sum + parseInt(zone.population), 0);
    const activeAlerts = bangladeshRiskZones.alerts.length;
    
    document.getElementById('extremeZones').textContent = extremeZones;
    document.getElementById('highZones').textContent = highZones;
    document.getElementById('affectedAreas').textContent = bangladeshRiskZones.zones.length;
    document.getElementById('activeAlerts').textContent = activeAlerts;
    
    document.getElementById('lastUpdated').textContent = new Date().toLocaleTimeString();
}

// Update alerts list
function updateAlertsList() {
    const alertsContainer = document.getElementById('alertsList');
    if (!alertsContainer) return;

    alertsContainer.innerHTML = '';
    
    bangladeshRiskZones.alerts.forEach(alert => {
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

// Get alert icon
function getAlertIcon(type) {
    switch(type) {
        case 'warning': return 'fas fa-exclamation-triangle';
        case 'danger': return 'fas fa-skull-crossbones';
        case 'info': return 'fas fa-info-circle';
        default: return 'fas fa-bell';
    }
}

// Refresh alerts
function refreshAlerts() {
    showNotification('Alerts refreshed');
    updateAlertsList();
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
    console.log('Risk Zones real-time updates started (5 second interval)');
}

// Simulate data updates
function simulateDataUpdate() {
    // Update zone data with realistic variations
    bangladeshRiskZones.zones.forEach(zone => {
        // Randomly update alert counts
        zone.alerts = Math.max(0, Math.min(5, zone.alerts + Math.floor(Math.random() * 2) - 1));
        
        // Randomly update shelter counts
        zone.shelters = Math.max(20, Math.min(100, zone.shelters + Math.floor(Math.random() * 3) - 1));
    });
    
    // Update stats
    updateStats();
    
    // Update last updated time
    document.getElementById('lastUpdated').textContent = new Date().toLocaleTimeString();
    
    console.log('Risk Zones data updated at:', new Date().toLocaleTimeString());
}

// Stop real-time updates
function stopRealTimeUpdates() {
    if (updateInterval) {
        clearInterval(updateInterval);
        console.log('Risk Zones real-time updates stopped');
    }
}

// Export for global access
window.RiskZones = {
    initializeMap,
    startRealTimeUpdates,
    stopRealTimeUpdates,
    selectZone,
    clearSelection
};

console.log('Risk Zones page JS loaded successfully');