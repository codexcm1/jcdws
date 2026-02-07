// ===================================
// JCDWS - Role-Based Access Control (RBAC)
// ===================================

// User Roles
const ROLES = {
    JUDGE: 'JUDGE',
    LAWYER: 'LAWYER',
    ADVOCATE: 'ADVOCATE', // Alias for LAWYER
    COURT_STAFF: 'COURT_STAFF',
    ADMIN: 'ADMIN',
    CLIENT: 'CLIENT',
    CITIZEN: 'CITIZEN'
};

// Permissions
const PERMISSIONS = {
    // Case permissions
    CASE_VIEW: 'case:view',
    CASE_CREATE: 'case:create',
    CASE_EDIT: 'case:edit',
    CASE_DELETE: 'case:delete',
    CASE_VIEW_ALL: 'case:view_all',
    CASE_CHANGE_STATUS: 'case:change_status',

    // Document permissions
    DOCUMENT_VIEW: 'document:view',
    DOCUMENT_UPLOAD: 'document:upload',
    DOCUMENT_VERIFY: 'document:verify',
    DOCUMENT_DELETE: 'document:delete',
    DOCUMENT_DOWNLOAD: 'document:download',

    // Hearing permissions
    HEARING_VIEW: 'hearing:view',
    HEARING_SCHEDULE: 'hearing:schedule',
    HEARING_RESCHEDULE: 'hearing:reschedule',
    HEARING_CANCEL: 'hearing:cancel',

    // Message permissions
    MESSAGE_SEND: 'message:send',
    MESSAGE_VIEW: 'message:view',
    MESSAGE_DELETE: 'message:delete',

    // User management permissions
    USER_VIEW: 'user:view',
    USER_CREATE: 'user:create',
    USER_EDIT: 'user:edit',
    USER_DELETE: 'user:delete',

    // System permissions
    AUDIT_LOG_VIEW: 'audit:view',
    AUDIT_LOG_EXPORT: 'audit:export',
    SYSTEM_SETTINGS: 'system:settings',
    ANALYTICS_VIEW: 'analytics:view'
};

// Role-Permission Mapping
const ROLE_PERMISSIONS = {
    [ROLES.JUDGE]: [
        PERMISSIONS.CASE_VIEW_ALL,
        PERMISSIONS.CASE_VIEW,
        PERMISSIONS.CASE_CHANGE_STATUS,
        PERMISSIONS.DOCUMENT_VIEW,
        PERMISSIONS.DOCUMENT_DOWNLOAD,
        PERMISSIONS.HEARING_VIEW,
        PERMISSIONS.HEARING_SCHEDULE,
        PERMISSIONS.HEARING_RESCHEDULE,
        PERMISSIONS.MESSAGE_VIEW,
        PERMISSIONS.ANALYTICS_VIEW
    ],

    [ROLES.LAWYER]: [
        PERMISSIONS.CASE_VIEW,
        PERMISSIONS.CASE_CREATE,
        PERMISSIONS.CASE_EDIT,
        PERMISSIONS.DOCUMENT_VIEW,
        PERMISSIONS.DOCUMENT_UPLOAD,
        PERMISSIONS.DOCUMENT_DOWNLOAD,
        PERMISSIONS.HEARING_VIEW,
        PERMISSIONS.MESSAGE_SEND,
        PERMISSIONS.MESSAGE_VIEW,
        PERMISSIONS.MESSAGE_DELETE,
        PERMISSIONS.ANALYTICS_VIEW
    ],

    [ROLES.ADVOCATE]: [ // Same as LAWYER
        PERMISSIONS.CASE_VIEW,
        PERMISSIONS.CASE_CREATE,
        PERMISSIONS.CASE_EDIT,
        PERMISSIONS.DOCUMENT_VIEW,
        PERMISSIONS.DOCUMENT_UPLOAD,
        PERMISSIONS.DOCUMENT_DOWNLOAD,
        PERMISSIONS.HEARING_VIEW,
        PERMISSIONS.MESSAGE_SEND,
        PERMISSIONS.MESSAGE_VIEW,
        PERMISSIONS.MESSAGE_DELETE,
        PERMISSIONS.ANALYTICS_VIEW
    ],

    [ROLES.COURT_STAFF]: [
        PERMISSIONS.CASE_VIEW_ALL,
        PERMISSIONS.CASE_VIEW,
        PERMISSIONS.CASE_CHANGE_STATUS,
        PERMISSIONS.DOCUMENT_VIEW,
        PERMISSIONS.DOCUMENT_VERIFY,
        PERMISSIONS.DOCUMENT_DOWNLOAD,
        PERMISSIONS.HEARING_VIEW,
        PERMISSIONS.HEARING_SCHEDULE,
        PERMISSIONS.HEARING_RESCHEDULE,
        PERMISSIONS.HEARING_CANCEL,
        PERMISSIONS.MESSAGE_VIEW
    ],

    [ROLES.ADMIN]: [
        // Admin has all permissions
        ...Object.values(PERMISSIONS)
    ],

    [ROLES.CLIENT]: [
        PERMISSIONS.CASE_VIEW,
        PERMISSIONS.DOCUMENT_VIEW,
        PERMISSIONS.DOCUMENT_DOWNLOAD,
        PERMISSIONS.HEARING_VIEW,
        PERMISSIONS.MESSAGE_SEND,
        PERMISSIONS.MESSAGE_VIEW
    ],

    [ROLES.CITIZEN]: [
        // Read-only access to public information
        PERMISSIONS.CASE_VIEW,
        PERMISSIONS.HEARING_VIEW
    ]
};

