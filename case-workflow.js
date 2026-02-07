// ===================================
// JCDWS - Case Status Workflow System
// ===================================

// Case Status Definitions
const CASE_STATUS = {
    FILED: 'FILED',
    UNDER_REVIEW: 'UNDER_REVIEW',
    HEARING_SCHEDULED: 'HEARING_SCHEDULED',
    IN_PROGRESS: 'IN_PROGRESS',
    JUDGMENT_RESERVED: 'JUDGMENT_RESERVED',
    CLOSED: 'CLOSED',
    DISMISSED: 'DISMISSED',
    REJECTED: 'REJECTED'
};

// Status Display Configuration
const STATUS_CONFIG = {
    [CASE_STATUS.FILED]: {
        label: 'Filed',
        description: 'Case has been submitted and filed',
        badgeClass: 'badge-info',
        icon: '📄',
        color: '#0071e3'
    },
    [CASE_STATUS.UNDER_REVIEW]: {
        label: 'Under Review',
        description: 'Court staff reviewing documents',
        badgeClass: 'badge-warning',
        icon: '🔍',
        color: '#f5a623'
    },
    [CASE_STATUS.HEARING_SCHEDULED]: {
        label: 'Hearing Scheduled',
        description: 'First hearing date has been set',
        badgeClass: 'badge-primary',
        icon: '📅',
        color: '#0071e3'
    },
    [CASE_STATUS.IN_PROGRESS]: {
        label: 'In Progress',
        description: 'Active case with ongoing hearings',
        badgeClass: 'badge-success',
        icon: '⚖️',
        color: '#34c759'
    },
    [CASE_STATUS.JUDGMENT_RESERVED]: {
        label: 'Judgment Reserved',
        description: 'Awaiting final judgment',
        badgeClass: 'badge-warning',
        icon: '⏳',
        color: '#ff9500'
    },
    [CASE_STATUS.CLOSED]: {
        label: 'Closed',
        description: 'Case concluded with judgment',
        badgeClass: 'badge-success',
        icon: '✅',
        color: '#34c759'
    },
    [CASE_STATUS.DISMISSED]: {
        label: 'Dismissed',
        description: 'Case dismissed without judgment',
        badgeClass: 'badge-secondary',
        icon: '❌',
        color: '#8e8e93'
    },
    [CASE_STATUS.REJECTED]: {
        label: 'Rejected',
        description: 'Case rejected due to invalid documents',
        badgeClass: 'badge-error',
        icon: '🚫',
        color: '#ff3b30'
    }
};

// Status Transition Rules
const STATUS_TRANSITIONS = {
    [CASE_STATUS.FILED]: [
        CASE_STATUS.UNDER_REVIEW,
        CASE_STATUS.REJECTED
    ],
    [CASE_STATUS.UNDER_REVIEW]: [
        CASE_STATUS.HEARING_SCHEDULED,
        CASE_STATUS.REJECTED
    ],
    [CASE_STATUS.HEARING_SCHEDULED]: [
        CASE_STATUS.IN_PROGRESS,
        CASE_STATUS.DISMISSED
    ],
    [CASE_STATUS.IN_PROGRESS]: [
        CASE_STATUS.JUDGMENT_RESERVED,
        CASE_STATUS.DISMISSED
    ],
    [CASE_STATUS.JUDGMENT_RESERVED]: [
        CASE_STATUS.CLOSED
    ],
    [CASE_STATUS.CLOSED]: [],
    [CASE_STATUS.DISMISSED]: [],
    [CASE_STATUS.REJECTED]: []
};

// ============ Workflow Functions ============

/**
 * Check if status transition is valid
 */
function isValidTransition(currentStatus, newStatus) {
    const allowedTransitions = STATUS_TRANSITIONS[currentStatus] || [];
    return allowedTransitions.includes(newStatus);
}

/**
 * Get allowed next statuses
 */
function getAllowedNextStatuses(currentStatus) {
    return STATUS_TRANSITIONS[currentStatus] || [];
}

