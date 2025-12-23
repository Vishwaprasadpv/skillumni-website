// ===== INITIALIZATION =====
document.addEventListener('DOMContentLoaded', () => {
    initializeDashboard();
    setupEventListeners();
    animateMetrics();
    loadCharts();
    loadActivity();
    loadPerformance();
    updateDateTime();
    setInterval(updateDateTime, 60000); // Update every minute
});

// ===== DATE & TIME =====
function updateDateTime() {
    const dateElement = document.getElementById('currentDate');
    const now = new Date();
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    dateElement.textContent = now.toLocaleDateString('en-US', options);
}

// ===== SIDEBAR & NAVIGATION =====
function setupEventListeners() {
    // Mobile menu toggle
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    const sidebar = document.getElementById('sidebar');

    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('active');
        });
    }

    // Navigation items
    const navItems = document.querySelectorAll('.nav-item');
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            navItems.forEach(nav => nav.classList.remove('active'));
            item.classList.add('active');

            // Update page title
            const section = item.dataset.section;
            const pageTitle = document.querySelector('.page-title');
            pageTitle.textContent = `Dashboard ${section.charAt(0).toUpperCase() + section.slice(1)}`;
        });
    });

    // Close sidebar on mobile when clicking outside
    document.addEventListener('click', (e) => {
        if (window.innerWidth <= 768) {
            if (!sidebar.contains(e.target) && !mobileMenuBtn.contains(e.target)) {
                sidebar.classList.remove('active');
            }
        }
    });
}

// ===== METRIC ANIMATIONS =====
function animateMetrics() {
    const metricValues = document.querySelectorAll('.metric-value');

    metricValues.forEach(metric => {
        const target = parseInt(metric.dataset.target);
        const duration = 2000; // 2 seconds
        const increment = target / (duration / 16); // 60fps
        let current = 0;

        const updateValue = () => {
            current += increment;
            if (current < target) {
                metric.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateValue);
            } else {
                metric.textContent = target.toLocaleString();
            }
        };

        // Start animation with intersection observer
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    updateValue();
                    observer.unobserve(entry.target);
                }
            });
        });

        observer.observe(metric);
    });
}

// ===== CHARTS =====
function loadCharts() {
    loadRevenueChart();
    loadCourseDistributionChart();
}

