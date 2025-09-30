// Settings & Configuration JavaScript for Bangladesh Disaster Management

let settingsData = {};
let currentSettings = {};
let updateInterval;

// Default settings data
const defaultSettings = {
    general: {
        systemLanguage: 'en',
        timezone: 'Asia/Dhaka',
        dateFormat: 'dd/mm/yyyy',
        refreshRate: 5,
        theme: 'dark',
        mapProvider: 'openstreetmap',
        defaultView: 'overview',
        defaultRegion: 'all',
        disasterTypes: ['flood', 'cyclone', 'landslide']
    },
    notifications: {
        emailNotifications: true,
        pushNotifications: true,
        smsNotifications: false,
        soundAlerts: true,
        highRiskThreshold: 75,
        mediumRiskThreshold: 50,
        lowStockThreshold: 20,
        criticalStockThreshold: 10,
        emergencyContacts: [
            '+8801712345678',
            '+8801812345678',
            '+8801912345678',
            '999 (National Emergency Service)'
        ]
    },
    dataManagement: {
        dataRetention: 365,
        autoBackup: true,
        backupFrequency: 'weekly',
        backupLocation: 'cloud',
        exportFormat: 'excel',
        includeSensitive: false
    },
    system: {
        maintenanceMode: false,
        autoUpdates: true,
        errorReporting: true
    },
    api: {
        apiEnabled: true,
        apiRateLimit: 1000,
        apiKey: 'sk_bd_********************************',
        webhookUrl: '',
        webhookEvents: []
    }
};

// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    console.log('Settings page initializing...');
    initializeSettings();
    setupEventListeners();
    loadCurrentSettings();
    updateSystemInfo();
    console.log('Settings page initialized successfully');
});

// Initialize Settings
function initializeSettings() {
    // Load settings from localStorage or use defaults
    const savedSettings = localStorage.getItem('abhashai_settings');
    if (savedSettings) {
        settingsData = JSON.parse(savedSettings);
        currentSettings = JSON.parse(savedSettings);
    } else {
        settingsData = JSON.parse(JSON.stringify(defaultSettings));
        currentSettings = JSON.parse(JSON.stringify(defaultSettings));
        saveSettings();
    }
    
    console.log('Settings loaded successfully');
}

