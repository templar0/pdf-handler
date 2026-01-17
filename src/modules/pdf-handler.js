/**
 * PDF Handler Module
 *
 * Provides comprehensive PDF file handling and text extraction capabilities
 * using PDF.js library. Supports drag & drop, file validation, and progress tracking.
 *
 * Dependencies:
 * - PDF.js CDN: https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js
 * - PDF.js Worker: https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js
 *
 * @module PDFHandler
 */

// ============================================================================
// FILE HANDLER MODULE
// ============================================================================

/**
 * Handles file validation and processing
 */
const FileHandler = {
    // Maximum file size: 10MB
    MAX_FILE_SIZE: 10 * 1024 * 1024,

    // Allowed MIME types
    ALLOWED_TYPES: ['application/pdf'],

    /**
     * Validates a file for size and type
     * @param {File} file - The file to validate
     * @returns {Object} Validation result with success flag and error message
     */
    validateFile(file) {
        if (!file) {
            return {
                success: false,
                error: '파일이 선택되지 않았습니다.'
            };
        }

        // Check file type
        if (!this.ALLOWED_TYPES.includes(file.type)) {
            return {
                success: false,
                error: 'PDF 파일만 업로드 가능합니다.'
            };
        }

        // Check file size
        if (file.size > this.MAX_FILE_SIZE) {
            return {
                success: false,
                error: `파일 크기가 너무 큽니다. 최대 ${this.formatFileSize(this.MAX_FILE_SIZE)}까지 업로드 가능합니다.`
            };
        }

        // Additional validation: check file extension
        const fileName = file.name.toLowerCase();
        if (!fileName.endsWith('.pdf')) {
            return {
                success: false,
                error: 'PDF 파일 확장자가 아닙니다.'
            };
        }

        return {
            success: true,
            file: file,
            size: file.size,
            name: file.name
        };
    },

    /**
     * Reads a file as ArrayBuffer for PDF.js processing
     * @param {File} file - The file to read
     * @returns {Promise<ArrayBuffer>} Promise resolving to ArrayBuffer
     */
    readFileAsArrayBuffer(file) {
        return new Promise((resolve, reject) => {
            const reader = new FileReader();

            reader.onload = (event) => {
                resolve(event.target.result);
            };

            reader.onerror = (error) => {
                reject(new Error('파일 읽기 실패: ' + error.message));
            };

            reader.onabort = () => {
                reject(new Error('파일 읽기가 중단되었습니다.'));
            };

            try {
                reader.readAsArrayBuffer(file);
            } catch (error) {
                reject(new Error('파일 읽기 시작 실패: ' + error.message));
            }
        });
    },

    /**
     * Formats file size in human-readable format
     * @param {number} bytes - File size in bytes
     * @returns {string} Formatted file size
     */
    formatFileSize(bytes) {
        if (bytes === 0) return '0 Bytes';

        const k = 1024;
        const sizes = ['Bytes', 'KB', 'MB', 'GB'];
        const i = Math.floor(Math.log(bytes) / Math.log(k));

        return Math.round((bytes / Math.pow(k, i)) * 100) / 100 + ' ' + sizes[i];
    }
};


// ============================================================================
// PDF TEXT EXTRACTOR MODULE
// ============================================================================

/**
 * Extracts text content from PDF files using PDF.js
 */
const PDFTextExtractor = {
    /**
     * Initializes PDF.js worker
     * Must be called before using extraction functions
     */
    initialize() {
        if (typeof pdfjsLib === 'undefined') {
            throw new Error('PDF.js 라이브러리가 로드되지 않았습니다. CDN 스크립트를 확인하세요.');
        }

        // Set worker source
        pdfjsLib.GlobalWorkerOptions.workerSrc =
            'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';
    },

    /**
     * Extracts text from all pages of a PDF
     * @param {ArrayBuffer} arrayBuffer - PDF file data as ArrayBuffer
     * @param {Function} onProgress - Progress callback (currentPage, totalPages, pageText)
     * @returns {Promise<Object>} Extraction result with full text and page-by-page text
     */
    async extract(arrayBuffer, onProgress = null) {
        try {
            // Initialize PDF.js if not already done
            this.initialize();

            // Load PDF document
            const loadingTask = pdfjsLib.getDocument({ data: arrayBuffer });
            const pdf = await loadingTask.promise;

            const totalPages = pdf.numPages;
            const pageTexts = [];
            let fullText = '';

            // Extract text from each page
            for (let pageNum = 1; pageNum <= totalPages; pageNum++) {
                try {
                    const page = await pdf.getPage(pageNum);
                    const pageText = await this.getPageText(page);

                    pageTexts.push({
                        pageNumber: pageNum,
                        text: pageText
                    });

                    fullText += pageText + '\n\n';

                    // Call progress callback if provided
                    if (onProgress && typeof onProgress === 'function') {
                        onProgress(pageNum, totalPages, pageText);
                    }

                } catch (pageError) {
                    console.error(`페이지 ${pageNum} 처리 중 오류:`, pageError);

                    // Add error message for this page
                    pageTexts.push({
                        pageNumber: pageNum,
                        text: `[페이지 ${pageNum} 텍스트 추출 실패]`,
                        error: pageError.message
                    });

                    fullText += `[페이지 ${pageNum} 텍스트 추출 실패]\n\n`;
                }
            }

            return {
                success: true,
                totalPages: totalPages,
                fullText: fullText.trim(),
                pageTexts: pageTexts,
                extractedAt: new Date().toISOString()
            };

        } catch (error) {
            console.error('PDF 텍스트 추출 실패:', error);

            return {
                success: false,
                error: error.message || 'PDF 처리 중 오류가 발생했습니다.',
                fullText: '',
                pageTexts: []
            };
        }
    },

    /**
     * Extracts text from a single PDF page
     * @param {PDFPageProxy} page - PDF.js page object
     * @returns {Promise<string>} Extracted text content
     */
    async getPageText(page) {
        try {
            const textContent = await page.getTextContent();

            // Combine all text items
            const textItems = textContent.items.map(item => {
                // Handle both string and object items
                return item.str || '';
            });

            // Join text items with appropriate spacing
            // PDF.js provides individual text fragments, we need to combine them
            let pageText = '';
            let lastY = null;

            textContent.items.forEach(item => {
                const currentY = item.transform[5]; // Y position

                // Add line break if Y position changed significantly
                if (lastY !== null && Math.abs(currentY - lastY) > 5) {
                    pageText += '\n';
                }

                pageText += item.str;

                // Add space if the item doesn't end with whitespace
                if (item.str && !item.str.match(/\s$/)) {
                    pageText += ' ';
                }

                lastY = currentY;
            });

            return pageText.trim();

        } catch (error) {
            throw new Error(`페이지 텍스트 추출 실패: ${error.message}`);
        }
    }
};


