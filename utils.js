// ===================================
// JCDWS - Utility Functions
// ===================================

// ============ Form Validation ============

/**
 * Validate email format
 */
function validateEmail(email) {
    const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return re.test(String(email).toLowerCase());
}

/**
 * Validate phone number (Indian format)
 */
function validatePhone(phone) {
    const re = /^[6-9]\d{9}$/;
    return re.test(String(phone).replace(/\s/g, ''));
}

/**
 * Validate case number format
 */
function validateCaseNumber(caseNumber) {
    // Format: CAS/YYYY/NNN
    const re = /^[A-Z]{3}\/\d{4}\/\d{3,}$/;
    return re.test(caseNumber);
}

/**
 * Validate required field
 */
function validateRequired(value) {
    return value !== null && value !== undefined && value.toString().trim() !== '';
}

/**
 * Validate form with rules
 */
function validateForm(formData, rules) {
    const errors = {};
    
    for (const field in rules) {
        const value = formData[field];
        const fieldRules = rules[field];
        
        if (fieldRules.required && !validateRequired(value)) {
            errors[field] = `${fieldRules.label || field} is required`;
            continue;
        }
        
        if (fieldRules.email && value && !validateEmail(value)) {
            errors[field] = 'Invalid email format';
        }
        
        if (fieldRules.phone && value && !validatePhone(value)) {
            errors[field] = 'Invalid phone number';
        }
        
        if (fieldRules.minLength && value && value.length < fieldRules.minLength) {
            errors[field] = `Minimum ${fieldRules.minLength} characters required`;
        }
        
        if (fieldRules.maxLength && value && value.length > fieldRules.maxLength) {
            errors[field] = `Maximum ${fieldRules.maxLength} characters allowed`;
        }
        
        if (fieldRules.custom && value) {
            const customError = fieldRules.custom(value);
            if (customError) errors[field] = customError;
        }
    }
    
    return {
        isValid: Object.keys(errors).length === 0,
        errors
    };
}

// ============ Date/Time Utilities ============

/**
 * Format date to Indian locale
 */
function formatDateIndian(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric'
    });
}

/**
 * Format date and time
 */
function formatDateTime(dateString) {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleString('en-IN', {
        year: 'numeric',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit'
    });
}

/**
 * Get relative time (e.g., "2 hours ago")
 */
function getRelativeTime(timestamp) {
    const date = new Date(timestamp);
    const now = new Date();
    const seconds = Math.floor((now - date) / 1000);
    
    if (seconds < 60) return 'Just now';
    if (seconds < 3600) return `${Math.floor(seconds / 60)} minutes ago`;
    if (seconds < 86400) return `${Math.floor(seconds / 3600)} hours ago`;
    if (seconds < 604800) return `${Math.floor(seconds / 86400)} days ago`;
    if (seconds < 2592000) return `${Math.floor(seconds / 604800)} weeks ago`;
    
    return formatDateIndian(timestamp);
}

/**
 * Check if date is in the past
 */
function isPastDate(dateString) {
    return new Date(dateString) < new Date();
}

/**
 * Check if date is today
 */
function isToday(dateString) {
    const date = new Date(dateString);
    const today = new Date();
    return date.toDateString() === today.toDateString();
}

/**
 * Get date range (for filters)
 */
function getDateRange(range) {
    const today = new Date();
    const start = new Date();
    
    switch(range) {
        case 'today':
            start.setHours(0, 0, 0, 0);
            break;
        case 'week':
            start.setDate(today.getDate() - 7);
            break;
        case 'month':
            start.setMonth(today.getMonth() - 1);
            break;
        case 'year':
            start.setFullYear(today.getFullYear() - 1);
            break;
        default:
            return null;
    }
    
    return { start, end: today };
}

// ============ File Utilities ============

/**
 * Format file size
 */
function formatFileSize(bytes) {
    if (bytes === 0) return '0 Bytes';
    
    const k = 1024;
    const sizes = ['Bytes', 'KB', 'MB', 'GB'];
    const i = Math.floor(Math.log(bytes) / Math.log(k));
    
    return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
}

/**
 * Get file extension
 */
function getFileExtension(filename) {
    return filename.slice((filename.lastIndexOf(".") - 1 >>> 0) + 2);
}

/**
 * Validate file type
 */
function validateFileType(filename, allowedTypes) {
    const ext = getFileExtension(filename).toLowerCase();
    return allowedTypes.includes(ext);
}

/**
 * Validate file size
 */
function validateFileSize(fileSize, maxSizeMB) {
    const maxBytes = maxSizeMB * 1024 * 1024;
    return fileSize <= maxBytes;
}

// ============ Local Storage Utilities ============

/**
 * Save to localStorage
 */
function saveToStorage(key, value) {
    try {
        localStorage.setItem(key, JSON.stringify(value));
        return true;
    } catch (e) {
        console.error('Error saving to localStorage:', e);
        return false;
    }
}

/**
 * Get from localStorage
 */
function getFromStorage(key, defaultValue = null) {
    try {
        const item = localStorage.getItem(key);
        return item ? JSON.parse(item) : defaultValue;
    } catch (e) {
        console.error('Error reading from localStorage:', e);
        return defaultValue;
    }
}