// ============ RBAC Functions ============

/**
 * Check if user has a specific permission
 */
function hasPermission(user, permission) {
    if (!user || !user.role) return false;

    const rolePermissions = ROLE_PERMISSIONS[user.role] || [];
    return rolePermissions.includes(permission);
}

/**
 * Check if user has any of the specified permissions
 */
function hasAnyPermission(user, permissions) {
    return permissions.some(permission => hasPermission(user, permission));
}

/**
 * Check if user has all of the specified permissions
 */
function hasAllPermissions(user, permissions) {
    return permissions.every(permission => hasPermission(user, permission));
}

/**
 * Check if user has a specific role
 */
function hasRole(user, role) {
    if (!user || !user.role) return false;
    return user.role === role;
}

/**
 * Check if user has any of the specified roles
 */
function hasAnyRole(user, roles) {
    return roles.some(role => hasRole(user, role));
}

/**
 * Get all permissions for a role
 */
function getRolePermissions(role) {
    return ROLE_PERMISSIONS[role] || [];
}

/**
 * Check if user can view a case
 */
function canViewCase(user, caseData) {
    // Admin and Judge can view all cases
    if (hasPermission(user, PERMISSIONS.CASE_VIEW_ALL)) {
        return true;
    }

    // Lawyers can view their own cases
    if (hasRole(user, ROLES.LAWYER) || hasRole(user, ROLES.ADVOCATE)) {
        return caseData.lawyerId === user.id;
    }

    // Clients can view their own cases
    if (hasRole(user, ROLES.CLIENT)) {
        return caseData.clientId === user.id;
    }

    // Citizens can view public cases only
    if (hasRole(user, ROLES.CITIZEN)) {
        return caseData.isPublic === true;
    }

    return false;
}

/**
 * Check if user can edit a case
 */
function canEditCase(user, caseData) {
    if (!hasPermission(user, PERMISSIONS.CASE_EDIT)) {
        return false;
    }

    // Lawyers can edit their own cases
    if (hasRole(user, ROLES.LAWYER) || hasRole(user, ROLES.ADVOCATE)) {
        return caseData.lawyerId === user.id;
    }

    return false;
}

/**
 * Check if user can change case status
 */
function canChangeStatus(user, caseData) {
    return hasPermission(user, PERMISSIONS.CASE_CHANGE_STATUS);
}

/**
 * Check if user can upload documents
 */
function canUploadDocument(user, caseData) {
    if (!hasPermission(user, PERMISSIONS.DOCUMENT_UPLOAD)) {
        return false;
    }

    // Lawyers can upload to their own cases
    return caseData.lawyerId === user.id;
}