function loadRevenueChart() {
    const canvas = document.getElementById('revenueChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    const gradient = ctx.createLinearGradient(0, 0, 0, 300);
    gradient.addColorStop(0, 'rgba(59, 130, 246, 0.3)');
    gradient.addColorStop(1, 'rgba(59, 130, 246, 0.05)');

    // Sample data for the last 30 days
    const labels = [];
    const data = [];
    const today = new Date();

    for (let i = 29; i >= 0; i--) {
        const date = new Date(today);
        date.setDate(date.getDate() - i);
        labels.push(date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' }));

        // Generate realistic revenue data with trend
        const baseRevenue = 1200;
        const trend = (29 - i) * 15; // Upward trend
        const variance = Math.random() * 400 - 200; // Random variance
        data.push(Math.max(0, baseRevenue + trend + variance));
    }

    drawLineChart(ctx, canvas, labels, data, gradient);
}

function drawLineChart(ctx, canvas, labels, data, gradient) {
    const width = canvas.width = canvas.offsetWidth * 2;
    const height = canvas.height = canvas.offsetHeight * 2;
    ctx.scale(2, 2);

    const padding = 40;
    const chartWidth = canvas.offsetWidth - padding * 2;
    const chartHeight = canvas.offsetHeight - padding * 2;

    const maxValue = Math.max(...data) * 1.1;
    const minValue = Math.min(...data) * 0.9;
    const valueRange = maxValue - minValue;

    // Draw grid lines
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i <= 5; i++) {
        const y = padding + (chartHeight / 5) * i;
        ctx.beginPath();
        ctx.moveTo(padding, y);
        ctx.lineTo(padding + chartWidth, y);
        ctx.stroke();

        // Y-axis labels
        const value = maxValue - (valueRange / 5) * i;
        ctx.fillStyle = '#94a3b8';
        ctx.font = '11px Inter';
        ctx.textAlign = 'right';
        ctx.fillText('$' + Math.round(value), padding - 10, y + 4);
    }

    // Draw area
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(padding, padding + chartHeight);

    data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = padding + chartHeight - ((value - minValue) / valueRange) * chartHeight;

        if (index === 0) {
            ctx.lineTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.lineTo(padding + chartWidth, padding + chartHeight);
    ctx.closePath();
    ctx.fill();

    // Draw line
    ctx.strokeStyle = '#3b82f6';
    ctx.lineWidth = 3;
    ctx.beginPath();

    data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = padding + chartHeight - ((value - minValue) / valueRange) * chartHeight;

        if (index === 0) {
            ctx.moveTo(x, y);
        } else {
            ctx.lineTo(x, y);
        }
    });

    ctx.stroke();

    // Draw points
    data.forEach((value, index) => {
        const x = padding + (chartWidth / (data.length - 1)) * index;
        const y = padding + chartHeight - ((value - minValue) / valueRange) * chartHeight;

        ctx.fillStyle = '#0f172a';
        ctx.beginPath();
        ctx.arc(x, y, 5, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#3b82f6';
        ctx.beginPath();
        ctx.arc(x, y, 3, 0, Math.PI * 2);
        ctx.fill();
    });

    // X-axis labels (show every 5th label)
    ctx.fillStyle = '#94a3b8';
    ctx.font = '11px Inter';
    ctx.textAlign = 'center';
    labels.forEach((label, index) => {
        if (index % 5 === 0 || index === labels.length - 1) {
            const x = padding + (chartWidth / (data.length - 1)) * index;
            ctx.fillText(label, x, padding + chartHeight + 20);
        }
    });
}

function loadCourseDistributionChart() {
    const canvas = document.getElementById('courseDistributionChart');
    if (!canvas) return;

    const ctx = canvas.getContext('2d');

    const courseData = [
        { name: 'Technical', value: 45, color: '#3b82f6' },
        { name: 'Management', value: 25, color: '#10b981' },
        { name: 'Life Sciences', value: 20, color: '#f59e0b' },
        { name: 'Non-Technical', value: 10, color: '#8b5cf6' }
    ];

    drawDoughnutChart(ctx, canvas, courseData);
    createChartLegend(courseData);
}

function drawDoughnutChart(ctx, canvas, data) {
    const width = canvas.width = canvas.offsetWidth * 2;
    const height = canvas.height = canvas.offsetHeight * 2;
    ctx.scale(2, 2);

    const centerX = canvas.offsetWidth / 2;
    const centerY = canvas.offsetHeight / 2;
    const radius = Math.min(centerX, centerY) - 20;
    const innerRadius = radius * 0.6;

    const total = data.reduce((sum, item) => sum + item.value, 0);
    let currentAngle = -Math.PI / 2;

    data.forEach((item, index) => {
        const sliceAngle = (item.value / total) * Math.PI * 2;

        // Draw slice
        ctx.fillStyle = item.color;
        ctx.beginPath();
        ctx.arc(centerX, centerY, radius, currentAngle, currentAngle + sliceAngle);
        ctx.arc(centerX, centerY, innerRadius, currentAngle + sliceAngle, currentAngle, true);
        ctx.closePath();
        ctx.fill();

        // Add subtle shadow
        ctx.shadowColor = 'rgba(0, 0, 0, 0.3)';
        ctx.shadowBlur = 10;
        ctx.shadowOffsetX = 2;
        ctx.shadowOffsetY = 2;
        ctx.fill();
        ctx.shadowColor = 'transparent';

        currentAngle += sliceAngle;
    });

    // Draw center circle
    ctx.fillStyle = '#1e293b';
    ctx.beginPath();
    ctx.arc(centerX, centerY, innerRadius, 0, Math.PI * 2);
    ctx.fill();

    // Draw center text
    ctx.fillStyle = '#f1f5f9';
    ctx.font = 'bold 24px Inter';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(total + '%', centerX, centerY - 10);

    ctx.font = '12px Inter';
    ctx.fillStyle = '#94a3b8';
    ctx.fillText('Total', centerX, centerY + 10);
}

function createChartLegend(data) {
    const legendContainer = document.getElementById('courseLegend');
    if (!legendContainer) return;

    legendContainer.innerHTML = data.map(item => `
        <div class="legend-item">
            <div class="legend-color" style="background: ${item.color}"></div>
            <span class="legend-label">${item.name}</span>
            <span class="legend-value">${item.value}%</span>
        </div>
    `).join('');
}

// ===== ACTIVITY FEED =====
function loadActivity() {
    const activities = [
        {
            icon: '👤',
            type: 'primary',
            title: 'New user registered',
            description: 'Sarah Johnson joined the platform',
            time: '2 minutes ago'
        },
        {
            icon: '✅',
            type: 'success',
            title: 'Course completed',
            description: 'John Doe completed "Advanced JavaScript"',
            time: '15 minutes ago'
        },
        {
            icon: '💰',
            type: 'warning',
            title: 'Payment received',
            description: '$299 payment from Emma Wilson',
            time: '1 hour ago'
        },
        {
            icon: '📚',
            type: 'info',
            title: 'New course published',
            description: 'Machine Learning Fundamentals is now live',
            time: '2 hours ago'
        },
        {
            icon: '⭐',
            type: 'success',
            title: 'New review',
            description: '5-star review for "Python Basics"',
            time: '3 hours ago'
        },
        {
            icon: '🎓',
            type: 'primary',
            title: 'Certificate issued',
            description: 'Michael Brown earned a certificate',
            time: '4 hours ago'
        },
        {
            icon: '📧',
            type: 'info',
            title: 'Email campaign sent',
            description: 'Monthly newsletter sent to 2,847 users',
            time: '5 hours ago'
        },
        {
            icon: '🔔',
            type: 'warning',
            title: 'System update',
            description: 'Platform updated to version 2.5.0',
            time: '6 hours ago'
        }
    ];

    const activityList = document.getElementById('activityList');
    if (!activityList) return;

    activityList.innerHTML = activities.map((activity, index) => `
        <div class="activity-item" style="animation-delay: ${index * 0.1}s">
            <div class="activity-icon ${activity.type}">
                ${activity.icon}
            </div>
            <div class="activity-content">
                <div class="activity-title">${activity.title}</div>
                <div class="activity-description">${activity.description}</div>
                <div class="activity-time">${activity.time}</div>
            </div>
        </div>
    `).join('');
}

function refreshActivity() {
    const activityList = document.getElementById('activityList');
    activityList.style.opacity = '0.5';

    setTimeout(() => {
        loadActivity();
        activityList.style.opacity = '1';
    }, 500);
}

// ===== PERFORMANCE =====
function loadPerformance() {
    const courses = [
        {
            name: 'Advanced JavaScript',
            badge: 'hot',
            enrollments: 1247,
            completion: 89,
            rating: 4.8
        },
        {
            name: 'Python for Data Science',
            badge: 'trending',
            enrollments: 982,
            completion: 76,
            rating: 4.7
        },
        {
            name: 'Machine Learning',
            badge: 'new',
            enrollments: 756,
            completion: 82,
            rating: 4.9
        },
        {
            name: 'Web Development',
            badge: 'hot',
            enrollments: 1456,
            completion: 91,
            rating: 4.6
        },
        {
            name: 'Digital Marketing',
            badge: 'trending',
            enrollments: 634,
            completion: 78,
            rating: 4.5
        }
    ];

    const performanceList = document.getElementById('performanceList');
    if (!performanceList) return;

    performanceList.innerHTML = courses.map(course => `
        <div class="performance-item">
            <div class="performance-header">
                <div class="performance-name">${course.name}</div>
                <div class="performance-badge ${course.badge}">
                    ${course.badge === 'hot' ? '🔥' : course.badge === 'trending' ? '📈' : '✨'} 
                    ${course.badge.toUpperCase()}
                </div>
            </div>
            <div class="performance-stats">
                <span>👥 ${course.enrollments}</span>
                <span>⭐ ${course.rating}</span>
            </div>
            <div class="performance-bar">
                <div class="performance-fill" style="width: ${course.completion}%"></div>
            </div>
        </div>
    `).join('');

    // Animate progress bars
    setTimeout(() => {
        document.querySelectorAll('.performance-fill').forEach(fill => {
            fill.style.width = fill.style.width;
        });
    }, 100);
}

// ===== DASHBOARD INITIALIZATION =====
function initializeDashboard() {
    // Add smooth scroll behavior
    document.documentElement.style.scrollBehavior = 'smooth';

    // Initialize tooltips (if needed)
    initializeTooltips();

    // Add keyboard shortcuts
    setupKeyboardShortcuts();

    // Add resize handler for responsive charts
    window.addEventListener('resize', debounce(() => {
        loadCharts();
    }, 250));
}

function initializeTooltips() {
    // Tooltip functionality can be added here
    const tooltipElements = document.querySelectorAll('[data-tooltip]');
    tooltipElements.forEach(element => {
        element.addEventListener('mouseenter', showTooltip);
        element.addEventListener('mouseleave', hideTooltip);
    });
}

function showTooltip(e) {
    const tooltip = document.createElement('div');
    tooltip.className = 'tooltip';
    tooltip.textContent = e.target.dataset.tooltip;
    document.body.appendChild(tooltip);

    const rect = e.target.getBoundingClientRect();
    tooltip.style.top = rect.top - tooltip.offsetHeight - 10 + 'px';
    tooltip.style.left = rect.left + (rect.width / 2) - (tooltip.offsetWidth / 2) + 'px';
}

function hideTooltip() {
    const tooltip = document.querySelector('.tooltip');
    if (tooltip) {
        tooltip.remove();
    }
}

function setupKeyboardShortcuts() {
    document.addEventListener('keydown', (e) => {
        // Ctrl/Cmd + K for search
        if ((e.ctrlKey || e.metaKey) && e.key === 'k') {
            e.preventDefault();
            document.querySelector('.search-input').focus();
        }

        // Ctrl/Cmd + R for refresh
        if ((e.ctrlKey || e.metaKey) && e.key === 'r') {
            e.preventDefault();
            refreshActivity();
        }
    });
}

// ===== UTILITY FUNCTIONS =====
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

function logout() {
    if (confirm('Are you sure you want to logout?')) {
        // Clear any session data
        localStorage.removeItem('adminSession');
        sessionStorage.removeItem('adminSession');

        // Redirect to login page
        window.location.href = 'login.html';
    }
}

// ===== REAL-TIME UPDATES (Simulated) =====
function startRealTimeUpdates() {
    // Simulate real-time metric updates every 30 seconds
    setInterval(() => {
        updateMetricsRealTime();
    }, 30000);
}

function updateMetricsRealTime() {
    const metrics = document.querySelectorAll('.metric-value');
    metrics.forEach(metric => {
        const currentValue = parseInt(metric.textContent.replace(/,/g, ''));
        const change = Math.floor(Math.random() * 10) - 3; // Random change between -3 and +6
        const newValue = Math.max(0, currentValue + change);

        animateValueChange(metric, currentValue, newValue);
    });
}

function animateValueChange(element, from, to) {
    const duration = 1000;
    const increment = (to - from) / (duration / 16);
    let current = from;

    const update = () => {
        current += increment;
        if ((increment > 0 && current < to) || (increment < 0 && current > to)) {
            element.textContent = Math.floor(current).toLocaleString();
            requestAnimationFrame(update);
        } else {
            element.textContent = to.toLocaleString();
        }
    };

    update();
}

// Start real-time updates
startRealTimeUpdates();

// ===== MODAL FUNCTIONS =====
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scrolling
    }
}

