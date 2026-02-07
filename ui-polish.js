// ===================================
// JCDWS - UI/UX Polish Utilities
// ===================================

/**
 * Loading State Manager
 * Handles loading indicators across the application
 */
const LoadingManager = {
    // Show loading spinner
    show: function (containerId = 'main-content', message = 'Loading...') {
        const container = document.getElementById(containerId) || document.body;
        const loadingHTML = `
            <div class="loading-overlay" id="loading-overlay">
                <div class="loading-spinner-container">
                    <div class="loading-spinner"></div>
                    <p class="loading-message">${message}</p>
                </div>
            </div>
        `;
        container.insertAdjacentHTML('beforeend', loadingHTML);
    },

    // Hide loading spinner
    hide: function () {
        const overlay = document.getElementById('loading-overlay');
        if (overlay) {
            overlay.remove();
        }
    },

    // Show inline loading (for buttons, etc.)
    showInline: function (element, text = '') {
        if (!element) return;
        element.disabled = true;
        element.dataset.originalText = element.innerHTML;
        element.innerHTML = `
            <span class="inline-spinner"></span>
            ${text || 'Loading...'}
        `;
    },

    // Hide inline loading
    hideInline: function (element) {
        if (!element) return;
        element.disabled = false;
        if (element.dataset.originalText) {
            element.innerHTML = element.dataset.originalText;
            delete element.dataset.originalText;
        }
    }
};

/**
 * Error Handler
 * Centralized error handling and display
 */
const ErrorHandler = {
    // Show error message
    show: function (message, type = 'error', duration = 5000) {
        const errorHTML = `
            <div class="error-alert error-alert-${type}" id="error-alert">
                <div class="error-content">
                    <svg class="error-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        ${type === 'error' ?
                '<circle cx="12" cy="12" r="10"></circle><line x1="12" y1="8" x2="12" y2="12"></line><line x1="12" y1="16" x2="12.01" y2="16"></line>' :
                type === 'warning' ?
                    '<path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z"></path><line x1="12" y1="9" x2="12" y2="13"></line><line x1="12" y1="17" x2="12.01" y2="17"></line>' :
                    '<path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"></path><polyline points="22 4 12 14.01 9 11.01"></polyline>'
            }
                    </svg>
                    <span class="error-message">${message}</span>
                </div>
                <button class="error-close" onclick="ErrorHandler.hide()">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>
        `;

        // Remove existing error
        this.hide();

        // Add new error
        document.body.insertAdjacentHTML('afterbegin', errorHTML);

        // Auto-hide after duration
        if (duration > 0) {
            setTimeout(() => this.hide(), duration);
        }
    },

    // Hide error message
    hide: function () {
        const alert = document.getElementById('error-alert');
        if (alert) {
            alert.classList.add('error-alert-exit');
            setTimeout(() => alert.remove(), 300);
        }
    },

    // Handle API errors
    handleApiError: function (error) {
        console.error('API Error:', error);
        this.show('An error occurred. Please try again later.', 'error');
    },

    // Handle validation errors
    handleValidationError: function (errors) {
        const errorMessages = Array.isArray(errors) ? errors.join(', ') : errors;
        this.show(errorMessages, 'warning');
    }
};

/**
 * Form Validator
 * Comprehensive form validation
 */