/**
 * Check if user can verify documents
 */
function canVerifyDocument(user) {
    return hasPermission(user, PERMISSIONS.DOCUMENT_VERIFY);
}

/**
 * Check if user can schedule hearings
 */
function canScheduleHearing(user) {
    return hasPermission(user, PERMISSIONS.HEARING_SCHEDULE);
}

/**
 * Check if user can send messages
 */
function canSendMessage(user, recipientId) {
    if (!hasPermission(user, PERMISSIONS.MESSAGE_SEND)) {
        return false;
    }

    // Additional logic: Lawyers can message their clients, etc.
    return true;
}

/**
 * Check if user can view audit logs
 */
function canViewAuditLogs(user) {
    return hasPermission(user, PERMISSIONS.AUDIT_LOG_VIEW);
}

/**
 * Check if user can view analytics
 */
function canViewAnalytics(user) {
    return hasPermission(user, PERMISSIONS.ANALYTICS_VIEW);
}

// ============ UI Helper Functions ============

/**
 * Show/hide element based on permission
 */
function toggleElementByPermission(elementId, user, permission) {
    const element = document.getElementById(elementId);
    if (element) {
        element.style.display = hasPermission(user, permission) ? '' : 'none';
    }
}

/**
 * Enable/disable element based on permission
 */
function toggleElementEnabled(elementId, user, permission) {
    const element = document.getElementById(elementId);
    if (element) {
        element.disabled = !hasPermission(user, permission);
    }
}

/**
 * Add role-specific class to body
 */
function addRoleClass(user) {
    if (user && user.role) {
        document.body.classList.add(`role-${user.role.toLowerCase()}`);
    }
}

/**
 * Filter navigation items by role
 */
function filterNavigationByRole(user, navItems) {
    return navItems.filter(item => {
        if (!item.requiredPermission) return true;
        return hasPermission(user, item.requiredPermission);
    });
}

/**
 * Get role display name
 */
function getRoleDisplayName(role) {
    const displayNames = {
        [ROLES.JUDGE]: 'Judge',
        [ROLES.LAWYER]: 'Lawyer',
        [ROLES.ADVOCATE]: 'Advocate',
        [ROLES.COURT_STAFF]: 'Court Staff',
        [ROLES.ADMIN]: 'Administrator',
        [ROLES.CLIENT]: 'Client',
        [ROLES.CITIZEN]: 'Citizen'
    };
    return displayNames[role] || role;
}

/**
 * Get role badge color
 */
function getRoleBadgeClass(role) {
    const badgeClasses = {
        [ROLES.JUDGE]: 'badge-error',
        [ROLES.LAWYER]: 'badge-primary',
        [ROLES.ADVOCATE]: 'badge-primary',
        [ROLES.COURT_STAFF]: 'badge-info',
        [ROLES.ADMIN]: 'badge-warning',
        [ROLES.CLIENT]: 'badge-success',
        [ROLES.CITIZEN]: 'badge-secondary'
    };
    return badgeClasses[role] || 'badge-primary';
}

// ============ Initialize RBAC ============

/**
 * Initialize RBAC for current page
 */
function initializeRBAC() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser') || 'null');

    if (!currentUser) {
        console.warn('No current user found');
        return;
    }

    // Add role class to body
    addRoleClass(currentUser);

    // Hide elements based on permissions
    document.querySelectorAll('[data-permission]').forEach(element => {
        const permission = element.getAttribute('data-permission');
        if (!hasPermission(currentUser, permission)) {
            element.style.display = 'none';
        }
    });

    // Disable elements based on permissions
    document.querySelectorAll('[data-permission-required]').forEach(element => {
        const permission = element.getAttribute('data-permission-required');
        if (!hasPermission(currentUser, permission)) {
            element.disabled = true;
            element.classList.add('disabled');
        }
    });

    // Hide elements based on roles
    document.querySelectorAll('[data-role]').forEach(element => {
        const roles = element.getAttribute('data-role').split(',');
        if (!hasAnyRole(currentUser, roles)) {
            element.style.display = 'none';
        }
    });
}

// Auto-initialize on page load
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', initializeRBAC);
}