function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scrolling

        // Reset form if exists
        const form = modal.querySelector('form');
        if (form) {
            form.reset();
        }
    }
}

// Close modal on background click
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('modal')) {
        closeModal(e.target.id);
    }
});

// Close modal on Escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
        document.querySelectorAll('.modal.active').forEach(modal => {
            closeModal(modal.id);
        });
    }
});

// ===== QUICK ACTIONS MODAL OPENERS =====
function openAddUserModal() {
    openModal('addUserModal');
}

function openCreateCourseModal() {
    openModal('createCourseModal');
}

function openGenerateReportModal() {
    openModal('generateReportModal');
    // Set default dates
    const today = new Date();
    const thirtyDaysAgo = new Date(today);
    thirtyDaysAgo.setDate(today.getDate() - 30);

    document.getElementById('reportStartDate').valueAsDate = thirtyDaysAgo;
    document.getElementById('reportEndDate').valueAsDate = today;
}

function openSettingsModal() {
    openModal('settingsModal');
}

function openSendEmailModal() {
    openModal('sendEmailModal');
}

// ===== FORM SUBMISSIONS =====
function submitAddUser(event) {
    event.preventDefault();

    const formData = {
        name: document.getElementById('userName').value,
        email: document.getElementById('userEmail').value,
        role: document.getElementById('userRole').value,
        phone: document.getElementById('userPhone').value,
        bio: document.getElementById('userBio').value,
        createdAt: new Date().toISOString()
    };

    // Simulate API call
    console.log('Adding user:', formData);

    // Close modal and show success
    closeModal('addUserModal');
    showToast(`✅ User "${formData.name}" added successfully!`);

    // Update metrics (simulated)
    setTimeout(() => {
        const totalUsers = document.querySelector('.metric-card.primary .metric-value');
        const currentValue = parseInt(totalUsers.textContent.replace(/,/g, ''));
        totalUsers.textContent = (currentValue + 1).toLocaleString();
    }, 500);
}

