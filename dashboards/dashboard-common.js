// ===== COMMON DASHBOARD FUNCTIONALITY =====

// Authentication Check
function checkAuthentication() {
    const sessionData = localStorage.getItem('adminSession') || sessionStorage.getItem('adminSession');
    
    if (!sessionData) {
        alert('⚠️ Please login to access the dashboard');
        window.location.href = '../login.html';
        return null;
    }
    
    try {
        const session = JSON.parse(sessionData);
        
        // Update user info in sidebar if elements exist
        const userName = document.getElementById('userName');
        if (userName && session.username) {
            userName.textContent = session.username;
        }
        
        return session;
    } catch (error) {
        console.error('Error parsing session data:', error);
        alert('⚠️ Invalid session. Please login again.');
        window.location.href = '../login.html';
        return null;
    }
}

// Role-based Access Control
function checkRole(requiredRole) {
    const session = checkAuthentication();
    if (!session) return false;
    
    const roleHierarchy = {
        'super-admin': 3,
        'admin': 2,
        'employee': 1
    };
    
    const userRoleLevel = roleHierarchy[session.role] || 0;
    const requiredRoleLevel = roleHierarchy[requiredRole] || 0;
    
    if (userRoleLevel < requiredRoleLevel) {
        alert('⚠️ You do not have permission to access this page');
        window.location.href = getDashboardForRole(session.role);
        return false;
    }
    
    return true;
}

// Get Dashboard URL for Role
function getDashboardForRole(role) {
    const dashboards = {
        'super-admin': 'super-admin.html',
        'admin': 'admin.html',
        'employee': 'employee.html'
    };
    return dashboards[role] || '../login.html';
}

// Format Currency
function formatCurrency(amount) {
    if (amount >= 100000) {
        return `₹${(amount / 100000).toFixed(1)}L`;
    } else if (amount >= 1000) {
        return `₹${(amount / 1000).toFixed(1)}K`;
    }
    return `₹${amount}`;
}

// Format Date
function formatDate(date) {
    const d = new Date(date);
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return d.toLocaleDateString('en-IN', options);
}

// Format Time Ago
function timeAgo(date) {
    const seconds = Math.floor((new Date() - new Date(date)) / 1000);
    
    let interval = seconds / 31536000;
    if (interval > 1) return Math.floor(interval) + ' years ago';
    
    interval = seconds / 2592000;
    if (interval > 1) return Math.floor(interval) + ' months ago';
    
    interval = seconds / 86400;
    if (interval > 1) return Math.floor(interval) + ' days ago';
    
    interval = seconds / 3600;
    if (interval > 1) return Math.floor(interval) + ' hours ago';
    
    interval = seconds / 60;
    if (interval > 1) return Math.floor(interval) + ' mins ago';
    
    return 'Just now';
}