/**
 * Get status configuration
 */
function getStatusConfig(status) {
    return STATUS_CONFIG[status] || {
        label: status,
        description: '',
        badgeClass: 'badge-primary',
        icon: '📋',
        color: '#0071e3'
    };
}

/**
 * Change case status with validation
 */
function changeCaseStatus(caseData, newStatus, user, reason = '') {
    // Validate transition
    if (!isValidTransition(caseData.status, newStatus)) {
        return {
            success: false,
            error: `Cannot transition from ${caseData.status} to ${newStatus}`
        };
    }

    // Check user permission
    if (!canChangeStatus(user, caseData)) {
        return {
            success: false,
            error: 'You do not have permission to change case status'
        };
    }

    // Create status change record
    const statusChange = {
        id: generateId('status_change'),
        caseId: caseData.id,
        previousStatus: caseData.status,
        newStatus: newStatus,
        changedBy: {
            id: user.id,
            name: user.name,
            role: user.role
        },
        reason: reason,
        timestamp: new Date().toISOString()
    };

    // Update case status
    caseData.status = newStatus;
    caseData.lastUpdated = statusChange.timestamp;

    // Add to case history
    if (!caseData.statusHistory) {
        caseData.statusHistory = [];
    }
    caseData.statusHistory.push(statusChange);

    // Log audit event
    logAuditEvent({
        action: 'CASE_STATUS_CHANGE',
        userId: user.id,
        userName: user.name,
        userRole: user.role,
        caseId: caseData.id,
        details: `Changed status from ${statusChange.previousStatus} to ${newStatus}`,
        severity: 'INFO'
    });

    // Send notifications
    sendStatusChangeNotification(caseData, statusChange);

    return {
        success: true,
        statusChange: statusChange
    };
}

/**
 * Send notification on status change
 */
function sendStatusChangeNotification(caseData, statusChange) {
    const config = getStatusConfig(statusChange.newStatus);

    // Notify lawyer
    if (caseData.lawyerId) {
        createNotification({
            userId: caseData.lawyerId,
            type: 'CASE_UPDATE',
            priority: 'MEDIUM',
            title: `Case Status Updated: ${caseData.caseNumber}`,
            message: `Status changed to "${config.label}"`,
            actionUrl: `/case-detail.html?id=${caseData.id}`,
            caseId: caseData.id
        });
    }

    // Notify client
    if (caseData.clientId) {
        createNotification({
            userId: caseData.clientId,
            type: 'CASE_UPDATE',
            priority: 'MEDIUM',
            title: `Case Status Updated: ${caseData.caseNumber}`,
            message: `Status changed to "${config.label}"`,
            actionUrl: `/case-detail.html?id=${caseData.id}`,
            caseId: caseData.id
        });
    }
}

/**
 * Create notification (placeholder - will be implemented in mock-data.js)
 */
function createNotification(notification) {
    // This will be implemented when we enhance mock-data.js
    console.log('Notification created:', notification);
}

// ============ UI Components ============

/**
 * Create enhanced status badge
 */
function createStatusBadgeEnhanced(status) {
    const config = getStatusConfig(status);
    return `
        <span class="badge ${config.badgeClass}" title="${config.description}">
            <span class="badge-icon">${config.icon}</span>
            <span class="badge-text">${config.label}</span>
        </span>
    `;
}

/**
 * Create status timeline
 */