function submitCreateCourse(event) {
    event.preventDefault();

    const formData = {
        name: document.getElementById('courseName').value,
        category: document.getElementById('courseCategory').value,
        price: document.getElementById('coursePrice').value,
        duration: document.getElementById('courseDuration').value,
        level: document.getElementById('courseLevel').value,
        description: document.getElementById('courseDescription').value,
        createdAt: new Date().toISOString()
    };

    // Simulate API call
    console.log('Creating course:', formData);

    // Close modal and show success
    closeModal('createCourseModal');
    showToast(`📝 Course "${formData.name}" created successfully!`);

    // Add to activity feed
    setTimeout(() => {
        const activityList = document.getElementById('activityList');
        const newActivity = `
            <div class="activity-item" style="animation-delay: 0s">
                <div class="activity-icon success">
                    📚
                </div>
                <div class="activity-content">
                    <div class="activity-title">New course created</div>
                    <div class="activity-description">${formData.name} is now available</div>
                    <div class="activity-time">Just now</div>
                </div>
            </div>
        `;
        activityList.insertAdjacentHTML('afterbegin', newActivity);
    }, 500);
}

function submitGenerateReport(event) {
    event.preventDefault();

    const formData = {
        type: document.getElementById('reportType').value,
        startDate: document.getElementById('reportStartDate').value,
        endDate: document.getElementById('reportEndDate').value,
        format: document.getElementById('reportFormat').value,
        includeCharts: document.getElementById('includeCharts').checked
    };

    // Simulate report generation
    console.log('Generating report:', formData);

    // Close modal and show progress
    closeModal('generateReportModal');
    showToast('📊 Generating report... This may take a moment.');

    // Simulate download after delay
    setTimeout(() => {
        const reportTypes = {
            'users': 'User Analytics',
            'revenue': 'Revenue Report',
            'courses': 'Course Performance',
            'enrollments': 'Enrollment Statistics',
            'completions': 'Completion Rates'
        };

        const reportName = reportTypes[formData.type] || 'Report';
        const fileName = `${reportName.replace(/\s+/g, '_')}_${formData.startDate}_to_${formData.endDate}.${formData.format}`;

        showToast(`✅ Report "${fileName}" generated successfully!`);

        // Simulate file download
        console.log('Downloading:', fileName);
    }, 2000);
}

