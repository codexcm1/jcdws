// ===================================
// JCDWS - Enhanced Component Library
// ===================================

/**
 * Enhanced Search Bar Component
 * Creates a search bar with autocomplete suggestions
 */
function createSearchBar(options = {}) {
    const {
        placeholder = 'Search...',
        onSearch = () => { },
        suggestions = [],
        id = 'searchBar'
    } = options;

    return `
        <div class="search-bar-container">
            <div class="search-bar">
                <svg class="search-icon" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <circle cx="11" cy="11" r="8"></circle>
                    <path d="m21 21-4.35-4.35"></path>
                </svg>
                <input 
                    type="text" 
                    id="${id}" 
                    class="search-input" 
                    placeholder="${placeholder}"
                    autocomplete="off"
                >
                <button class="search-clear" onclick="clearSearch('${id}')" style="display: none;">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <line x1="18" y1="6" x2="6" y2="18"></line>
                        <line x1="6" y1="6" x2="18" y2="18"></line>
                    </svg>
                </button>
            </div>
            <div id="${id}-suggestions" class="search-suggestions" style="display: none;"></div>
        </div>
    `;
}

/**
 * Enhanced Pagination Component
 * Creates pagination controls with page numbers
 */
function createPagination(currentPage, totalPages, onPageChange) {
    if (totalPages <= 1) return '';

    let pages = [];
    const maxVisible = 5;

    if (totalPages <= maxVisible) {
        pages = Array.from({ length: totalPages }, (_, i) => i + 1);
    } else {
        if (currentPage <= 3) {
            pages = [1, 2, 3, 4, '...', totalPages];
        } else if (currentPage >= totalPages - 2) {
            pages = [1, '...', totalPages - 3, totalPages - 2, totalPages - 1, totalPages];
        } else {
            pages = [1, '...', currentPage - 1, currentPage, currentPage + 1, '...', totalPages];
        }
    }

    return `
        <div class="pagination">
            <button 
                class="pagination-btn" 
                onclick="${onPageChange}(${currentPage - 1})"
                ${currentPage === 1 ? 'disabled' : ''}
            >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="15 18 9 12 15 6"></polyline>
                </svg>
            </button>
            ${pages.map(page => {
        if (page === '...') {
            return '<span class="pagination-ellipsis">...</span>';
        }
        return `
                    <button 
                        class="pagination-btn ${page === currentPage ? 'active' : ''}" 
                        onclick="${onPageChange}(${page})"
                    >
                        ${page}
                    </button>
                `;
    }).join('')}
            <button 
                class="pagination-btn" 
                onclick="${onPageChange}(${currentPage + 1})"
                ${currentPage === totalPages ? 'disabled' : ''}
            >
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <polyline points="9 18 15 12 9 6"></polyline>
                </svg>
            </button>
        </div>
    `;
}

/**
 * Calendar Widget Component
 * Creates an interactive calendar
 */
function createCalendarWidget(options = {}) {
    const {
        selectedDate = new Date(),
        onDateSelect = () => { },
        highlightedDates = [],
        id = 'calendar'
    } = options;

    const year = selectedDate.getFullYear();
    const month = selectedDate.getMonth();
    const firstDay = new Date(year, month, 1).getDay();
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    const monthNames = ['January', 'February', 'March', 'April', 'May', 'June',
        'July', 'August', 'September', 'October', 'November', 'December'];

    let calendarHTML = `
        <div class="calendar-widget" id="${id}">
            <div class="calendar-header">
                <button class="calendar-nav-btn" onclick="changeCalendarMonth(-1)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="15 18 9 12 15 6"></polyline>
                    </svg>
                </button>
                <h3 class="calendar-title">${monthNames[month]} ${year}</h3>
                <button class="calendar-nav-btn" onclick="changeCalendarMonth(1)">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                        <polyline points="9 18 15 12 9 6"></polyline>
                    </svg>
                </button>
            </div>
            <div class="calendar-grid">
                <div class="calendar-day-header">Sun</div>
                <div class="calendar-day-header">Mon</div>
                <div class="calendar-day-header">Tue</div>
                <div class="calendar-day-header">Wed</div>
                <div class="calendar-day-header">Thu</div>
                <div class="calendar-day-header">Fri</div>
                <div class="calendar-day-header">Sat</div>
    `;

    // Empty cells for days before month starts
    for (let i = 0; i < firstDay; i++) {
        calendarHTML += '<div class="calendar-day empty"></div>';
    }

    // Days of the month
    for (let day = 1; day <= daysInMonth; day++) {
        const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
        const isToday = dateStr === new Date().toISOString().split('T')[0];
        const isHighlighted = highlightedDates.includes(dateStr);

        calendarHTML += `
            <div class="calendar-day ${isToday ? 'today' : ''} ${isHighlighted ? 'highlighted' : ''}" 
                 onclick="${onDateSelect}('${dateStr}')">
                ${day}
            </div>
        `;
    }

    calendarHTML += `
            </div>
        </div>
    `;

    return calendarHTML;
}

