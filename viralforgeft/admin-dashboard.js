/**
 * Admin Dashboard Module
 * System administration and maintenance functionality
 * Author: MiniMax Agent
 */

class AdminDashboard {
    constructor() {
        this.isAuthenticated = false;
        this.systemData = {
            status: 'online',
            uptime: '99.9%',
            activeUsers: 24,
            storage: {
                used: 2.4,
                total: 10.0,
                unit: 'GB'
            },
            apiHealth: {
                runway: 'connected',
                pika: 'disconnected',
                stability: 'connected'
            },
            recentActivity: [],
            stats: {
                videosGenerated: 127,
                scriptsCreated: 42,
                videosRepurposed: 18,
                totalStorage: '3.2 GB'
            }
        };
        this.apiKeys = {
            runway: '',
            pika: '',
            stability: '',
            openai: ''
        };
        this.logs = [];
        this.settings = {
            maintenance: false,
            autoBackup: true,
            logLevel: 'info',
            maxStorage: '10GB'
        };
    }

    /**
     * Authenticate admin access
     * @param {string} password - Admin password
     * @returns {boolean} Authentication success
     */
    authenticate(password) {
        if (password === '2211') {
            this.isAuthenticated = true;
            this.loadSystemData();
            return true;
        }
        return false;
    }

    /**
     * Load system data and initialize dashboard
     */
    loadSystemData() {
        // Simulate loading real system data
        this.systemData.recentActivity = [
            {
                id: 1,
                type: 'video',
                message: 'New video generated successfully',
                timestamp: new Date(Date.now() - 2 * 60 * 1000),
                icon: 'video'
            },
            {
                id: 2,
                type: 'script',
                message: 'Script generated for TikTok format',
                timestamp: new Date(Date.now() - 5 * 60 * 1000),
                icon: 'script'
            },
            {
                id: 3,
                type: 'repurpose',
                message: 'Video repurposed from Instagram',
                timestamp: new Date(Date.now() - 8 * 60 * 1000),
                icon: 'repurpose'
            },
            {
                id: 4,
                type: 'export',
                message: 'Video exported for YouTube Shorts',
                timestamp: new Date(Date.now() - 12 * 60 * 1000),
                icon: 'export'
            },
            {
                id: 5,
                type: 'api',
                message: 'API connection restored - Runway ML',
                timestamp: new Date(Date.now() - 15 * 60 * 1000),
                icon: 'api'
            }
        ];

        // Update UI
        this.updateDashboardUI();
    }

    /**
     * Update dashboard UI with current data
     */
    updateDashboardUI() {
        // Update system status indicators
        this.updateSystemStatus();
        
        // Update API status
        this.updateApiStatus();
        
        // Update quick stats
        this.updateQuickStats();
        
        // Update activity feed
        this.updateActivityFeed();
        
        // Update maintenance status
        this.updateMaintenanceStatus();
    }

    /**
     * Update system status indicators
     */
    updateSystemStatus() {
        const statusItems = document.querySelectorAll('.status-item');
        statusItems.forEach(item => {
            const label = item.querySelector('.status-label')?.textContent?.toLowerCase();
            const valueElement = item.querySelector('.status-value');
            
            if (label?.includes('server status')) {
                valueElement.textContent = this.systemData.status;
                valueElement.className = 'status-value online';
            } else if (label?.includes('api health')) {
                const healthy = Object.values(this.systemData.apiHealth).filter(status => status === 'connected').length;
                valueElement.textContent = healthy >= 2 ? 'Healthy' : 'Warning';
                valueElement.className = 'status-value ' + (healthy >= 2 ? 'online' : 'warning');
            } else if (label?.includes('storage used')) {
                const used = this.systemData.storage.used;
                const total = this.systemData.storage.total;
                valueElement.textContent = `${used} GB / ${total} GB`;
            } else if (label?.includes('active users')) {
                valueElement.textContent = this.systemData.activeUsers.toString();
            }
        });
    }

    /**
     * Update API status indicators
     */
    updateApiStatus() {
        const apiItems = document.querySelectorAll('.api-item');
        apiItems.forEach((item, index) => {
            const apiNames = ['runway', 'pika', 'stability'];
            const apiName = apiNames[index];
            const statusElement = item.querySelector('.api-status');
            
            if (statusElement) {
                const status = this.systemData.apiHealth[apiName];
                statusElement.textContent = status === 'connected' ? 'Connected' : 'Not Configured';
                statusElement.className = 'api-status ' + (status === 'connected' ? '' : 'warning');
            }
        });
    }