// Setup Event Listeners
function setupEventListeners() {
    // Tab navigation
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.addEventListener('click', function() {
            const tabId = this.dataset.tab;
            switchTab(tabId);
        });
    });

    // Save and reset buttons
    document.getElementById('saveSettings')?.addEventListener('click', saveSettings);
    document.getElementById('resetSettings')?.addEventListener('click', resetSettings);

    // General settings
    document.getElementById('systemLanguage')?.addEventListener('change', updateSetting);
    document.getElementById('timezone')?.addEventListener('change', updateSetting);
    document.getElementById('dateFormat')?.addEventListener('change', updateSetting);
    document.getElementById('refreshRate')?.addEventListener('change', updateSetting);
    document.getElementById('theme')?.addEventListener('change', updateSetting);
    document.getElementById('mapProvider')?.addEventListener('change', updateSetting);
    document.getElementById('defaultView')?.addEventListener('change', updateSetting);
    document.getElementById('defaultRegion')?.addEventListener('change', updateSetting);

    // Disaster type checkboxes
    document.querySelectorAll('input[name="disasterTypes"]').forEach(checkbox => {
        checkbox.addEventListener('change', updateDisasterTypes);
    });

    // Notification toggles
    document.getElementById('emailNotifications')?.addEventListener('change', updateSetting);
    document.getElementById('pushNotifications')?.addEventListener('change', updateSetting);
    document.getElementById('smsNotifications')?.addEventListener('change', updateSetting);
    document.getElementById('soundAlerts')?.addEventListener('change', updateSetting);

    // Threshold inputs
    document.getElementById('highRiskThreshold')?.addEventListener('change', updateSetting);
    document.getElementById('mediumRiskThreshold')?.addEventListener('change', updateSetting);
    document.getElementById('lowStockThreshold')?.addEventListener('change', updateSetting);
    document.getElementById('criticalStockThreshold')?.addEventListener('change', updateSetting);

    // Emergency contacts
    document.getElementById('emergencyContacts')?.addEventListener('change', updateSetting);

    // Data management
    document.getElementById('dataRetention')?.addEventListener('change', updateSetting);
    document.getElementById('autoBackup')?.addEventListener('change', updateSetting);
    document.getElementById('backupFrequency')?.addEventListener('change', updateSetting);
    document.getElementById('backupLocation')?.addEventListener('change', updateSetting);
    document.getElementById('exportFormat')?.addEventListener('change', updateSetting);
    document.getElementById('includeSensitive')?.addEventListener('change', updateSetting);

    // Data actions
    document.getElementById('exportAllData')?.addEventListener('click', exportAllData);
    document.getElementById('clearCache')?.addEventListener('click', clearCache);
    document.getElementById('purgeOldData')?.addEventListener('click', purgeOldData);

    // User management
    document.getElementById('addUser')?.addEventListener('click', addUser);

    // System settings
    document.getElementById('maintenanceMode')?.addEventListener('change', updateSetting);
    document.getElementById('autoUpdates')?.addEventListener('change', updateSetting);
    document.getElementById('errorReporting')?.addEventListener('change', updateSetting);

    // System actions
    document.getElementById('checkUpdates')?.addEventListener('click', checkUpdates);
    document.getElementById('systemRestart')?.addEventListener('click', systemRestart);
    document.getElementById('systemShutdown')?.addEventListener('click', systemShutdown);

    // API settings
    document.getElementById('apiEnabled')?.addEventListener('change', updateSetting);
    document.getElementById('apiRateLimit')?.addEventListener('change', updateSetting);
    document.getElementById('revealApiKey')?.addEventListener('click', revealApiKey);
    document.getElementById('webhookUrl')?.addEventListener('change', updateSetting);
    document.getElementById('webhookEvents')?.addEventListener('change', updateWebhookEvents);

    // Integration configuration
    document.querySelectorAll('.integration-actions .btn-table').forEach(button => {
        button.addEventListener('click', function() {
            const integration = this.closest('.integration-item');
            const integrationName = integration.querySelector('.integration-name').textContent;
            configureIntegration(integrationName);
        });
    });

    // User edit buttons
    document.querySelectorAll('.user-actions .btn-table').forEach(button => {
        button.addEventListener('click', function() {
            const userItem = this.closest('.user-item');
            const userName = userItem.querySelector('.user-name').textContent;
            editUser(userName);
        });
    });
}