/**
 * File Uploader Component
 * Creates a drag-and-drop file uploader
 */
function createFileUploader(options = {}) {
    const {
        accept = '*',
        maxSize = 10 * 1024 * 1024, // 10MB
        multiple = true,
        onUpload = () => { },
        id = 'fileUploader'
    } = options;

    return `
        <div class="file-uploader" id="${id}">
            <input 
                type="file" 
                id="${id}-input" 
                accept="${accept}" 
                ${multiple ? 'multiple' : ''}
                style="display: none;"
                onchange="handleFileSelect(event, '${id}')"
            >
            <div class="upload-zone" onclick="document.getElementById('${id}-input').click()">
                <svg class="upload-icon" width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                    <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"></path>
                    <polyline points="17 8 12 3 7 8"></polyline>
                    <line x1="12" y1="3" x2="12" y2="15"></line>
                </svg>
                <h3>Drop files here or click to upload</h3>
                <p>Maximum file size: ${formatFileSize(maxSize)}</p>
            </div>
            <div id="${id}-preview" class="upload-preview"></div>
        </div>
    `;
}

/**
 * Data Table Component
 * Creates a sortable, filterable data table
 */
function createDataTable(options = {}) {
    const {
        columns = [],
        data = [],
        sortable = true,
        filterable = true,
        pagination = true,
        pageSize = 10,
        id = 'dataTable'
    } = options;

    let tableHTML = `
        <div class="data-table-container" id="${id}">
    `;

    if (filterable) {
        tableHTML += `
            <div class="table-filters">
                <input type="text" class="table-search" placeholder="Search table..." onkeyup="filterTable('${id}', this.value)">
            </div>
        `;
    }

    tableHTML += `
        <table class="data-table">
            <thead>
                <tr>
                    ${columns.map((col, index) => `
                        <th ${sortable ? `onclick="sortTable('${id}', ${index})"` : ''} class="${sortable ? 'sortable' : ''}">
                            ${col.label}
                            ${sortable ? '<span class="sort-indicator"></span>' : ''}
                        </th>
                    `).join('')}
                </tr>
            </thead>
            <tbody>
                ${data.map(row => `
                    <tr>
                        ${columns.map(col => `
                            <td>${row[col.key] || ''}</td>
                        `).join('')}
                    </tr>
                `).join('')}
            </tbody>
        </table>
    `;

    if (pagination && data.length > pageSize) {
        const totalPages = Math.ceil(data.length / pageSize);
        tableHTML += createPagination(1, totalPages, `changeTablePage_${id}`);
    }

    tableHTML += `</div>`;

    return tableHTML;
}

/**
 * Tabs Component
 * Creates a tabbed interface
 */
function createTabs(options = {}) {
    const {
        tabs = [],
        activeTab = 0,
        id = 'tabs'
    } = options;

    return `
        <div class="tabs-container" id="${id}">
            <div class="tabs-header">
                ${tabs.map((tab, index) => `
                    <button 
                        class="tab-btn ${index === activeTab ? 'active' : ''}" 
                        onclick="switchTab('${id}', ${index})"
                        data-tab="${index}"
                    >
                        ${tab.icon ? `<span class="tab-icon">${tab.icon}</span>` : ''}
                        ${tab.label}
                    </button>
                `).join('')}
            </div>
            <div class="tabs-content">
                ${tabs.map((tab, index) => `
                    <div class="tab-pane ${index === activeTab ? 'active' : ''}" data-tab="${index}">
                        ${tab.content}
                    </div>
                `).join('')}
            </div>
        </div>
    `;
}

/**
 * Progress Bar Component
 * Creates an animated progress bar
 */
function createProgressBar(options = {}) {
    const {
        value = 0,
        max = 100,
        label = '',
        color = 'var(--color-primary)',
        showPercentage = true,
        id = 'progressBar'
    } = options;

    const percentage = Math.round((value / max) * 100);

    return `
        <div class="progress-bar-container" id="${id}">
            ${label ? `<div class="progress-label">${label}</div>` : ''}
            <div class="progress-track">
                <div class="progress-fill" style="width: ${percentage}%; background-color: ${color};">
                    ${showPercentage ? `<span class="progress-text">${percentage}%</span>` : ''}
                </div>
            </div>
        </div>
    `;
}