const FormValidator = {
    // Validate single field
    validateField: function (field, rules = {}) {
        const value = field.value.trim();
        const errors = [];

        // Required validation
        if (rules.required && !value) {
            errors.push(`${field.name || 'This field'} is required`);
        }

        // Email validation
        if (rules.email && value) {
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailRegex.test(value)) {
                errors.push('Please enter a valid email address');
            }
        }

        // Phone validation (Indian format)
        if (rules.phone && value) {
            const phoneRegex = /^[+]?91[-\s]?[6-9]\d{9}$/;
            if (!phoneRegex.test(value.replace(/\s/g, ''))) {
                errors.push('Please enter a valid phone number');
            }
        }

        // Min length validation
        if (rules.minLength && value.length < rules.minLength) {
            errors.push(`Minimum ${rules.minLength} characters required`);
        }

        // Max length validation
        if (rules.maxLength && value.length > rules.maxLength) {
            errors.push(`Maximum ${rules.maxLength} characters allowed`);
        }

        // Pattern validation
        if (rules.pattern && value) {
            const regex = new RegExp(rules.pattern);
            if (!regex.test(value)) {
                errors.push(rules.patternMessage || 'Invalid format');
            }
        }

        // Custom validation
        if (rules.custom && typeof rules.custom === 'function') {
            const customError = rules.custom(value);
            if (customError) {
                errors.push(customError);
            }
        }

        return errors;
    },

    // Show field error
    showFieldError: function (field, errors) {
        // Remove existing error
        this.clearFieldError(field);

        if (errors.length > 0) {
            field.classList.add('field-error');
            const errorDiv = document.createElement('div');
            errorDiv.className = 'field-error-message';
            errorDiv.textContent = errors[0];
            field.parentNode.appendChild(errorDiv);
            return false;
        }
        return true;
    },

    // Clear field error
    clearFieldError: function (field) {
        field.classList.remove('field-error');
        const errorMsg = field.parentNode.querySelector('.field-error-message');
        if (errorMsg) {
            errorMsg.remove();
        }
    },

    // Validate entire form
    validateForm: function (formId, validationRules) {
        const form = document.getElementById(formId);
        if (!form) return false;

        let isValid = true;
        const formData = {};

        Object.keys(validationRules).forEach(fieldName => {
            const field = form.querySelector(`[name="${fieldName}"]`);
            if (field) {
                const errors = this.validateField(field, validationRules[fieldName]);
                const fieldValid = this.showFieldError(field, errors);
                if (!fieldValid) isValid = false;
                formData[fieldName] = field.value.trim();
            }
        });

        return isValid ? formData : null;
    },

    // Real-time validation
    attachRealTimeValidation: function (formId, validationRules) {
        const form = document.getElementById(formId);
        if (!form) return;

        Object.keys(validationRules).forEach(fieldName => {
            const field = form.querySelector(`[name="${fieldName}"]`);
            if (field) {
                field.addEventListener('blur', () => {
                    const errors = this.validateField(field, validationRules[fieldName]);
                    this.showFieldError(field, errors);
                });

                field.addEventListener('input', () => {
                    if (field.classList.contains('field-error')) {
                        const errors = this.validateField(field, validationRules[fieldName]);
                        if (errors.length === 0) {
                            this.clearFieldError(field);
                        }
                    }
                });
            }
        });
    }
};

/**
 * Confirmation Dialog
 * Show confirmation dialogs for destructive actions
 */
const ConfirmDialog = {
    show: function (options = {}) {
        const {
            title = 'Confirm Action',
            message = 'Are you sure you want to proceed?',
            confirmText = 'Confirm',
            cancelText = 'Cancel',
            onConfirm = () => { },
            onCancel = () => { },
            type = 'warning' // warning, danger, info
        } = options;

        return new Promise((resolve) => {
            const dialogHTML = `
                <div class="confirm-dialog-overlay" id="confirm-dialog">
                    <div class="confirm-dialog confirm-dialog-${type}">
                        <div class="confirm-dialog-header">
                            <h3>${title}</h3>
                        </div>
                        <div class="confirm-dialog-body">
                            <p>${message}</p>
                        </div>
                        <div class="confirm-dialog-footer">
                            <button class="btn btn-outline" id="confirm-cancel">${cancelText}</button>
                            <button class="btn btn-${type === 'danger' ? 'error' : 'primary'}" id="confirm-ok">${confirmText}</button>
                        </div>
                    </div>
                </div>
            `;

            document.body.insertAdjacentHTML('beforeend', dialogHTML);

            const dialog = document.getElementById('confirm-dialog');
            const okBtn = document.getElementById('confirm-ok');
            const cancelBtn = document.getElementById('confirm-cancel');

            okBtn.addEventListener('click', () => {
                onConfirm();
                dialog.remove();
                resolve(true);
            });

            cancelBtn.addEventListener('click', () => {
                onCancel();
                dialog.remove();
                resolve(false);
            });

            // Close on overlay click
            dialog.addEventListener('click', (e) => {
                if (e.target === dialog) {
                    onCancel();
                    dialog.remove();
                    resolve(false);
                }
            });
        });
    }
};