// ============================================================================
// UNIFIED PDF HANDLER
// ============================================================================

/**
 * Main PDF Handler class that combines file handling and text extraction
 */
class PDFHandler {
    constructor() {
        this.currentFile = null;
        this.extractedData = null;
    }

    /**
     * Processes a PDF file from upload to text extraction
     * @param {File} file - The PDF file to process
     * @param {Function} onProgress - Progress callback
     * @returns {Promise<Object>} Processing result
     */
    async processFile(file, onProgress = null) {
        try {
            // Step 1: Validate file
            const validation = FileHandler.validateFile(file);
            if (!validation.success) {
                return {
                    success: false,
                    error: validation.error
                };
            }

            this.currentFile = file;

            // Step 2: Read file as ArrayBuffer
            let arrayBuffer;
            try {
                arrayBuffer = await FileHandler.readFileAsArrayBuffer(file);
            } catch (error) {
                return {
                    success: false,
                    error: error.message
                };
            }

            // Step 3: Extract text from PDF
            const extractionResult = await PDFTextExtractor.extract(
                arrayBuffer,
                onProgress
            );

            if (!extractionResult.success) {
                return {
                    success: false,
                    error: extractionResult.error
                };
            }

            // Step 4: Store and return results
            this.extractedData = {
                fileName: file.name,
                fileSize: FileHandler.formatFileSize(file.size),
                fileSizeBytes: file.size,
                ...extractionResult
            };

            return {
                success: true,
                data: this.extractedData
            };

        } catch (error) {
            console.error('PDF 처리 중 오류:', error);
            return {
                success: false,
                error: '예상치 못한 오류가 발생했습니다: ' + error.message
            };
        }
    }

    /**
     * Gets the currently extracted data
     * @returns {Object|null} Extracted data or null
     */
    getExtractedData() {
        return this.extractedData;
    }

    /**
     * Clears the current file and extracted data
     */
    clear() {
        this.currentFile = null;
        this.extractedData = null;
    }

    /**
     * Gets the current file info
     * @returns {Object|null} File info or null
     */
    getFileInfo() {
        if (!this.currentFile) {
            return null;
        }

        return {
            name: this.currentFile.name,
            size: FileHandler.formatFileSize(this.currentFile.size),
            sizeBytes: this.currentFile.size,
            type: this.currentFile.type,
            lastModified: new Date(this.currentFile.lastModified).toLocaleString('ko-KR')
        };
    }
}


// ============================================================================
// DRAG & DROP HELPER
// ============================================================================

/**
 * Helper class for setting up drag & drop functionality
 */
class DragDropHelper {
    /**
     * Sets up drag and drop on a target element
     * @param {HTMLElement} dropZone - The element to enable drag & drop on
     * @param {Function} onFileDrop - Callback when file is dropped
     * @param {Object} options - Additional options
     */
    static setup(dropZone, onFileDrop, options = {}) {
        const {
            highlightClass = 'drag-over',
            onDragEnter = null,
            onDragLeave = null
        } = options;

        // Prevent default drag behaviors
        ['dragenter', 'dragover', 'dragleave', 'drop'].forEach(eventName => {
            dropZone.addEventListener(eventName, (e) => {
                e.preventDefault();
                e.stopPropagation();
            });
        });

        // Highlight drop zone when dragging over
        dropZone.addEventListener('dragenter', (e) => {
            dropZone.classList.add(highlightClass);
            if (onDragEnter) onDragEnter(e);
        });

        dropZone.addEventListener('dragleave', (e) => {
            // Only remove highlight if leaving the dropZone itself
            if (e.target === dropZone) {
                dropZone.classList.remove(highlightClass);
                if (onDragLeave) onDragLeave(e);
            }
        });

        // Handle drop
        dropZone.addEventListener('drop', (e) => {
            dropZone.classList.remove(highlightClass);

            const files = e.dataTransfer.files;
            if (files.length > 0) {
                onFileDrop(files[0]);
            }
        });
    }
}


// ============================================================================
// EXPORTS
// ============================================================================

// Export for use in other modules or direct browser usage
if (typeof module !== 'undefined' && module.exports) {
    // Node.js / CommonJS
    module.exports = {
        FileHandler,
        PDFTextExtractor,
        PDFHandler,
        DragDropHelper
    };
} else {
    // Browser global
    window.FileHandler = FileHandler;
    window.PDFTextExtractor = PDFTextExtractor;
    window.PDFHandler = PDFHandler;
    window.DragDropHelper = DragDropHelper;
}