function submitSettings(event) {
    event.preventDefault();

    const settings = {
        darkMode: document.getElementById('darkMode').checked,
        compactView: document.getElementById('compactView').checked,
        showAnimations: document.getElementById('showAnimations').checked,
        emailNotifications: document.getElementById('emailNotifications').checked,
        pushNotifications: document.getElementById('pushNotifications').checked,
        refreshInterval: document.getElementById('refreshInterval').value
    };

    // Save settings to localStorage
    localStorage.setItem('dashboardSettings', JSON.stringify(settings));
    console.log('Settings saved:', settings);

    // Close modal and show success
    closeModal('settingsModal');
    showToast('⚙️ Settings saved successfully!');

    // Apply settings (example: refresh interval)
    if (settings.refreshInterval !== '0') {
        console.log(`Auto-refresh set to ${settings.refreshInterval} seconds`);
    }
}

function submitSendEmail(event) {
    event.preventDefault();

    const formData = {
        recipients: document.getElementById('emailRecipients').value,
        subject: document.getElementById('emailSubject').value,
        template: document.getElementById('emailTemplate').value,
        message: document.getElementById('emailMessage').value,
        schedule: document.getElementById('scheduleEmail').checked
    };

    // Get recipient count
    const recipientOptions = {
        'all': '2,847',
        'students': '2,527',
        'instructors': '98',
        'admins': '12',
        'active': '1,847',
        'premium': '220'
    };

    const recipientCount = recipientOptions[formData.recipients] || '0';

    // Simulate sending email
    console.log('Sending email:', formData);

    // Close modal and show success
    closeModal('sendEmailModal');

    if (formData.schedule) {
        showToast(`📧 Email scheduled for ${recipientCount} recipients!`);
    } else {
        showToast(`📧 Sending email to ${recipientCount} recipients...`);

        // Simulate completion
        setTimeout(() => {
            showToast(`✅ Email sent successfully to ${recipientCount} users!`);

            // Add to activity feed
            const activityList = document.getElementById('activityList');
            const newActivity = `
                <div class="activity-item" style="animation-delay: 0s">
                    <div class="activity-icon info">
                        📧
                    </div>
                    <div class="activity-content">
                        <div class="activity-title">Email campaign sent</div>
                        <div class="activity-description">"${formData.subject}" sent to ${recipientCount} users</div>
                        <div class="activity-time">Just now</div>
                    </div>
                </div>
            `;
            activityList.insertAdjacentHTML('afterbegin', newActivity);
        }, 2000);
    }
}