    /**
     * Update quick stats display
     */
    updateQuickStats() {
        const statValues = document.querySelectorAll('.stat-value');
        const stats = this.systemData.stats;
        
        if (statValues[0]) statValues[0].textContent = stats.videosGenerated.toString();
        if (statValues[1]) statValues[1].textContent = stats.scriptsCreated.toString();
        if (statValues[2]) statValues[2].textContent = stats.videosRepurposed.toString();
        if (statValues[3]) statValues[3].textContent = stats.totalStorage;
    }

    /**
     * Update activity feed
     */
    updateActivityFeed() {
        const activityList = document.querySelector('.activity-list');
        if (!activityList) return;

        activityList.innerHTML = '';
        
        this.systemData.recentActivity.forEach(activity => {
            const activityItem = document.createElement('div');
            activityItem.className = 'activity-item';
            
            const timeAgo = this.getTimeAgo(activity.timestamp);
            
            activityItem.innerHTML = `
                <div class="activity-icon ${activity.icon}"></div>
                <div class="activity-content">
                    <p>${activity.message}</p>
                    <span class="activity-time">${timeAgo}</span>
                </div>
            `;
            
            activityList.appendChild(activityItem);
        });
    }

    /**
     * Update maintenance status
     */
    updateMaintenanceStatus() {
        const maintenanceStatus = document.getElementById('maintenanceStatus');
        const maintenanceText = document.getElementById('maintenanceText');
        const maintenanceToggle = document.getElementById('maintenanceToggle');
        
        if (this.settings.maintenance) {
            if (maintenanceStatus) {
                maintenanceStatus.className = 'status-indicator offline';
            }
            if (maintenanceText) {
                maintenanceText.textContent = 'System is under maintenance';
            }
            if (maintenanceToggle) {
                maintenanceToggle.innerHTML = `
                    <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="23 4 23 10 17 10"></polyline>
                        <polyline points="1 20 1 14 7 14"></polyline>
                        <path d="M20.49 9A9 9 0 0 0 5.64 5.64L1 10m22 4l-4.64 4.36A9 9 0 0 1 3.51 15"></path>
                    </svg>
                    Bring System Online
                `;
            }
        } else {
            if (maintenanceStatus) {
                maintenanceStatus.className = 'status-indicator online';
            }
            if (maintenanceText) {
                maintenanceText.textContent = 'System is online';
            }
            if (maintenanceToggle) {
                maintenanceToggle.innerHTML = `
                    <svg class="btn-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <circle cx="12" cy="12" r="10"></circle>
                        <line x1="12" y1="8" x2="12" y2="12"></line>
                        <line x1="12" y1="16" x2="12.01" y2="16"></line>
                    </svg>
                    Toggle Maintenance Mode
                `;
            }
        }
    }

    /**
     * Configure API settings
     * @param {string} provider - API provider name
     * @param {string} apiKey - API key
     * @returns {Promise<Object>} Configuration result
     */
    async configureApi(provider, apiKey) {
        try {
            // Validate API key format
            if (!this.validateApiKey(provider, apiKey)) {
                throw new Error('Invalid API key format');
            }

            // Store API key (in production, this should be encrypted)
            this.apiKeys[provider] = apiKey;
            
            // Test API connection
            const connectionResult = await this.testApiConnection(provider, apiKey);
            
            if (connectionResult.success) {
                this.systemData.apiHealth[provider] = 'connected';
                this.logActivity('api', `API connection established - ${provider}`);
                showNotification(`${provider} API configured successfully`, 'success');
            } else {
                this.systemData.apiHealth[provider] = 'error';
                showNotification(`${provider} API configuration failed`, 'error');
            }

            this.updateDashboardUI();
            
            return connectionResult;
        } catch (error) {
            console.error('API configuration failed:', error);
            showNotification(`Configuration failed: ${error.message}`, 'error');
            return { success: false, error: error.message };
        }
    }

    /**
     * Test API connection
     * @param {string} provider - API provider
     * @param {string} apiKey - API key
     * @returns {Promise<Object>} Test result
     */
    async testApiConnection(provider, apiKey) {
        // Simulate API testing
        await this.delay(2000);
        
        const success = Math.random() > 0.2; // 80% success rate for demo
        
        return {
            success,
            latency: Math.floor(Math.random() * 500) + 100,
            status: success ? 'connected' : 'error',
            message: success ? 'Connection successful' : 'Connection failed'
        };
    }

    /**
     * Validate API key format
     * @param {string} provider - API provider
     * @param {string} apiKey - API key
     * @returns {boolean} Validation result
     */
    validateApiKey(provider, apiKey) {
        const patterns = {
            runway: /^rk-[a-zA-Z0-9]{32}$/,
            pika: /^pika-[a-zA-Z0-9]{24}$/,
            stability: /^sk-[a-zA-Z0-9]{48}$/,
            openai: /^sk-[a-zA-Z0-9]{48}$/
        };
        
        const pattern = patterns[provider];
        return pattern ? pattern.test(apiKey) : true;
    }