/**
 * Breadcrumb Component
 * Creates a breadcrumb navigation
 */
function createBreadcrumb(items = []) {
    return `
        <nav class="breadcrumb">
            ${items.map((item, index) => `
                ${index > 0 ? '<span class="breadcrumb-separator">/</span>' : ''}
                ${item.url ?
            `<a href="${item.url}" class="breadcrumb-link">${item.label}</a>` :
            `<span class="breadcrumb-current">${item.label}</span>`
        }
            `).join('')}
        </nav>
    `;
}

/**
 * Dropdown Menu Component
 * Creates a dropdown menu
 */
function createDropdown(options = {}) {
    const {
        label = 'Menu',
        items = [],
        icon = '▼',
        id = 'dropdown'
    } = options;

    return `
        <div class="dropdown" id="${id}">
            <button class="dropdown-toggle" onclick="toggleDropdown('${id}')">
                ${label} ${icon}
            </button>
            <div class="dropdown-menu">
                ${items.map(item => `
                    ${item.divider ?
            '<div class="dropdown-divider"></div>' :
            `<a href="${item.url || '#'}" class="dropdown-item" ${item.onClick ? `onclick="${item.onClick}"` : ''}>
                            ${item.icon ? `<span class="dropdown-icon">${item.icon}</span>` : ''}
                            ${item.label}
                        </a>`
        }
                `).join('')}
            </div>
        </div>
    `;
}

/**
 * Accordion Component
 * Creates an expandable accordion
 */
function createAccordion(items = [], id = 'accordion') {
    return `
        <div class="accordion" id="${id}">
            ${items.map((item, index) => `
                <div class="accordion-item">
                    <button class="accordion-header" onclick="toggleAccordion('${id}', ${index})">
                        ${item.title}
                        <svg class="accordion-icon" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="6 9 12 15 18 9"></polyline>
                        </svg>
                    </button>
                    <div class="accordion-content">
                        <div class="accordion-body">
                            ${item.content}
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>
    `;
}

// ===================================
// Component Helper Functions
// ===================================

function clearSearch(id) {
    document.getElementById(id).value = '';
    document.querySelector(`#${id}-suggestions`).style.display = 'none';
    document.querySelector('.search-clear').style.display = 'none';
}

function toggleDropdown(id) {
    const dropdown = document.getElementById(id);
    dropdown.classList.toggle('active');
}

function toggleAccordion(id, index) {
    const accordion = document.getElementById(id);
    const items = accordion.querySelectorAll('.accordion-item');
    items[index].classList.toggle('active');
}

function switchTab(id, tabIndex) {
    const container = document.getElementById(id);

    // Update tab buttons
    container.querySelectorAll('.tab-btn').forEach((btn, index) => {
        btn.classList.toggle('active', index === tabIndex);
    });

    // Update tab panes
    container.querySelectorAll('.tab-pane').forEach((pane, index) => {
        pane.classList.toggle('active', index === tabIndex);
    });
}

function handleFileSelect(event, uploaderId) {
    const files = event.target.files;
    const preview = document.getElementById(`${uploaderId}-preview`);

    preview.innerHTML = '';

    Array.from(files).forEach(file => {
        const fileItem = document.createElement('div');
        fileItem.className = 'upload-file-item';
        fileItem.innerHTML = `
            <span class="file-name">${file.name}</span>
            <span class="file-size">${formatFileSize(file.size)}</span>
        `;
        preview.appendChild(fileItem);
    });
}

function filterTable(tableId, searchTerm) {
    const table = document.querySelector(`#${tableId} table`);
    const rows = table.querySelectorAll('tbody tr');

    rows.forEach(row => {
        const text = row.textContent.toLowerCase();
        row.style.display = text.includes(searchTerm.toLowerCase()) ? '' : 'none';
    });
}

function sortTable(tableId, columnIndex) {
    const table = document.querySelector(`#${tableId} table`);
    const tbody = table.querySelector('tbody');
    const rows = Array.from(tbody.querySelectorAll('tr'));

    const sortedRows = rows.sort((a, b) => {
        const aText = a.cells[columnIndex].textContent;
        const bText = b.cells[columnIndex].textContent;
        return aText.localeCompare(bText);
    });

    tbody.innerHTML = '';
    sortedRows.forEach(row => tbody.appendChild(row));
}
