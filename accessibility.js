// ===================================
// JCDWS - Accessibility Utilities
// ===================================

// Keyboard Shortcuts Configuration
const KEYBOARD_SHORTCUTS = {
    'ctrl+k': {
        description: 'Quick search',
        handler: openQuickSearch,
        global: true
    },
    'ctrl+n': {
        description: 'New item (context-aware)',
        handler: createNewItem,
        global: true
    },
    'ctrl+s': {
        description: 'Save form',
        handler: saveCurrentForm,
        global: false
    },
    'escape': {
        description: 'Close modal/dialog',
        handler: closeActiveModal,
        global: true
    },
    '?': {
        description: 'Show keyboard shortcuts',
        handler: showShortcutsModal,
        global: true
    }
};

// ============ Keyboard Navigation ============

/**
 * Initialize keyboard shortcuts
 */
function initializeKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        const key = getKeyCombo(e);
        const shortcut = KEYBOARD_SHORTCUTS[key];

        if (shortcut && (shortcut.global || isFormContext())) {
            // Don't trigger if user is typing in an input
            if (shouldPreventShortcut(e)) return;

            e.preventDefault();
            shortcut.handler(e);
        }
    });
}

/**
 * Get key combination string
 */
function getKeyCombo(event) {
    const parts = [];

    if (event.ctrlKey) parts.push('ctrl');
    if (event.altKey) parts.push('alt');
    if (event.shiftKey) parts.push('shift');
    if (event.metaKey) parts.push('meta');

    const key = event.key.toLowerCase();
    if (key !== 'control' && key !== 'alt' && key !== 'shift' && key !== 'meta') {
        parts.push(key);
    }

    return parts.join('+');
}

/**
 * Check if shortcut should be prevented
 */
function shouldPreventShortcut(event) {
    const target = event.target;
    const tagName = target.tagName.toLowerCase();

    // Don't trigger shortcuts when typing in inputs
    if (tagName === 'input' || tagName === 'textarea' || target.isContentEditable) {
        // Exception: Escape key should always work
        return event.key !== 'Escape';
    }

    return false;
}

/**
 * Check if in form context
 */
function isFormContext() {
    return document.activeElement.closest('form') !== null;
}

// ============ Shortcut Handlers ============

/**
 * Open quick search
 */
function openQuickSearch() {
    const searchModal = document.getElementById('quickSearchModal');
    if (searchModal) {
        showModal('quickSearchModal');
        const searchInput = document.getElementById('quickSearchInput');
        if (searchInput) searchInput.focus();
    } else {
        // Redirect to advanced search page
        window.location.href = 'advanced-search.html';
    }
}

/**
 * Create new item (context-aware)
 */
function createNewItem() {
    const currentPage = window.location.pathname;

    if (currentPage.includes('case')) {
        window.location.href = 'case-detail.html?new=true';
    } else if (currentPage.includes('document')) {
        document.getElementById('uploadDocumentBtn')?.click();
    } else if (currentPage.includes('message')) {
        document.getElementById('composeMessageBtn')?.click();
    } else {
        showToast('No new item action available on this page', 'info');
    }
}

/**
 * Save current form
 */
function saveCurrentForm(event) {
    const form = document.activeElement.closest('form');
    if (form) {
        event.preventDefault();
        form.dispatchEvent(new Event('submit', { cancelable: true }));
    }
}

/**
 * Close active modal
 */
function closeActiveModal() {
    const activeModal = document.querySelector('.modal-backdrop.active');
    if (activeModal) {
        const modalId = activeModal.id;
        closeModal(modalId);
    }
}

/**
 * Show keyboard shortcuts modal
 */
function showShortcutsModal() {
    const modalId = 'keyboardShortcutsModal';
    let modal = document.getElementById(modalId);

    if (!modal) {
        // Create shortcuts modal
        const modalHTML = createShortcutsModal();
        document.body.insertAdjacentHTML('beforeend', modalHTML);
    }

    showModal(modalId);
}

/**
 * Create shortcuts modal HTML
 */
