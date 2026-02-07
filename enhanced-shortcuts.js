// ===================================
// JCDWS - Enhanced Keyboard Shortcuts
// ===================================

/**
 * Enhanced Keyboard Shortcuts Manager
 * Extends the basic accessibility.js shortcuts
 */
const EnhancedShortcuts = {
    shortcuts: {
        // Navigation
        'g+c': { action: () => window.location.href = 'cases.html', description: 'Go to Cases' },
        'g+d': { action: () => window.location.href = 'documents.html', description: 'Go to Documents' },
        'g+h': { action: () => window.location.href = 'hearings.html', description: 'Go to Hearings' },
        'g+m': { action: () => window.location.href = 'messages.html', description: 'Go to Messages' },
        'g+n': { action: () => window.location.href = 'notifications.html', description: 'Go to Notifications' },
        'g+p': { action: () => window.location.href = 'profile.html', description: 'Go to Profile' },
        'g+s': { action: () => window.location.href = 'settings.html', description: 'Go to Settings' },
        'g+a': { action: () => window.location.href = 'analytics.html', description: 'Go to Analytics' },

        // Actions
        'n+c': { action: () => EnhancedShortcuts.createNewCase(), description: 'New Case' },
        'n+d': { action: () => EnhancedShortcuts.uploadDocument(), description: 'Upload Document' },
        'n+m': { action: () => EnhancedShortcuts.composeMessage(), description: 'New Message' },

        // View toggles
        'v+g': { action: () => EnhancedShortcuts.toggleView('grid'), description: 'Grid View' },
        'v+l': { action: () => EnhancedShortcuts.toggleView('list'), description: 'List View' },
        'v+c': { action: () => EnhancedShortcuts.toggleView('calendar'), description: 'Calendar View' },

        // Utility
        'ctrl+/': { action: () => EnhancedShortcuts.showHelp(), description: 'Show Shortcuts Help' },
        'ctrl+,': { action: () => window.location.href = 'settings.html', description: 'Open Settings' },
        'ctrl+shift+d': { action: () => EnhancedShortcuts.toggleDarkMode(), description: 'Toggle Dark Mode' },
        'ctrl+shift+n': { action: () => EnhancedShortcuts.markAllAsRead(), description: 'Mark All as Read' },

        // Already defined in accessibility.js
        'ctrl+k': { action: () => { }, description: 'Focus Search', skipRegister: true },
        'ctrl+n': { action: () => { }, description: 'New Item', skipRegister: true },
        'ctrl+s': { action: () => { }, description: 'Save', skipRegister: true },
        'escape': { action: () => { }, description: 'Close Modal/Cancel', skipRegister: true },
        '?': { action: () => { }, description: 'Show Help', skipRegister: true }
    },

    keySequence: [],
    sequenceTimeout: null,

    /**
     * Initialize enhanced shortcuts
     */
    init: function () {
        document.addEventListener('keydown', (e) => this.handleKeyPress(e));
        console.log('[Enhanced Shortcuts] Initialized');
    },

    /**
     * Handle key press
     */
    handleKeyPress: function (e) {
        // Build key combination string
        let key = '';
        if (e.ctrlKey) key += 'ctrl+';
        if (e.shiftKey) key += 'shift+';
        if (e.altKey) key += 'alt+';
        key += e.key.toLowerCase();

        // Check for direct shortcuts
        if (this.shortcuts[key] && !this.shortcuts[key].skipRegister) {
            e.preventDefault();
            this.shortcuts[key].action();
            return;
        }

        // Handle key sequences (like 'g+c')
        if (!e.ctrlKey && !e.shiftKey && !e.altKey) {
            this.keySequence.push(e.key.toLowerCase());

            // Clear timeout
            if (this.sequenceTimeout) {
                clearTimeout(this.sequenceTimeout);
            }

            // Check for sequence match
            const sequence = this.keySequence.join('+');
            if (this.shortcuts[sequence]) {
                e.preventDefault();
                this.shortcuts[sequence].action();
                this.keySequence = [];
            } else {
                // Reset sequence after 1 second
                this.sequenceTimeout = setTimeout(() => {
                    this.keySequence = [];
                }, 1000);
            }
        }
    },

    /**
     * Show shortcuts help modal
     */
    showHelp: function () {
        const modal = document.createElement('div');
        modal.className = 'shortcuts-modal-overlay';
        modal.id = 'shortcuts-help-modal';

        const categories = {
            'Navigation': ['g+c', 'g+d', 'g+h', 'g+m', 'g+n', 'g+p', 'g+s', 'g+a'],
            'Actions': ['n+c', 'n+d', 'n+m', 'ctrl+k', 'ctrl+n', 'ctrl+s'],
            'View': ['v+g', 'v+l', 'v+c'],
            'Utility': ['ctrl+/', 'ctrl+,', 'ctrl+shift+d', 'ctrl+shift+n', 'escape', '?']
        };

        let helpHTML = `
            <div class="shortcuts-modal">
                <div class="shortcuts-modal-header">
                    <h2>⌨️ Keyboard Shortcuts</h2>
                    <button class="shortcuts-modal-close" onclick="document.getElementById('shortcuts-help-modal').remove()">✕</button>
                </div>
                <div class="shortcuts-modal-body">
        `;

        Object.keys(categories).forEach(category => {
            helpHTML += `<div class="shortcuts-category">
                <h3>${category}</h3>
                <div class="shortcuts-list">`;

            categories[category].forEach(key => {
                if (this.shortcuts[key]) {
                    helpHTML += `
                        <div class="shortcut-item">
                            <kbd class="shortcut-key">${this.formatKey(key)}</kbd>
                            <span class="shortcut-description">${this.shortcuts[key].description}</span>
                        </div>
                    `;
                }
            });

            helpHTML += `</div></div>`;
        });

        helpHTML += `
                </div>
                <div class="shortcuts-modal-footer">
                    <p>Press <kbd>Ctrl</kbd> + <kbd>/</kbd> or <kbd>?</kbd> to toggle this help</p>
                </div>
            </div>
        `;

        modal.innerHTML = helpHTML;
        document.body.appendChild(modal);

        // Close on overlay click
        modal.addEventListener('click', (e) => {
            if (e.target === modal) {
                modal.remove();
            }
        });

        // Close on Escape
        const escapeHandler = (e) => {
            if (e.key === 'Escape') {
                modal.remove();
                document.removeEventListener('keydown', escapeHandler);
            }
        };
        document.addEventListener('keydown', escapeHandler);
    },

    /**
     * Format key for display
     */
    formatKey: function (key) {
        return key
            .split('+')
            .map(k => k.charAt(0).toUpperCase() + k.slice(1))
            .join(' + ');
    },

    /**
     * Action handlers
     */
    createNewCase: function () {
        if (typeof showToast === 'function') {
            showToast('Create new case feature coming soon', 'info');
        }
    },

    uploadDocument: function () {
        const uploadBtn = document.querySelector('[data-action="upload"]');
        if (uploadBtn) {
            uploadBtn.click();
        } else if (typeof showToast === 'function') {
            showToast('Navigate to Documents page to upload', 'info');
        }
    },

    composeMessage: function () {
        const composeBtn = document.querySelector('[data-action="compose"]');
        if (composeBtn) {
            composeBtn.click();
        } else {
            window.location.href = 'messages.html';
        }
    },

    toggleView: function (viewType) {
        const viewBtn = document.querySelector(`[data-view="${viewType}"]`);
        if (viewBtn) {
            viewBtn.click();
        }
    },

    toggleDarkMode: function () {
        const currentTheme = localStorage.getItem('theme') || 'light';
        const newTheme = currentTheme === 'light' ? 'dark' : 'light';
        localStorage.setItem('theme', newTheme);
        document.documentElement.setAttribute('data-theme', newTheme);

        if (typeof showToast === 'function') {
            showToast(`Switched to ${newTheme} mode`, 'success', 2000);
        }
    },

    markAllAsRead: function () {
        if (window.location.pathname.includes('notifications.html')) {
            const markAllBtn = document.querySelector('[data-action="mark-all-read"]');
            if (markAllBtn) {
                markAllBtn.click();
            }
        } else if (typeof showToast === 'function') {
            showToast('Navigate to Notifications to mark all as read', 'info');
        }
    }
};

// Auto-initialize
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => EnhancedShortcuts.init());
} else {
    EnhancedShortcuts.init();
}

// Export for global use
if (typeof window !== 'undefined') {
    window.EnhancedShortcuts = EnhancedShortcuts;
}