// ===== EXPORT DATA FUNCTION =====
function exportData() {
    // Simulate data export
    showToast('💾 Preparing data export...');

    setTimeout(() => {
        // Create sample data
        const exportData = {
            metrics: {
                totalUsers: 2847,
                revenue: 45678,
                enrollments: 1234,
                completions: 892
            },
            exportDate: new Date().toISOString(),
            generatedBy: 'Admin User'
        };

        // Convert to JSON
        const dataStr = JSON.stringify(exportData, null, 2);
        const dataBlob = new Blob([dataStr], { type: 'application/json' });

        // Create download link
        const url = URL.createObjectURL(dataBlob);
        const link = document.createElement('a');
        link.href = url;
        link.download = `dashboard_export_${new Date().toISOString().split('T')[0]}.json`;
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);

        showToast('✅ Data exported successfully!');
    }, 1500);
}

// ===== TOAST NOTIFICATION =====
function showToast(message) {
    const toast = document.getElementById('successToast');
    const toastMessage = document.getElementById('toastMessage');

    toastMessage.textContent = message;
    toast.classList.add('show');

    // Auto-hide after 4 seconds
    setTimeout(() => {
        toast.classList.remove('show');
    }, 4000);
}

// ===== EXPORT FUNCTIONS =====
window.refreshActivity = refreshActivity;
window.logout = logout;
window.openAddUserModal = openAddUserModal;
window.openCreateCourseModal = openCreateCourseModal;
window.openGenerateReportModal = openGenerateReportModal;
window.openSettingsModal = openSettingsModal;
window.openSendEmailModal = openSendEmailModal;
window.closeModal = closeModal;
window.submitAddUser = submitAddUser;
window.submitCreateCourse = submitCreateCourse;
window.submitGenerateReport = submitGenerateReport;
window.submitSettings = submitSettings;
window.submitSendEmail = submitSendEmail;
window.exportData = exportData;