/**
 * Remove from localStorage
 */
function removeFromStorage(key) {
    try {
        localStorage.removeItem(key);
        return true;
    } catch (e) {
        console.error('Error removing from localStorage:', e);
        return false;
    }
}

/**
 * Clear all localStorage
 */
function clearStorage() {
    try {
        localStorage.clear();
        return true;
    } catch (e) {
        console.error('Error clearing localStorage:', e);
        return false;
    }
}

// ============ Search/Filter Utilities ============

/**
 * Search in array of objects
 */
function searchObjects(items, searchTerm, fields) {
    if (!searchTerm) return items;
    
    const term = searchTerm.toLowerCase();
    return items.filter(item => {
        return fields.some(field => {
            const value = getNestedProperty(item, field);
            return value && value.toString().toLowerCase().includes(term);
        });
    });
}

/**
 * Get nested property from object
 */
function getNestedProperty(obj, path) {
    return path.split('.').reduce((current, prop) => current?.[prop], obj);
}

/**
 * Filter by date range
 */
function filterByDateRange(items, dateField, startDate, endDate) {
    return items.filter(item => {
        const itemDate = new Date(getNestedProperty(item, dateField));
        return itemDate >= startDate && itemDate <= endDate;
    });
}

/**
 * Sort array of objects
 */
function sortObjects(items, field, order = 'asc') {
    return [...items].sort((a, b) => {
        const aVal = getNestedProperty(a, field);
        const bVal = getNestedProperty(b, field);
        
        if (aVal < bVal) return order === 'asc' ? -1 : 1;
        if (aVal > bVal) return order === 'asc' ? 1 : -1;
        return 0;
    });
}

// ============ Export Utilities ============

/**
 * Export data to CSV
 */
function exportToCSV(data, filename) {
    if (!data || data.length === 0) {
        showToast('No data to export', 'warning');
        return;
    }
    
    const headers = Object.keys(data[0]);
    const csvContent = [
        headers.join(','),
        ...data.map(row => headers.map(header => {
            const value = row[header];
            // Escape commas and quotes
            return typeof value === 'string' && (value.includes(',') || value.includes('"'))
                ? `"${value.replace(/"/g, '""')}"`
                : value;
        }).join(','))
    ].join('\n');
    
    downloadFile(csvContent, filename, 'text/csv');
}

/**
 * Export data to JSON
 */
function exportToJSON(data, filename) {
    const jsonContent = JSON.stringify(data, null, 2);
    downloadFile(jsonContent, filename, 'application/json');
}

/**
 * Download file
 */
function downloadFile(content, filename, mimeType) {
    const blob = new Blob([content], { type: mimeType });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
}

// ============ String Utilities ============

/**
 * Truncate string
 */
function truncate(str, maxLength) {
    if (!str || str.length <= maxLength) return str;
    return str.substring(0, maxLength) + '...';
}

/**
 * Capitalize first letter
 */
function capitalize(str) {
    if (!str) return '';
    return str.charAt(0).toUpperCase() + str.slice(1).toLowerCase();
}

/**
 * Convert to title case
 */
function toTitleCase(str) {
    if (!str) return '';
    return str.split(' ').map(capitalize).join(' ');
}

/**
 * Generate random ID
 */
function generateId(prefix = 'id') {
    return `${prefix}_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`;
}

// ============ Debounce/Throttle ============

/**
 * Debounce function
 */
function debounce(func, wait) {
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
 * Throttle function
 */
function throttle(func, limit) {
    let inThrottle;
    return function(...args) {
        if (!inThrottle) {
            func.apply(this, args);
            inThrottle = true;
            setTimeout(() => inThrottle = false, limit);
        }
    };
}

// ============ URL Utilities ============

/**
 * Get URL parameter
 */
function getUrlParameter(name) {
    const params = new URLSearchParams(window.location.search);
    return params.get(name);
}

/**
 * Set URL parameter
 */
function setUrlParameter(name, value) {
    const url = new URL(window.location);
    url.searchParams.set(name, value);
    window.history.pushState({}, '', url);
}

/**
 * Build query string
 */
function buildQueryString(params) {
    return Object.keys(params)
        .filter(key => params[key] !== null && params[key] !== undefined)
        .map(key => `${encodeURIComponent(key)}=${encodeURIComponent(params[key])}`)
        .join('&');
}

// ============ Array Utilities ============

/**
 * Paginate array
 */
function paginate(items, page, perPage) {
    const start = (page - 1) * perPage;
    const end = start + perPage;
    return {
        items: items.slice(start, end),
        totalPages: Math.ceil(items.length / perPage),
        currentPage: page,
        totalItems: items.length
    };
}

/**
 * Group by property
 */
function groupBy(items, property) {
    return items.reduce((groups, item) => {
        const key = getNestedProperty(item, property);
        if (!groups[key]) groups[key] = [];
        groups[key].push(item);
        return groups;
    }, {});
}

/**
 * Remove duplicates
 */
function unique(items, property = null) {
    if (!property) return [...new Set(items)];
    
    const seen = new Set();
    return items.filter(item => {
        const key = getNestedProperty(item, property);
        if (seen.has(key)) return false;
        seen.add(key);
        return true;
    });
}