    /**
     * Clear system cache
     * @returns {Promise<Object>} Operation result
     */
    async clearCache() {
        try {
            showNotification('Clearing cache...', 'info');
            
            // Simulate cache clearing operations
            await this.delay(2000);
            
            // Clear various cache types
            await Promise.all([
                this.clearLocalStorage(),
                this.clearSessionStorage(),
                this.clearVideoCache(),
                this.clearApiCache()
            ]);
            
            this.logActivity('system', 'System cache cleared');
            showNotification('Cache cleared successfully', 'success');
            
            return { success: true, message: 'Cache cleared' };
        } catch (error) {
            console.error('Cache clearing failed:', error);
            showNotification('Failed to clear cache', 'error');
            return { success: false, error: error.message };
        }
    }

    /**
     * Create system backup
     * @returns {Promise<Object>} Backup result
     */
    async createBackup() {
        try {
            showNotification('Creating backup...', 'info');
            
            const backupData = {
                timestamp: new Date().toISOString(),
                systemData: this.systemData,
                apiKeys: this.apiKeys,
                settings: this.settings,
                logs: this.logs,
                userData: await this.exportUserData(),
                videoData: await this.exportVideoData()
            };
            
            // Simulate backup creation
            await this.delay(3000);
            
            const backupBlob = new Blob([JSON.stringify(backupData, null, 2)], {
                type: 'application/json'
            });
            
            const url = URL.createObjectURL(backupBlob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `viralforge-backup-${new Date().toISOString().split('T')[0]}.json`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
            
            this.logActivity('system', 'System backup created');
            showNotification('Backup created successfully', 'success');
            
            return { success: true, message: 'Backup created and downloaded' };
        } catch (error) {
            console.error('Backup creation failed:', error);
            showNotification('Failed to create backup', 'error');
            return { success: false, error: error.message };
        }
    }

    /**
     * Toggle maintenance mode
     * @returns {Promise<Object>} Operation result
     */
    async toggleMaintenanceMode() {
        try {
            const newMode = !this.settings.maintenance;
            
            if (newMode) {
                showNotification('Enabling maintenance mode...', 'warning');
                await this.delay(1000);
                
                // Notify active users
                await this.notifyUsers('maintenance');
            } else {
                showNotification('Disabling maintenance mode...', 'info');
                await this.delay(1000);
            }
            
            this.settings.maintenance = newMode;
            this.updateMaintenanceStatus();
            
            this.logActivity('system', `Maintenance mode ${newMode ? 'enabled' : 'disabled'}`);
            showNotification(`Maintenance mode ${newMode ? 'enabled' : 'disabled'}`, 'success');
            
            return { success: true, mode: newMode };
        } catch (error) {
            console.error('Maintenance mode toggle failed:', error);
            showNotification('Failed to toggle maintenance mode', 'error');
            return { success: false, error: error.message };
        }
    }

    /**
     * View system logs
     * @returns {Promise<Object>} Logs data
     */
    async viewSystemLogs() {
        try {
            // Generate demo logs
            const logs = this.generateDemoLogs();
            this.logs = logs;
            
            const logWindow = window.open('', '_blank', 'width=800,height=600');
            logWindow.document.write(`
                <html>
                    <head>
                        <title>System Logs - ViralForge Admin</title>
                        <style>
                            body { font-family: monospace; background: #1a1a1a; color: #e4e4e7; padding: 20px; }
                            .log-entry { margin: 5px 0; padding: 5px; border-left: 3px solid #8B5CF6; }
                            .log-info { border-color: #3B82F6; }
                            .log-warning { border-color: #F59E0B; }
                            .log-error { border-color: #EF4444; }
                            .timestamp { color: #9CA3AF; }
                            .level { font-weight: bold; }
                        </style>
                    </head>
                    <body>
                        <h1>System Logs</h1>
                        ${logs.map(log => `
                            <div class="log-entry log-${log.level}">
                                <span class="timestamp">[${log.timestamp}]</span>
                                <span class="level">${log.level.toUpperCase()}:</span>
                                ${log.message}
                            </div>
                        `).join('')}
                    </body>
                </html>
            `);
            
            this.logActivity('system', 'System logs accessed');
            return { success: true, logs };
        } catch (error) {
            console.error('Failed to view logs:', error);
            showNotification('Failed to view logs', 'error');
            return { success: false, error: error.message };
        }
    }

    /**
     * Open user settings modal
     */
    openUserSettings() {
        const modal = document.createElement('div');
        modal.className = 'modal-overlay';
        modal.innerHTML = `
            <div class="modal-content">
                <div class="modal-header">
                    <h3>System Settings</h3>
                    <button class="modal-close" onclick="this.closest('.modal-overlay').remove()">×</button>
                </div>
                <div class="modal-body">
                    <div class="setting-group">
                        <label>Auto Backup</label>
                        <input type="checkbox" ${this.settings.autoBackup ? 'checked' : ''} id="autoBackup">
                    </div>
                    <div class="setting-group">
                        <label>Log Level</label>
                        <select id="logLevel">
                            <option value="error" ${this.settings.logLevel === 'error' ? 'selected' : ''}>Error Only</option>
                            <option value="info" ${this.settings.logLevel === 'info' ? 'selected' : ''}>Info & Above</option>
                            <option value="debug" ${this.settings.logLevel === 'debug' ? 'selected' : ''}>All Logs</option>
                        </select>
                    </div>
                    <div class="setting-group">
                        <label>Max Storage</label>
                        <select id="maxStorage">
                            <option value="5GB" ${this.settings.maxStorage === '5GB' ? 'selected' : ''}>5 GB</option>
                            <option value="10GB" ${this.settings.maxStorage === '10GB' ? 'selected' : ''}>10 GB</option>
                            <option value="25GB" ${this.settings.maxStorage === '25GB' ? 'selected' : ''}>25 GB</option>
                        </select>
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn-secondary" onclick="this.closest('.modal-overlay').remove()">Cancel</button>
                    <button class="btn-primary" id="saveSettings">Save Changes</button>
                </div>
            </div>
        `;
        
        document.body.appendChild(modal);
        
        // Handle save
        document.getElementById('saveSettings').addEventListener('click', () => {
            this.settings.autoBackup = document.getElementById('autoBackup').checked;
            this.settings.logLevel = document.getElementById('logLevel').value;
            this.settings.maxStorage = document.getElementById('maxStorage').value;
            
            this.logActivity('system', 'Settings updated');
            showNotification('Settings saved', 'success');
            modal.remove();
        });
    }

    // Helper methods
    getTimeAgo(timestamp) {
        const now = new Date();
        const diff = now - timestamp;
        const minutes = Math.floor(diff / 60000);
        
        if (minutes < 1) return 'Just now';
        if (minutes < 60) return `${minutes} minute${minutes > 1 ? 's' : ''} ago`;
        
        const hours = Math.floor(minutes / 60);
        if (hours < 24) return `${hours} hour${hours > 1 ? 's' : ''} ago`;
        
        const days = Math.floor(hours / 24);
        return `${days} day${days > 1 ? 's' : ''} ago`;
    }

    logActivity(type, message) {
        this.systemData.recentActivity.unshift({
            id: Date.now(),
            type,
            message,
            timestamp: new Date(),
            icon: type
        });
        
        // Keep only last 20 activities
        this.systemData.recentActivity = this.systemData.recentActivity.slice(0, 20);
        
        this.updateActivityFeed();
    }

    async clearLocalStorage() {
        return new Promise(resolve => {
            localStorage.clear();
            setTimeout(resolve, 100);
        });
    }

    async clearSessionStorage() {
        return new Promise(resolve => {
            sessionStorage.clear();
            setTimeout(resolve, 100);
        });
    }

    async clearVideoCache() {
        // Simulate clearing video cache
        return this.delay(500);
    }

    async clearApiCache() {
        // Simulate clearing API cache
        return this.delay(300);
    }

    async exportUserData() {
        // Simulate user data export
        return { users: 42, projects: 127 };
    }

    async exportVideoData() {
        // Simulate video data export
        return { videos: 156, totalSize: '3.2 GB' };
    }

    async notifyUsers(type) {
        // Simulate user notification
        console.log(`Notifying users about ${type}`);
    }

    generateDemoLogs() {
        const logs = [];
        const levels = ['info', 'warning', 'error'];
        const messages = [
            'Video processing completed',
            'API rate limit approaching',
            'Cache cleared successfully',
            'User login detected',
            'Video export finished',
            'Database connection established',
            'Backup process initiated',
            'Maintenance mode toggled'
        ];
        
        for (let i = 0; i < 50; i++) {
            logs.push({
                timestamp: new Date(Date.now() - i * 60000).toLocaleTimeString(),
                level: levels[Math.floor(Math.random() * levels.length)],
                message: messages[Math.floor(Math.random() * messages.length)]
            });
        }
        
        return logs;
    }

    delay(ms) {
        return new Promise(resolve => setTimeout(resolve, ms));
    }
}

// Create global admin instance
window.adminDashboard = new AdminDashboard();