function createStatusTimeline(statusHistory) {
    if (!statusHistory || statusHistory.length === 0) {
        return '<p class="text-secondary">No status history available</p>';
    }

    return `
        <div class="timeline">
            ${statusHistory.map((change, index) => {
        const config = getStatusConfig(change.newStatus);
        const isLatest = index === statusHistory.length - 1;

        return `
                    <div class="timeline-item ${isLatest ? 'timeline-item-active' : ''}">
                        <div class="timeline-marker" style="background-color: ${config.color}">
                            ${config.icon}
                        </div>
                        <div class="timeline-content">
                            <div class="timeline-header">
                                <h4 class="timeline-title">${config.label}</h4>
                                <span class="timeline-date">${formatDateTime(change.timestamp)}</span>
                            </div>
                            <p class="timeline-description">${config.description}</p>
                            ${change.reason ? `<p class="timeline-reason"><strong>Reason:</strong> ${change.reason}</p>` : ''}
                            <p class="timeline-user text-secondary">
                                Changed by ${change.changedBy.name} (${getRoleDisplayName(change.changedBy.role)})
                            </p>
                        </div>
                    </div>
                `;
    }).join('')}
        </div>
    `;
}

/**
 * Create status change form
 */
function createStatusChangeForm(caseData, user) {
    const allowedStatuses = getAllowedNextStatuses(caseData.status);

    if (allowedStatuses.length === 0) {
        return `<p class="text-secondary">No status changes available for this case.</p>`;
    }

    if (!canChangeStatus(user, caseData)) {
        return `<p class="text-secondary">You do not have permission to change case status.</p>`;
    }

    return `
        <div class="status-change-form">
            <h4>Change Case Status</h4>
            <div class="form-group">
                <label for="newStatus">New Status</label>
                <select id="newStatus" class="form-control">
                    <option value="">Select new status...</option>
                    ${allowedStatuses.map(status => {
        const config = getStatusConfig(status);
        return `<option value="${status}">${config.icon} ${config.label}</option>`;
    }).join('')}
                </select>
            </div>
            <div class="form-group">
                <label for="statusReason">Reason (Optional)</label>
                <textarea id="statusReason" class="form-control" rows="3" 
                    placeholder="Enter reason for status change..."></textarea>
            </div>
            <button class="btn btn-primary" onclick="handleStatusChange('${caseData.id}')">
                Update Status
            </button>
        </div>
    `;
}

/**
 * Handle status change from UI
 */
function handleStatusChange(caseId) {
    const newStatus = document.getElementById('newStatus').value;
    const reason = document.getElementById('statusReason').value;

    if (!newStatus) {
        showToast('Please select a new status', 'warning');
        return;
    }

    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    const caseData = mockCases.find(c => c.id === caseId);

    if (!caseData) {
        showToast('Case not found', 'error');
        return;
    }

    const result = changeCaseStatus(caseData, newStatus, currentUser, reason);

    if (result.success) {
        showToast('Case status updated successfully', 'success');
        // Reload page or update UI
        setTimeout(() => window.location.reload(), 1000);
    } else {
        showToast(result.error, 'error');
    }
}

/**
 * Create workflow diagram
 */