/**
 * Empty State Handler
 * Show empty states when no data is available
 */
const EmptyState = {
    show: function (container, options = {}) {
        const {
            icon = '📭',
            title = 'No Data Available',
            message = 'There is no data to display at the moment.',
            actionText = '',
            actionCallback = null
        } = options;

        const emptyHTML = `
            <div class="empty-state">
                <div class="empty-state-icon">${icon}</div>
                <h3 class="empty-state-title">${title}</h3>
                <p class="empty-state-message">${message}</p>
                ${actionText && actionCallback ?
                `<button class="btn btn-primary" onclick="${actionCallback}">${actionText}</button>` :
                ''
            }
            </div>
        `;

        if (typeof container === 'string') {
            const element = document.getElementById(container);
            if (element) element.innerHTML = emptyHTML;
        } else {
            container.innerHTML = emptyHTML;
        }
    }
};

/**
 * Debounce Utility
 * Debounce function calls (already in utils.js, but adding here for completeness)
 */
function debounce(func, wait = 300) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

/**
 * Throttle Utility
 * Throttle function calls
 */
function throttle(func, limit = 300) {
    let inThrottle;
    return function (...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

/**
 * Network Status Monitor
 * Monitor online/offline status
 */
const NetworkMonitor = {
    init: function () {
        window.addEventListener('online', () => {
            showToast('Connection restored', 'success');
        });

        window.addEventListener('offline', () => {
            showToast('No internet connection', 'error', 0);
        });
    },

    isOnline: function () {
        return navigator.onLine;
    }
};

/**
 * Auto-save Manager
 * Auto-save form data to localStorage
 */
const AutoSave = {
    save: function (formId, key) {
        const form = document.getElementById(formId);
        if (!form) return;

        const formData = {};
        const inputs = form.querySelectorAll('input, textarea, select');

        inputs.forEach(input => {
            if (input.name) {
                formData[input.name] = input.value;
            }
        });

        localStorage.setItem(`autosave_${key}`, JSON.stringify(formData));
    },

    restore: function (formId, key) {
        const form = document.getElementById(formId);
        if (!form) return false;

        const savedData = localStorage.getItem(`autosave_${key}`);
        if (!savedData) return false;

        try {
            const formData = JSON.parse(savedData);
            Object.keys(formData).forEach(name => {
                const input = form.querySelector(`[name="${name}"]`);
                if (input) {
                    input.value = formData[name];
                }
            });
            return true;
        } catch (e) {
            console.error('Error restoring autosave:', e);
            return false;
        }
    },

    clear: function (key) {
        localStorage.removeItem(`autosave_${key}`);
    },

    // Enable auto-save for a form
    enable: function (formId, key, interval = 30000) {
        const form = document.getElementById(formId);
        if (!form) return;

        // Save on input change (debounced)
        const debouncedSave = debounce(() => this.save(formId, key), 1000);
        form.addEventListener('input', debouncedSave);

        // Periodic save
        const saveInterval = setInterval(() => this.save(formId, key), interval);

        // Clear on submit
        form.addEventListener('submit', () => {
            clearInterval(saveInterval);
            this.clear(key);
        });

        // Restore on load
        if (this.restore(formId, key)) {
            showToast('Draft restored', 'info', 3000);
        }
    }
};

/**
 * Initialize all UI/UX utilities
 */
function initUIPolish() {
    // Initialize network monitor
    NetworkMonitor.init();

    // Add global error handler
    window.addEventListener('error', (event) => {
        console.error('Global error:', event.error);
        // Don't show error dialog for every error, just log it
    });

    // Add unhandled promise rejection handler
    window.addEventListener('unhandledrejection', (event) => {
        console.error('Unhandled promise rejection:', event.reason);
    });
}

// Auto-initialize on DOM ready
if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initUIPolish);
} else {
    initUIPolish();
}