// Switch between settings tabs
function switchTab(tabId) {
    // Hide all tabs
    document.querySelectorAll('.settings-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Remove active class from all tabs
    document.querySelectorAll('.nav-tab').forEach(tab => {
        tab.classList.remove('active');
    });
    
    // Show selected tab
    document.getElementById(`${tabId}-tab`)?.classList.add('active');
    
    // Activate selected tab button
    document.querySelector(`[data-tab="${tabId}"]`)?.classList.add('active');
    
    showNotification(`Switched to ${getTabDisplayName(tabId)} settings`);
}

// Get tab display name
function getTabDisplayName(tabId) {
    const names = {
        'general': 'General',
        'notifications': 'Notifications',
        'data-management': 'Data Management',
        'users': 'Users & Roles',
        'system': 'System',
        'api': 'API & Integration'
    };
    return names[tabId] || tabId;
}

// Load current settings into form
function loadCurrentSettings() {
    // General settings
    setSelectValue('systemLanguage', settingsData.general.systemLanguage);
    setSelectValue('timezone', settingsData.general.timezone);
    setSelectValue('dateFormat', settingsData.general.dateFormat);
    setSelectValue('refreshRate', settingsData.general.refreshRate.toString());
    setSelectValue('theme', settingsData.general.theme);
    setSelectValue('mapProvider', settingsData.general.mapProvider);
    setSelectValue('defaultView', settingsData.general.defaultView);
    setSelectValue('defaultRegion', settingsData.general.defaultRegion);

    // Disaster types
    document.querySelectorAll('input[name="disasterTypes"]').forEach(checkbox => {
        checkbox.checked = settingsData.general.disasterTypes.includes(checkbox.value);
    });

    // Notification settings
    setToggleValue('emailNotifications', settingsData.notifications.emailNotifications);
    setToggleValue('pushNotifications', settingsData.notifications.pushNotifications);
    setToggleValue('smsNotifications', settingsData.notifications.smsNotifications);
    setToggleValue('soundAlerts', settingsData.notifications.soundAlerts);

    // Thresholds
    setInputValue('highRiskThreshold', settingsData.notifications.highRiskThreshold);
    setInputValue('mediumRiskThreshold', settingsData.notifications.mediumRiskThreshold);
    setInputValue('lowStockThreshold', settingsData.notifications.lowStockThreshold);
    setInputValue('criticalStockThreshold', settingsData.notifications.criticalStockThreshold);

    // Emergency contacts
    setTextareaValue('emergencyContacts', settingsData.notifications.emergencyContacts.join('\n'));

    // Data management
    setSelectValue('dataRetention', settingsData.dataManagement.dataRetention.toString());
    setToggleValue('autoBackup', settingsData.dataManagement.autoBackup);
    setSelectValue('backupFrequency', settingsData.dataManagement.backupFrequency);
    setSelectValue('backupLocation', settingsData.dataManagement.backupLocation);
    setSelectValue('exportFormat', settingsData.dataManagement.exportFormat);
    setToggleValue('includeSensitive', settingsData.dataManagement.includeSensitive);

    // System settings
    setToggleValue('maintenanceMode', settingsData.system.maintenanceMode);
    setToggleValue('autoUpdates', settingsData.system.autoUpdates);
    setToggleValue('errorReporting', settingsData.system.errorReporting);

    // API settings
    setToggleValue('apiEnabled', settingsData.api.apiEnabled);
    setInputValue('apiRateLimit', settingsData.api.apiRateLimit);
    setInputValue('apiKey', settingsData.api.apiKey);
    setInputValue('webhookUrl', settingsData.api.webhookUrl);

    // Webhook events
    const webhookEvents = document.getElementById('webhookEvents');
    if (webhookEvents) {
        Array.from(webhookEvents.options).forEach(option => {
            option.selected = settingsData.api.webhookEvents.includes(option.value);
        });
    }

    console.log('Settings loaded into form');
}

// Helper functions for setting form values
function setSelectValue(selectId, value) {
    const element = document.getElementById(selectId);
    if (element) element.value = value;
}

function setToggleValue(toggleId, value) {
    const element = document.getElementById(toggleId);
    if (element) element.checked = value;
}

function setInputValue(inputId, value) {
    const element = document.getElementById(inputId);
    if (element) element.value = value;
}

function setTextareaValue(textareaId, value) {
    const element = document.getElementById(textareaId);
    if (element) element.value = value;
}

// Update setting when changed
function updateSetting(event) {
    const element = event.target;
    const settingPath = getSettingPath(element.id);
    
    if (settingPath) {
        let value;
        
        if (element.type === 'checkbox') {
            value = element.checked;
        } else if (element.type === 'number') {
            value = parseInt(element.value) || 0;
        } else {
            value = element.value;
        }
        
        setNestedProperty(settingsData, settingPath, value);
        showNotification(`Setting updated: ${getSettingDisplayName(element.id)}`);
    }
}

// Update disaster types
function updateDisasterTypes() {
    const checkedTypes = Array.from(document.querySelectorAll('input[name="disasterTypes"]:checked'))
        .map(checkbox => checkbox.value);
    
    settingsData.general.disasterTypes = checkedTypes;
    showNotification('Disaster types updated');
}

// Update webhook events
function updateWebhookEvents() {
    const webhookEvents = document.getElementById('webhookEvents');
    const selectedEvents = Array.from(webhookEvents.selectedOptions).map(option => option.value);
    
    settingsData.api.webhookEvents = selectedEvents;
    showNotification('Webhook events updated');
}

// Get setting path from element ID
function getSettingPath(elementId) {
    const pathMap = {
        // General settings
        'systemLanguage': 'general.systemLanguage',
        'timezone': 'general.timezone',
        'dateFormat': 'general.dateFormat',
        'refreshRate': 'general.refreshRate',
        'theme': 'general.theme',
        'mapProvider': 'general.mapProvider',
        'defaultView': 'general.defaultView',
        'defaultRegion': 'general.defaultRegion',
        
        // Notification settings
        'emailNotifications': 'notifications.emailNotifications',
        'pushNotifications': 'notifications.pushNotifications',
        'smsNotifications': 'notifications.smsNotifications',
        'soundAlerts': 'notifications.soundAlerts',
        'highRiskThreshold': 'notifications.highRiskThreshold',
        'mediumRiskThreshold': 'notifications.mediumRiskThreshold',
        'lowStockThreshold': 'notifications.lowStockThreshold',
        'criticalStockThreshold': 'notifications.criticalStockThreshold',
        'emergencyContacts': 'notifications.emergencyContacts',
        
        // Data management
        'dataRetention': 'dataManagement.dataRetention',
        'autoBackup': 'dataManagement.autoBackup',
        'backupFrequency': 'dataManagement.backupFrequency',
        'backupLocation': 'dataManagement.backupLocation',
        'exportFormat': 'dataManagement.exportFormat',
        'includeSensitive': 'dataManagement.includeSensitive',
        
        // System settings
        'maintenanceMode': 'system.maintenanceMode',
        'autoUpdates': 'system.autoUpdates',
        'errorReporting': 'system.errorReporting',
        
        // API settings
        'apiEnabled': 'api.apiEnabled',
        'apiRateLimit': 'api.apiRateLimit',
        'apiKey': 'api.apiKey',
        'webhookUrl': 'api.webhookUrl'
    };
    
    return pathMap[elementId];
}

// Get setting display name
function getSettingDisplayName(elementId) {
    const names = {
        'systemLanguage': 'System Language',
        'timezone': 'Timezone',
        'dateFormat': 'Date Format',
        'refreshRate': 'Auto-refresh Rate',
        'theme': 'Theme',
        'mapProvider': 'Map Provider',
        'defaultView': 'Default View',
        'defaultRegion': 'Default Region',
        'emailNotifications': 'Email Notifications',
        'pushNotifications': 'Push Notifications',
        'smsNotifications': 'SMS Alerts',
        'soundAlerts': 'Sound Alerts',
        'highRiskThreshold': 'High Risk Threshold',
        'mediumRiskThreshold': 'Medium Risk Threshold',
        'lowStockThreshold': 'Low Stock Threshold',
        'criticalStockThreshold': 'Critical Stock Threshold',
        'emergencyContacts': 'Emergency Contacts',
        'dataRetention': 'Data Retention',
        'autoBackup': 'Auto Backup',
        'backupFrequency': 'Backup Frequency',
        'backupLocation': 'Backup Location',
        'exportFormat': 'Export Format',
        'includeSensitive': 'Include Sensitive Data',
        'maintenanceMode': 'Maintenance Mode',
        'autoUpdates': 'Automatic Updates',
        'errorReporting': 'Error Reporting',
        'apiEnabled': 'API Enabled',
        'apiRateLimit': 'API Rate Limit',
        'apiKey': 'API Key',
        'webhookUrl': 'Webhook URL'
    };
    
    return names[elementId] || elementId;
}

// Set nested property helper
function setNestedProperty(obj, path, value) {
    const keys = path.split('.');
    let current = obj;
    
    for (let i = 0; i < keys.length - 1; i++) {
        if (!current[keys[i]]) {
            current[keys[i]] = {};
        }
        current = current[keys[i]];
    }
    
    // Handle emergency contacts specially
    if (path === 'notifications.emergencyContacts') {
        current[keys[keys.length - 1]] = value.split('\n').filter(line => line.trim());
    } else {
        current[keys[keys.length - 1]] = value;
    }
}

// Save settings
function saveSettings() {
    // Update emergency contacts from textarea
    const contactsTextarea = document.getElementById('emergencyContacts');
    if (contactsTextarea) {
        settingsData.notifications.emergencyContacts = contactsTextarea.value
            .split('\n')
            .filter(line => line.trim());
    }
    
    // Save to localStorage
    localStorage.setItem('abhashai_settings', JSON.stringify(settingsData));
    currentSettings = JSON.parse(JSON.stringify(settingsData));
    
    // Apply settings immediately
    applySettings();
    
    showNotification('Settings saved successfully');
    updateLastUpdated();
}

// Reset settings to default
function resetSettings() {
    if (confirm('Are you sure you want to reset all settings to default? This action cannot be undone.')) {
        settingsData = JSON.parse(JSON.stringify(defaultSettings));
        loadCurrentSettings();
        saveSettings();
        showNotification('Settings reset to default values');
    }
}

// Apply settings system-wide
function applySettings() {
    // Apply refresh rate
    const refreshRate = settingsData.general.refreshRate;
    if (refreshRate > 0) {
        // This would be implemented in the main dashboard
        console.log(`Auto-refresh rate set to: ${refreshRate} seconds`);
    }
    
    // Apply theme
    const theme = settingsData.general.theme;
    document.body.setAttribute('data-theme', theme);
    
    // Apply language
    const language = settingsData.general.systemLanguage;
    document.documentElement.lang = language;
    
    // Apply other settings as needed
    console.log('Settings applied system-wide');
}

// Data management actions
function exportAllData() {
    showNotification('Exporting all system data...');
    // Simulate export process
    setTimeout(() => {
        const dataStr = JSON.stringify(settingsData, null, 2);
        const dataBlob = new Blob([dataStr], {type: 'application/json'});
        
        // Create download link
        const link = document.createElement('a');
        link.href = URL.createObjectURL(dataBlob);
        link.download = `abhashai-backup-${new Date().toISOString().split('T')[0]}.json`;
        link.click();
        
        showNotification('All data exported successfully');
    }, 2000);
}

function clearCache() {
    showNotification('Clearing system cache...');
    setTimeout(() => {
        // Clear various caches
        localStorage.removeItem('abhashai_cache');
        sessionStorage.clear();
        showNotification('System cache cleared successfully');
    }, 1500);
}

function purgeOldData() {
    if (confirm('Are you sure you want to purge all data older than retention period? This action cannot be undone.')) {
        showNotification('Purging old data...');
        setTimeout(() => {
            showNotification('Old data purged successfully');
        }, 2000);
    }
}

// User management
function addUser() {
    showNotification('Opening user creation form...');
    // In a real application, this would open a modal or navigate to user creation
}

function editUser(userName) {
    showNotification(`Editing user: ${userName}`);
    // In a real application, this would open an edit form
}

// System actions
function checkUpdates() {
    showNotification('Checking for system updates...');
    setTimeout(() => {
        showNotification('System is up to date');
    }, 2000);
}

function systemRestart() {
    if (confirm('Are you sure you want to restart the system? This will temporarily interrupt services.')) {
        showNotification('System restart initiated...');
        setTimeout(() => {
            showNotification('System restart completed');
        }, 3000);
    }
}

function systemShutdown() {
    if (confirm('Are you sure you want to shutdown the system? This will stop all services.')) {
        showNotification('System shutdown initiated...');
        setTimeout(() => {
            showNotification('System has been shut down');
        }, 3000);
    }
}

// API actions
function revealApiKey() {
    const apiKeyInput = document.getElementById('apiKey');
    const revealButton = document.getElementById('revealApiKey');
    
    if (apiKeyInput.type === 'password') {
        apiKeyInput.type = 'text';
        revealButton.innerHTML = '<i class="fas fa-eye-slash"></i>';
        showNotification('API key revealed');
    } else {
        apiKeyInput.type = 'password';
        revealButton.innerHTML = '<i class="fas fa-eye"></i>';
        showNotification('API key hidden');
    }
}

function configureIntegration(integrationName) {
    showNotification(`Configuring integration: ${integrationName}`);
    // In a real application, this would open a configuration modal
}

// Update system information
function updateSystemInfo() {
    document.getElementById('systemLastUpdate').textContent = new Date().toLocaleString();
    document.getElementById('lastUpdated').textContent = new Date().toLocaleTimeString();
    
    // Simulate dynamic system info updates
    startSystemInfoUpdates();
}

// Start system info real-time updates
function startSystemInfoUpdates() {
    updateInterval = setInterval(() => {
        // Update uptime
        const uptimeElement = document.getElementById('serverUptime');
        if (uptimeElement) {
            // Simulate uptime increase
            const currentUptime = uptimeElement.textContent;
            // This would be calculated from actual server start time
        }
        
        // Update memory usage with slight variation
        const memoryElement = document.getElementById('memoryUsage');
        if (memoryElement) {
            const currentUsage = parseInt(memoryElement.textContent);
            const newUsage = Math.max(30, Math.min(80, currentUsage + (Math.random() * 6 - 3)));
            memoryElement.textContent = `${Math.round(newUsage)}%`;
        }
        
        // Update last updated time
        document.getElementById('lastUpdated').textContent = new Date().toLocaleTimeString();
    }, 5000);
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

// Update last updated time
function updateLastUpdated() {
    const lastUpdatedElement = document.getElementById('lastUpdated');
    if (lastUpdatedElement) {
        lastUpdatedElement.textContent = new Date().toLocaleTimeString();
    }
}

// Stop updates (for cleanup)
function stopUpdates() {
    if (updateInterval) {
        clearInterval(updateInterval);
    }
}

// Export for global access
window.Settings = {
    initializeSettings,
    saveSettings,
    resetSettings,
    stopUpdates
};

console.log('Settings page JS loaded successfully');