function createShortcutsModal() {
    const shortcutsList = Object.entries(KEYBOARD_SHORTCUTS)
        .map(([key, config]) => `
            <div class="shortcut-item">
                <kbd class="kbd">${formatKeyCombo(key)}</kbd>
                <span class="shortcut-description">${config.description}</span>
            </div>
        `).join('');

    return `
        <div id="keyboardShortcutsModal" class="modal-backdrop">
            <div class="modal">
                <div class="modal-header">
                    <h3 class="modal-title">Keyboard Shortcuts</h3>
                    <button class="modal-close" onclick="closeModal('keyboardShortcutsModal')" aria-label="Close">&times;</button>
                </div>
                <div class="modal-body">
                    <div class="shortcuts-list">
                        ${shortcutsList}
                    </div>
                </div>
                <div class="modal-footer">
                    <button class="btn btn-primary" onclick="closeModal('keyboardShortcutsModal')">Close</button>
                </div>
            </div>
        </div>
    `;
}

/**
 * Format key combination for display
 */
function formatKeyCombo(combo) {
    return combo.split('+')
        .map(key => {
            const keyMap = {
                'ctrl': 'Ctrl',
                'alt': 'Alt',
                'shift': 'Shift',
                'meta': 'Cmd',
                'escape': 'Esc'
            };
            return keyMap[key] || key.toUpperCase();
        })
        .join(' + ');
}

// ============ ARIA Utilities ============

/**
 * Announce to screen readers
 */
function announceToScreenReader(message, priority = 'polite') {
    const announcer = document.getElementById('ariaAnnouncer') || createAriaAnnouncer();
    announcer.setAttribute('aria-live', priority);
    announcer.textContent = message;

    // Clear after announcement
    setTimeout(() => {
        announcer.textContent = '';
    }, 1000);
}

/**
 * Create ARIA live region for announcements
 */
function createAriaAnnouncer() {
    const announcer = document.createElement('div');
    announcer.id = 'ariaAnnouncer';
    announcer.className = 'sr-only';
    announcer.setAttribute('role', 'status');
    announcer.setAttribute('aria-live', 'polite');
    announcer.setAttribute('aria-atomic', 'true');
    document.body.appendChild(announcer);
    return announcer;
}

/**
 * Add ARIA labels to elements
 */
function enhanceAriaLabels() {
    // Add labels to buttons without text
    document.querySelectorAll('button:not([aria-label])').forEach(button => {
        if (!button.textContent.trim() && button.title) {
            button.setAttribute('aria-label', button.title);
        }
    });

    // Add labels to links without text
    document.querySelectorAll('a:not([aria-label])').forEach(link => {
        if (!link.textContent.trim() && link.title) {
            link.setAttribute('aria-label', link.title);
        }
    });

    // Add role to navigation
    document.querySelectorAll('nav:not([role])').forEach(nav => {
        nav.setAttribute('role', 'navigation');
    });

    // Add role to main content
    const main = document.querySelector('main:not([role])');
    if (main) main.setAttribute('role', 'main');
}

// ============ Focus Management ============

/**
 * Trap focus within modal
 */
function trapFocus(element) {
    const focusableElements = element.querySelectorAll(
        'a[href], button:not([disabled]), textarea:not([disabled]), input:not([disabled]), select:not([disabled]), [tabindex]:not([tabindex="-1"])'
    );

    const firstFocusable = focusableElements[0];
    const lastFocusable = focusableElements[focusableElements.length - 1];

    element.addEventListener('keydown', (e) => {
        if (e.key !== 'Tab') return;

        if (e.shiftKey) {
            if (document.activeElement === firstFocusable) {
                e.preventDefault();
                lastFocusable.focus();
            }
        } else {
            if (document.activeElement === lastFocusable) {
                e.preventDefault();
                firstFocusable.focus();
            }
        }
    });

    // Focus first element
    firstFocusable?.focus();
}

/**
 * Create skip link
 */
