// ===================================
// JCDWS - Bulk Document Upload
// ===================================

/**
 * Bulk Document Uploader
 * Handles multiple file uploads with progress tracking
 */
const BulkUploader = {
    maxFiles: 50,
    maxFileSize: 50 * 1024 * 1024, // 50MB per file
    allowedTypes: [
        'application/pdf',
        'application/msword',
        'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'image/jpeg',
        'image/png',
        'image/jpg'
    ],
    uploadQueue: [],
    currentUploads: 0,
    maxConcurrent: 3,

    /**
     * Initialize bulk uploader
     */
    init: function (containerId, options = {}) {
        this.container = document.getElementById(containerId);
        if (!this.container) return;

        this.options = {
            onComplete: options.onComplete || (() => { }),
            onProgress: options.onProgress || (() => { }),
            onError: options.onError || (() => { }),
            caseId: options.caseId || null
        };

        this.render();
        this.attachEvents();
    },

    /**
     * Render bulk upload UI
     */
    render: function () {
        this.container.innerHTML = `
            <div class="bulk-upload-container">
                <div class="bulk-upload-zone" id="bulk-drop-zone">
                    <input type="file" id="bulk-file-input" multiple accept=".pdf,.doc,.docx,.jpg,.jpeg,.png" style="display: none;">
                    <div class="bulk-upload-icon">📁</div>
                    <h3>Drag & Drop Multiple Files</h3>
                    <p>or <button class="btn btn-outline" onclick="document.getElementById('bulk-file-input').click()">Browse Files</button></p>
                    <p class="bulk-upload-info">
                        Maximum ${this.maxFiles} files • ${this.formatFileSize(this.maxFileSize)} per file<br>
                        Supported: PDF, DOC, DOCX, JPG, PNG
                    </p>
                </div>

                <div class="bulk-upload-list" id="bulk-upload-list" style="display: none;">
                    <div class="bulk-upload-header">
                        <h4>Files to Upload (<span id="file-count">0</span>)</h4>
                        <div class="bulk-upload-actions">
                            <button class="btn btn-sm btn-outline" onclick="BulkUploader.clearAll()">Clear All</button>
                            <button class="btn btn-sm btn-primary" onclick="BulkUploader.startUpload()" id="start-upload-btn">
                                Upload All
                            </button>
                        </div>
                    </div>
                    <div class="bulk-upload-items" id="bulk-upload-items"></div>
                    <div class="bulk-upload-summary" id="bulk-upload-summary" style="display: none;">
                        <div class="summary-progress">
                            <div class="summary-progress-bar">
                                <div class="summary-progress-fill" id="overall-progress"></div>
                            </div>
                            <span id="overall-progress-text">0%</span>
                        </div>
                        <p id="summary-text">0 of 0 files uploaded</p>
                    </div>
                </div>
            </div>
        `;
    },

    /**
     * Attach event listeners
     */
    attachEvents: function () {
        const dropZone = document.getElementById('bulk-drop-zone');
        const fileInput = document.getElementById('bulk-file-input');

        // Drag and drop events
        dropZone.addEventListener('dragover', (e) => {
            e.preventDefault();
            dropZone.classList.add('drag-over');
        });

        dropZone.addEventListener('dragleave', () => {
            dropZone.classList.remove('drag-over');
        });

        dropZone.addEventListener('drop', (e) => {
            e.preventDefault();
            dropZone.classList.remove('drag-over');
            this.handleFiles(e.dataTransfer.files);
        });

        // File input change
        fileInput.addEventListener('change', (e) => {
            this.handleFiles(e.target.files);
        });
    },

    /**
     * Handle selected files
     */
    handleFiles: function (files) {
        const fileArray = Array.from(files);

        if (fileArray.length > this.maxFiles) {
            ErrorHandler.show(`Maximum ${this.maxFiles} files allowed`, 'warning');
            return;
        }

        const validFiles = [];
        const errors = [];

        fileArray.forEach((file, index) => {
            // Check file type
            if (!this.allowedTypes.includes(file.type)) {
                errors.push(`${file.name}: Invalid file type`);
                return;
            }

            // Check file size
            if (file.size > this.maxFileSize) {
                errors.push(`${file.name}: File too large (max ${this.formatFileSize(this.maxFileSize)})`);
                return;
            }

            validFiles.push({
                id: `file-${Date.now()}-${index}`,
                file: file,
                name: file.name,
                size: file.size,
                type: file.type,
                status: 'pending',
                progress: 0,
                error: null
            });
        });

        if (errors.length > 0) {
            ErrorHandler.show(errors.join('<br>'), 'warning', 10000);
        }

        if (validFiles.length > 0) {
            this.uploadQueue.push(...validFiles);
            this.updateUI();
        }
    },

    /**
     * Update UI with file list
     */
    updateUI: function () {
        const listContainer = document.getElementById('bulk-upload-list');
        const itemsContainer = document.getElementById('bulk-upload-items');
        const fileCount = document.getElementById('file-count');

        if (this.uploadQueue.length === 0) {
            listContainer.style.display = 'none';
            return;
        }

        listContainer.style.display = 'block';
        fileCount.textContent = this.uploadQueue.length;

        itemsContainer.innerHTML = this.uploadQueue.map(item => `
            <div class="bulk-upload-item" id="${item.id}">
                <div class="bulk-item-icon">
                    ${this.getFileIcon(item.type)}
                </div>
                <div class="bulk-item-info">
                    <div class="bulk-item-name">${item.name}</div>
                    <div class="bulk-item-size">${this.formatFileSize(item.size)}</div>
                </div>
                <div class="bulk-item-progress">
                    <div class="bulk-progress-bar">
                        <div class="bulk-progress-fill" style="width: ${item.progress}%"></div>
                    </div>
                    <span class="bulk-progress-text">${item.progress}%</span>
                </div>
                <div class="bulk-item-status">
                    ${this.getStatusBadge(item.status)}
                </div>
                <button class="bulk-item-remove" onclick="BulkUploader.removeFile('${item.id}')" ${item.status === 'uploading' ? 'disabled' : ''}>
                    ✕
                </button>
            </div>
        `).join('');
    },

    /**
     * Start bulk upload
     */
    startUpload: async function () {
        if (this.uploadQueue.length === 0) return;

        const startBtn = document.getElementById('start-upload-btn');
        startBtn.disabled = true;
        startBtn.textContent = 'Uploading...';

        document.getElementById('bulk-upload-summary').style.display = 'block';

        // Process queue
        for (const item of this.uploadQueue) {
            if (item.status === 'pending') {
                await this.uploadFile(item);
            }
        }

        startBtn.disabled = false;
        startBtn.textContent = 'Upload All';

        const completed = this.uploadQueue.filter(f => f.status === 'completed').length;
        const failed = this.uploadQueue.filter(f => f.status === 'error').length;

        if (failed === 0) {
            showToast(`Successfully uploaded ${completed} file(s)`, 'success');
            this.options.onComplete(this.uploadQueue);
        } else {
            showToast(`Uploaded ${completed} file(s), ${failed} failed`, 'warning');
        }
    },

    /**
     * Upload single file
     */
    uploadFile: async function (item) {
        item.status = 'uploading';
        this.updateFileStatus(item);

        // Simulate upload (replace with actual API call)
        return new Promise((resolve) => {
            let progress = 0;
            const interval = setInterval(() => {
                progress += Math.random() * 20;
                if (progress >= 100) {
                    progress = 100;
                    clearInterval(interval);

                    // Simulate success/failure
                    item.status = Math.random() > 0.1 ? 'completed' : 'error';
                    if (item.status === 'error') {
                        item.error = 'Upload failed';
                    }

                    item.progress = 100;
                    this.updateFileStatus(item);
                    this.updateOverallProgress();
                    resolve();
                } else {
                    item.progress = Math.round(progress);
                    this.updateFileStatus(item);
                    this.updateOverallProgress();
                }
            }, 200);
        });
    },

    /**
     * Update file status in UI
     */
    updateFileStatus: function (item) {
        const fileElement = document.getElementById(item.id);
        if (!fileElement) return;

        const progressFill = fileElement.querySelector('.bulk-progress-fill');
        const progressText = fileElement.querySelector('.bulk-progress-text');
        const statusBadge = fileElement.querySelector('.bulk-item-status');

        if (progressFill) progressFill.style.width = `${item.progress}%`;
        if (progressText) progressText.textContent = `${item.progress}%`;
        if (statusBadge) statusBadge.innerHTML = this.getStatusBadge(item.status);
    },

    /**
     * Update overall progress
     */
    updateOverallProgress: function () {
        const totalFiles = this.uploadQueue.length;
        const completedFiles = this.uploadQueue.filter(f => f.status === 'completed' || f.status === 'error').length;
        const percentage = Math.round((completedFiles / totalFiles) * 100);

        const progressFill = document.getElementById('overall-progress');
        const progressText = document.getElementById('overall-progress-text');
        const summaryText = document.getElementById('summary-text');

        if (progressFill) progressFill.style.width = `${percentage}%`;
        if (progressText) progressText.textContent = `${percentage}%`;
        if (summaryText) summaryText.textContent = `${completedFiles} of ${totalFiles} files uploaded`;
    },

    /**
     * Remove file from queue
     */
    removeFile: function (fileId) {
        this.uploadQueue = this.uploadQueue.filter(f => f.id !== fileId);
        this.updateUI();
    },

    /**
     * Clear all files
     */
    clearAll: function () {
        this.uploadQueue = [];
        this.updateUI();
    },

    /**
     * Get file icon based on type
     */
    getFileIcon: function (type) {
        if (type.includes('pdf')) return '📄';
        if (type.includes('word')) return '📝';
        if (type.includes('image')) return '🖼️';
        return '📎';
    },

    /**
     * Get status badge
     */
    getStatusBadge: function (status) {
        const badges = {
            pending: '<span class="badge badge-secondary">Pending</span>',
            uploading: '<span class="badge badge-primary">Uploading...</span>',
            completed: '<span class="badge badge-success">✓ Done</span>',
            error: '<span class="badge badge-error">✗ Failed</span>'
        };
        return badges[status] || '';
    },

    /**
     * Format file size
     */
    formatFileSize: function (bytes) {
        if (bytes === 0) return '0 Bytes';
        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));
        return Math.round(bytes / Math.pow(k, i) * 100) / 100 + ' ' + sizes[i];
    }
};

// Export for global use
if (typeof window !== 'undefined') {
    window.BulkUploader = BulkUploader;
}