// Show Toast Notification
function showToast(message, type = 'info') {
    const toast = document.createElement('div');
    toast.className = `toast toast-${type}`;
    toast.innerHTML = `
        <div class="toast-content">
            <span class="toast-icon">${getToastIcon(type)}</span>
            <span class="toast-message">${message}</span>
        </div>
        <button class="toast-close" onclick="this.parentElement.remove()">×</button>
    `;
    
    // Add toast styles if not already present
    if (!document.getElementById('toast-styles')) {
        const style = document.createElement('style');
        style.id = 'toast-styles';
        style.textContent = `
            .toast {
                position: fixed;
                top: 20px;
                right: 20px;
                min-width: 300px;
                background: var(--glass-bg);
                backdrop-filter: var(--glass-blur);
                border: 1px solid var(--glass-border);
                border-radius: var(--radius-lg);
                padding: 1rem;
                display: flex;
                align-items: center;
                justify-content: space-between;
                gap: 1rem;
                box-shadow: var(--shadow-xl);
                animation: slideInRight 0.3s ease;
                z-index: 10000;
            }
            
            @keyframes slideInRight {
                from {
                    transform: translateX(400px);
                    opacity: 0;
                }
                to {
                    transform: translateX(0);
                    opacity: 1;
                }
            }
            
            .toast-content {
                display: flex;
                align-items: center;
                gap: 0.75rem;
            }
            
            .toast-icon {
                font-size: 1.5rem;
            }
            
            .toast-message {
                color: var(--text-primary);
                font-weight: 500;
            }
            
            .toast-close {
                background: transparent;
                border: none;
                color: var(--text-secondary);
                font-size: 1.5rem;
                cursor: pointer;
                padding: 0;
                width: 24px;
                height: 24px;
                display: flex;
                align-items: center;
                justify-content: center;
                border-radius: 50%;
                transition: var(--transition-fast);
            }
            
            .toast-close:hover {
                background: rgba(255, 255, 255, 0.1);
                color: var(--text-primary);
            }
            
            .toast-success {
                border-left: 4px solid var(--accent-success);
            }
            
            .toast-error {
                border-left: 4px solid var(--accent-danger);
            }
            
            .toast-warning {
                border-left: 4px solid var(--accent-warning);
            }
            
            .toast-info {
                border-left: 4px solid var(--accent-primary);
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(toast);
    
    // Auto remove after 5 seconds
    setTimeout(() => {
        toast.style.animation = 'slideOutRight 0.3s ease';
        setTimeout(() => toast.remove(), 300);
    }, 5000);
}

function getToastIcon(type) {
    const icons = {
        success: '✅',
        error: '❌',
        warning: '⚠️',
        info: 'ℹ️'
    };
    return icons[type] || icons.info;
}

// Confirm Dialog
function confirmDialog(message, callback) {
    const modal = document.createElement('div');
    modal.className = 'confirm-modal';
    modal.innerHTML = `
        <div class="confirm-overlay"></div>
        <div class="confirm-dialog">
            <div class="confirm-header">
                <h3>Confirm Action</h3>
            </div>
            <div class="confirm-body">
                <p>${message}</p>
            </div>
            <div class="confirm-footer">
                <button class="btn-secondary" onclick="this.closest('.confirm-modal').remove()">Cancel</button>
                <button class="btn-primary" id="confirmBtn">Confirm</button>
            </div>
        </div>
    `;
    
    // Add confirm modal styles if not already present
    if (!document.getElementById('confirm-styles')) {
        const style = document.createElement('style');
        style.id = 'confirm-styles';
        style.textContent = `
            .confirm-modal {
                position: fixed;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                z-index: 10001;
                display: flex;
                align-items: center;
                justify-content: center;
                animation: fadeIn 0.2s ease;
            }
            
            .confirm-overlay {
                position: absolute;
                top: 0;
                left: 0;
                width: 100%;
                height: 100%;
                background: rgba(0, 0, 0, 0.7);
                backdrop-filter: blur(5px);
            }
            
            .confirm-dialog {
                position: relative;
                background: var(--glass-bg);
                backdrop-filter: var(--glass-blur);
                border: 1px solid var(--glass-border);
                border-radius: var(--radius-lg);
                max-width: 400px;
                width: 90%;
                box-shadow: var(--shadow-xl);
                animation: slideUp 0.3s ease;
            }
            
            .confirm-header {
                padding: 1.5rem;
                border-bottom: 1px solid var(--glass-border);
            }
            
            .confirm-header h3 {
                margin: 0;
                color: var(--text-primary);
            }
            
            .confirm-body {
                padding: 1.5rem;
            }
            
            .confirm-body p {
                margin: 0;
                color: var(--text-secondary);
                line-height: 1.6;
            }
            
            .confirm-footer {
                padding: 1.5rem;
                border-top: 1px solid var(--glass-border);
                display: flex;
                gap: 1rem;
                justify-content: flex-end;
            }
        `;
        document.head.appendChild(style);
    }
    
    document.body.appendChild(modal);
    
    document.getElementById('confirmBtn').addEventListener('click', () => {
        modal.remove();
        if (callback) callback();
    });
    
    modal.querySelector('.confirm-overlay').addEventListener('click', () => {
        modal.remove();
    });
}

// Loading Spinner
function showLoading(container) {
    const spinner = document.createElement('div');
    spinner.className = 'loading-container';
    spinner.innerHTML = `
        <div class="loading-spinner"></div>
        <p>Loading...</p>
    `;
    
    // Add loading styles if not already present
    if (!document.getElementById('loading-styles')) {
        const style = document.createElement('style');
        style.id = 'loading-styles';
        style.textContent = `
            .loading-container {
                display: flex;
                flex-direction: column;
                align-items: center;
                justify-content: center;
                padding: 3rem;
                color: var(--text-secondary);
            }
            
            .loading-spinner {
                width: 50px;
                height: 50px;
                border: 4px solid var(--glass-border);
                border-top-color: var(--accent-primary);
                border-radius: 50%;
                animation: spin 1s linear infinite;
                margin-bottom: 1rem;
            }
            
            @keyframes spin {
                to { transform: rotate(360deg); }
            }
        `;
        document.head.appendChild(style);
    }
    
    if (container) {
        container.innerHTML = '';
        container.appendChild(spinner);
    }
    return spinner;
}

// Export to Excel
function exportToExcel(data, filename = 'export.xlsx') {
    // This would require a library like SheetJS
    // For now, export as CSV
    exportToCSV(data, filename.replace('.xlsx', '.csv'));
}

// Export to CSV
function exportToCSV(data, filename = 'export.csv') {
    if (!data || data.length === 0) {
        showToast('No data to export', 'warning');
        return;
    }
    
    const headers = Object.keys(data[0]);
    const csvContent = [
        headers.join(','),
        ...data.map(row => headers.map(header => {
            const value = row[header];
            return typeof value === 'string' && value.includes(',') ? `"${value}"` : value;
        }).join(','))
    ].join('\n');
    
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const link = document.createElement('a');
    link.href = URL.createObjectURL(blob);
    link.download = filename;
    link.click();
    
    showToast('Data exported successfully', 'success');
}

// Search and Filter
function setupSearchAndFilter(searchInputId, tableBodyId, filterFunction) {
    const searchInput = document.getElementById(searchInputId);
    if (!searchInput) return;
    
    let debounceTimer;
    searchInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
            const searchTerm = e.target.value.toLowerCase();
            filterFunction(searchTerm);
        }, 300);
    });
}

// Pagination
function setupPagination(data, itemsPerPage, renderFunction) {
    let currentPage = 1;
    const totalPages = Math.ceil(data.length / itemsPerPage);
    
    function render() {
        const start = (currentPage - 1) * itemsPerPage;
        const end = start + itemsPerPage;
        const pageData = data.slice(start, end);
        renderFunction(pageData, currentPage, totalPages);
    }
    
    function goToPage(page) {
        if (page < 1 || page > totalPages) return;
        currentPage = page;
        render();
    }
    
    render();
    
    return {
        goToPage,
        nextPage: () => goToPage(currentPage + 1),
        prevPage: () => goToPage(currentPage - 1),
        getCurrentPage: () => currentPage,
        getTotalPages: () => totalPages
    };
}

// Local Storage Helper
const storage = {
    set: (key, value) => {
        try {
            localStorage.setItem(key, JSON.stringify(value));
            return true;
        } catch (error) {
            console.error('Error saving to localStorage:', error);
            return false;
        }
    },
    
    get: (key, defaultValue = null) => {
        try {
            const item = localStorage.getItem(key);
            return item ? JSON.parse(item) : defaultValue;
        } catch (error) {
            console.error('Error reading from localStorage:', error);
            return defaultValue;
        }
    },
    
    remove: (key) => {
        try {
            localStorage.removeItem(key);
            return true;
        } catch (error) {
            console.error('Error removing from localStorage:', error);
            return false;
        }
    },
    
    clear: () => {
        try {
            localStorage.clear();
            return true;
        } catch (error) {
            console.error('Error clearing localStorage:', error);
            return false;
        }
    }
};

// API Helper (for future backend integration)
const api = {
    baseURL: '/api',
    
    async request(endpoint, options = {}) {
        const session = checkAuthentication();
        if (!session) throw new Error('Not authenticated');
        
        const url = `${this.baseURL}${endpoint}`;
        const config = {
            ...options,
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${session.token}`,
                ...options.headers
            }
        };
        
        try {
            const response = await fetch(url, config);
            
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            
            return await response.json();
        } catch (error) {
            console.error('API request failed:', error);
            showToast('Request failed. Please try again.', 'error');
            throw error;
        }
    },
    
    get(endpoint) {
        return this.request(endpoint, { method: 'GET' });
    },
    
    post(endpoint, data) {
        return this.request(endpoint, {
            method: 'POST',
            body: JSON.stringify(data)
        });
    },
    
    put(endpoint, data) {
        return this.request(endpoint, {
            method: 'PUT',
            body: JSON.stringify(data)
        });
    },
    
    delete(endpoint) {
        return this.request(endpoint, { method: 'DELETE' });
    }
};

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    // Check authentication
    checkAuthentication();
    
    // Add slideOutRight animation
    if (!document.getElementById('slideout-animation')) {
        const style = document.createElement('style');
        style.id = 'slideout-animation';
        style.textContent = `
            @keyframes slideOutRight {
                from {
                    transform: translateX(0);
                    opacity: 1;
                }
                to {
                    transform: translateX(400px);
                    opacity: 0;
                }
            }
        `;
        document.head.appendChild(style);
    }
});