function createSkipLink() {
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.className = 'skip-link';
    skipLink.textContent = 'Skip to main content';
    skipLink.setAttribute('tabindex', '0');

    skipLink.addEventListener('click', (e) => {
        e.preventDefault();
        const mainContent = document.getElementById('main-content') || document.querySelector('main');
        if (mainContent) {
            mainContent.setAttribute('tabindex', '-1');
            mainContent.focus();
        }
    });

    document.body.insertBefore(skipLink, document.body.firstChild);
}

// ============ Color Contrast ============

/**
 * Check color contrast ratio
 */
function checkContrast(foreground, background) {
    const fgLuminance = getRelativeLuminance(foreground);
    const bgLuminance = getRelativeLuminance(background);

    const lighter = Math.max(fgLuminance, bgLuminance);
    const darker = Math.min(fgLuminance, bgLuminance);

    return (lighter + 0.05) / (darker + 0.05);
}

/**
 * Get relative luminance of color
 */
function getRelativeLuminance(color) {
    const rgb = hexToRgb(color);
    const [r, g, b] = [rgb.r, rgb.g, rgb.b].map(val => {
        val = val / 255;
        return val <= 0.03928 ? val / 12.92 : Math.pow((val + 0.055) / 1.055, 2.4);
    });

    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

/**
 * Convert hex to RGB
 */
function hexToRgb(hex) {
    const result = /^#?([a-f\d]{2})([a-f\d]{2})([a-f\d]{2})$/i.exec(hex);
    return result ? {
        r: parseInt(result[1], 16),
        g: parseInt(result[2], 16),
        b: parseInt(result[3], 16)
    } : null;
}

// ============ Text Zoom Support ============

/**
 * Ensure text can zoom to 200%
 */
function ensureTextZoomSupport() {
    // Use relative units (rem, em) instead of px
    // This is handled in CSS, but we can detect zoom level
    const zoomLevel = Math.round(window.devicePixelRatio * 100);

    if (zoomLevel > 150) {
        document.body.classList.add('high-zoom');
        announceToScreenReader(`Zoom level: ${zoomLevel}%`);
    }
}

// ============ Form Accessibility ============

/**
 * Enhance form accessibility
 */
function enhanceFormAccessibility() {
    // Associate labels with inputs
    document.querySelectorAll('input:not([id]), textarea:not([id]), select:not([id])').forEach(input => {
        if (!input.id) {
            input.id = generateId('input');
        }

        const label = input.closest('label') || document.querySelector(`label[for="${input.id}"]`);
        if (!label && input.placeholder) {
            input.setAttribute('aria-label', input.placeholder);
        }
    });

    // Add required indicators
    document.querySelectorAll('input[required], textarea[required], select[required]').forEach(input => {
        input.setAttribute('aria-required', 'true');

        const label = document.querySelector(`label[for="${input.id}"]`);
        if (label && !label.querySelector('.required-indicator')) {
            label.insertAdjacentHTML('beforeend', '<span class="required-indicator" aria-hidden="true">*</span>');
        }
    });

    // Add error announcements
    document.querySelectorAll('.error-message').forEach(error => {
        error.setAttribute('role', 'alert');
        error.setAttribute('aria-live', 'assertive');
    });
}

// ============ Initialize Accessibility ============

/**
 * Initialize all accessibility features
 */
function initializeAccessibility() {
    // Create skip link
    createSkipLink();

    // Create ARIA announcer
    createAriaAnnouncer();

    // Enhance ARIA labels
    enhanceAriaLabels();

    // Initialize keyboard shortcuts
    initializeKeyboardShortcuts();

    // Enhance forms
    enhanceFormAccessibility();

    // Check text zoom
    ensureTextZoomSupport();

    // Trap focus in modals
    document.querySelectorAll('.modal-backdrop').forEach(modal => {
        modal.addEventListener('shown', () => trapFocus(modal));
    });

    console.log('✅ Accessibility features initialized');
}

// Auto-initialize on page load
if (typeof document !== 'undefined') {
    document.addEventListener('DOMContentLoaded', initializeAccessibility);
}