function createWorkflowDiagram() {
    return `
        <div class="workflow-diagram">
            <h4>Case Status Workflow</h4>
            <div class="workflow-steps">
                <div class="workflow-step">
                    <div class="workflow-node" style="background-color: ${STATUS_CONFIG[CASE_STATUS.FILED].color}">
                        ${STATUS_CONFIG[CASE_STATUS.FILED].icon}
                    </div>
                    <span class="workflow-label">${STATUS_CONFIG[CASE_STATUS.FILED].label}</span>
                </div>
                <div class="workflow-arrow">→</div>
                <div class="workflow-step">
                    <div class="workflow-node" style="background-color: ${STATUS_CONFIG[CASE_STATUS.UNDER_REVIEW].color}">
                        ${STATUS_CONFIG[CASE_STATUS.UNDER_REVIEW].icon}
                    </div>
                    <span class="workflow-label">${STATUS_CONFIG[CASE_STATUS.UNDER_REVIEW].label}</span>
                </div>
                <div class="workflow-arrow">→</div>
                <div class="workflow-step">
                    <div class="workflow-node" style="background-color: ${STATUS_CONFIG[CASE_STATUS.HEARING_SCHEDULED].color}">
                        ${STATUS_CONFIG[CASE_STATUS.HEARING_SCHEDULED].icon}
                    </div>
                    <span class="workflow-label">${STATUS_CONFIG[CASE_STATUS.HEARING_SCHEDULED].label}</span>
                </div>
                <div class="workflow-arrow">→</div>
                <div class="workflow-step">
                    <div class="workflow-node" style="background-color: ${STATUS_CONFIG[CASE_STATUS.IN_PROGRESS].color}">
                        ${STATUS_CONFIG[CASE_STATUS.IN_PROGRESS].icon}
                    </div>
                    <span class="workflow-label">${STATUS_CONFIG[CASE_STATUS.IN_PROGRESS].label}</span>
                </div>
                <div class="workflow-arrow">→</div>
                <div class="workflow-step">
                    <div class="workflow-node" style="background-color: ${STATUS_CONFIG[CASE_STATUS.JUDGMENT_RESERVED].color}">
                        ${STATUS_CONFIG[CASE_STATUS.JUDGMENT_RESERVED].icon}
                    </div>
                    <span class="workflow-label">${STATUS_CONFIG[CASE_STATUS.JUDGMENT_RESERVED].label}</span>
                </div>
                <div class="workflow-arrow">→</div>
                <div class="workflow-step">
                    <div class="workflow-node" style="background-color: ${STATUS_CONFIG[CASE_STATUS.CLOSED].color}">
                        ${STATUS_CONFIG[CASE_STATUS.CLOSED].icon}
                    </div>
                    <span class="workflow-label">${STATUS_CONFIG[CASE_STATUS.CLOSED].label}</span>
                </div>
            </div>
            <div class="workflow-alternate">
                <p class="text-secondary text-sm">Alternative outcomes:</p>
                <div class="workflow-alternate-steps">
                    <span class="badge ${STATUS_CONFIG[CASE_STATUS.REJECTED].badgeClass}">
                        ${STATUS_CONFIG[CASE_STATUS.REJECTED].icon} ${STATUS_CONFIG[CASE_STATUS.REJECTED].label}
                    </span>
                    <span class="badge ${STATUS_CONFIG[CASE_STATUS.DISMISSED].badgeClass}">
                        ${STATUS_CONFIG[CASE_STATUS.DISMISSED].icon} ${STATUS_CONFIG[CASE_STATUS.DISMISSED].label}
                    </span>
                </div>
            </div>
        </div>
    `;
}

// ============ Statistics ============

/**
 * Get case statistics by status
 */
function getCaseStatsByStatus(cases) {
    const stats = {};

    Object.values(CASE_STATUS).forEach(status => {
        stats[status] = {
            count: 0,
            percentage: 0,
            config: getStatusConfig(status)
        };
    });

    cases.forEach(caseData => {
        if (stats[caseData.status]) {
            stats[caseData.status].count++;
        }
    });

    const total = cases.length;
    Object.keys(stats).forEach(status => {
        stats[status].percentage = total > 0
            ? Math.round((stats[status].count / total) * 100)
            : 0;
    });

    return stats;
}

/**
 * Get average time in each status
 */
function getAverageTimeInStatus(cases) {
    const timings = {};

    cases.forEach(caseData => {
        if (!caseData.statusHistory) return;

        for (let i = 0; i < caseData.statusHistory.length; i++) {
            const current = caseData.statusHistory[i];
            const next = caseData.statusHistory[i + 1];

            const startTime = new Date(current.timestamp);
            const endTime = next ? new Date(next.timestamp) : new Date();
            const daysInStatus = Math.floor((endTime - startTime) / (1000 * 60 * 60 * 24));

            if (!timings[current.newStatus]) {
                timings[current.newStatus] = [];
            }
            timings[current.newStatus].push(daysInStatus);
        }
    });

    const averages = {};
    Object.keys(timings).forEach(status => {
        const times = timings[status];
        averages[status] = Math.round(times.reduce((a, b) => a + b, 0) / times.length);
    });

    return averages;
}
