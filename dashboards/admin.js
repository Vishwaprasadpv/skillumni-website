// ===== ADMIN DASHBOARD JAVASCRIPT =====

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    loadOverviewData();
    loadLeadsData();
    loadEmployeesData();
    loadCoursesData();
    initializeCharts();
});

// Navigation
function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');
    const pageTitle = document.getElementById('pageTitle');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            
            item.classList.add('active');
            
            const sectionId = item.dataset.section + '-section';
            const section = document.getElementById(sectionId);
            if (section) {
                section.classList.add('active');
                const title = item.querySelector('.text').textContent;
                pageTitle.textContent = title;
            }
        });
    });
    
    // Sidebar toggle
    const sidebarToggle = document.getElementById('sidebarToggle');
    const sidebar = document.getElementById('sidebar');
    const mobileMenuBtn = document.getElementById('mobileMenuBtn');
    
    if (sidebarToggle) {
        sidebarToggle.addEventListener('click', () => {
            sidebar.classList.toggle('collapsed');
        });
    }
    
    if (mobileMenuBtn) {
        mobileMenuBtn.addEventListener('click', () => {
            sidebar.classList.toggle('mobile-open');
        });
    }
}

// Load Overview Data
function loadOverviewData() {
    loadTeamPerformance();
    loadRecentActivity();
}

// Load Team Performance
function loadTeamPerformance() {
    const grid = document.getElementById('teamPerformanceGrid');
    if (!grid) return;
    
    const teamData = [
        { name: 'Priya Sharma', calls: 28, conversions: 5, avatar: 'Priya+Sharma' },
        { name: 'Rahul Verma', calls: 24, conversions: 4, avatar: 'Rahul+Verma' },
        { name: 'Sneha Reddy', calls: 22, conversions: 3, avatar: 'Sneha+Reddy' },
        { name: 'Amit Patel', calls: 19, conversions: 3, avatar: 'Amit+Patel' },
    ];
    
    grid.innerHTML = teamData.map(emp => `
        <div class="performance-card">
            <img src="https://ui-avatars.com/api/?name=${emp.avatar}&background=0ea5e9&color=fff" 
                 alt="${emp.name}" class="performance-avatar">
            <div class="performance-info">
                <div class="performance-name">${emp.name}</div>
                <div class="performance-stats">${emp.calls} calls • ${emp.conversions} conversions</div>
            </div>
            <div class="performance-badge">${emp.conversions}</div>
        </div>
    `).join('');
}

// Load Recent Activity
function loadRecentActivity() {
    const list = document.getElementById('activityList');
    if (!list) return;
    
    const activities = [
        { icon: '✅', title: 'Lead Converted', description: 'Priya converted Rahul Kumar', time: '5 mins ago', bg: 'rgba(34, 197, 94, 0.2)' },
        { icon: '📞', title: 'Call Completed', description: 'Amit called Anita Desai', time: '12 mins ago', bg: 'rgba(14, 165, 233, 0.2)' },
        { icon: '👤', title: 'Lead Assigned', description: 'New lead assigned to Sneha', time: '25 mins ago', bg: 'rgba(168, 85, 247, 0.2)' },
        { icon: '💬', title: 'Follow-up Sent', description: 'WhatsApp sent to Karan Mehta', time: '45 mins ago', bg: 'rgba(245, 158, 11, 0.2)' },
    ];
    
    list.innerHTML = activities.map(activity => `
        <div class="activity-item">
            <div class="activity-icon" style="background: ${activity.bg};">
                ${activity.icon}
            </div>
            <div class="activity-content">
                <div class="activity-title">${activity.title}</div>
                <div class="activity-description">${activity.description}</div>
            </div>
            <div class="activity-time">${activity.time}</div>
        </div>
    `).join('');
}

// Load Leads Data
function loadLeadsData() {
    const stages = ['newLeads', 'contactedLeads', 'interestedLeads', 'convertedLeads', 'lostLeads'];
    const sampleLeads = {
        newLeads: [
            { name: 'Arjun Kapoor', course: 'AI & ML', source: 'Website', priority: 'High', assigned: 'Unassigned' },
            { name: 'Divya Iyer', course: 'Full Stack', source: 'Referral', priority: 'Medium', assigned: 'Unassigned' },
            { name: 'Rohan Shah', course: 'Data Science', source: 'Facebook', priority: 'High', assigned: 'Unassigned' },
        ],
        contactedLeads: [
            { name: 'Rohit Sharma', course: 'Data Science', source: 'Facebook', priority: 'High', assigned: 'Priya' },
            { name: 'Meera Nair', course: 'Cloud Computing', source: 'Google', priority: 'Medium', assigned: 'Amit' },
        ],
        interestedLeads: [
            { name: 'Neha Agarwal', course: 'Digital Marketing', source: 'Google Ads', priority: 'Medium', assigned: 'Sneha' },
            { name: 'Vikram Singh', course: 'MBA Essentials', source: 'LinkedIn', priority: 'High', assigned: 'Rahul' },
        ],
        convertedLeads: [
            { name: 'Varun Dhawan', course: 'Cloud Computing', source: 'LinkedIn', priority: 'High', assigned: 'Priya' },
            { name: 'Ananya Reddy', course: 'AI & ML', source: 'Website', priority: 'High', assigned: 'Amit' },
        ],
        lostLeads: [
            { name: 'Isha Malhotra', course: 'MBA Essentials', source: 'Instagram', priority: 'Low', assigned: 'Sneha' },
        ]
    };
    
    stages.forEach(stageId => {
        const stageElement = document.getElementById(stageId);
        if (!stageElement) return;
        
        const leads = sampleLeads[stageId] || [];
        stageElement.innerHTML = leads.map(lead => `
            <div class="lead-card">
                <div style="font-weight: 600; color: var(--text-primary); margin-bottom: 0.5rem;">${lead.name}</div>
                <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.25rem;">📚 ${lead.course}</div>
                <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.25rem;">📍 ${lead.source}</div>
                <div style="font-size: 0.85rem; color: var(--text-muted); margin-bottom: 0.5rem;">👤 ${lead.assigned}</div>
                <div>
                    <span class="badge" style="${
                        lead.priority === 'High' ? 'background: rgba(239, 68, 68, 0.2); color: #ef4444;' :
                        lead.priority === 'Medium' ? 'background: rgba(245, 158, 11, 0.2); color: #f59e0b;' :
                        'background: rgba(148, 163, 184, 0.2); color: #94a3b8;'
                    }">
                        ${lead.priority}
                    </span>
                </div>
            </div>
        `).join('');
    });
}

// Load Employees Data
function loadEmployeesData() {
    const tbody = document.getElementById('employeesTableBody');
    if (!tbody) return;
    
    const employees = [
        { name: 'Priya Sharma', status: 'Active', leads: 18, calls: 28, conversions: 5, performance: 92 },
        { name: 'Rahul Verma', status: 'Active', leads: 16, calls: 24, conversions: 4, performance: 88 },
        { name: 'Sneha Reddy', status: 'Active', leads: 15, calls: 22, conversions: 3, performance: 85 },
        { name: 'Amit Patel', status: 'Active', leads: 14, calls: 19, conversions: 3, performance: 82 },
        { name: 'Vikram Singh', status: 'Inactive', leads: 12, calls: 15, conversions: 2, performance: 75 },
    ];
    
    tbody.innerHTML = employees.map(emp => `
        <tr>
            <td>
                <div style="display: flex; align-items: center; gap: 0.75rem;">
                    <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(emp.name)}&background=0ea5e9&color=fff" 
                         alt="${emp.name}" 
                         style="width: 36px; height: 36px; border-radius: 50%;">
                    <span style="font-weight: 600; color: var(--text-primary);">${emp.name}</span>
                </div>
            </td>
            <td>
                <span class="status-badge ${emp.status.toLowerCase()}" style="${
                    emp.status === 'Active' ? 
                    'background: rgba(34, 197, 94, 0.2); color: #22c55e;' : 
                    'background: rgba(239, 68, 68, 0.2); color: #ef4444;'
                }">
                    ${emp.status}
                </span>
            </td>
            <td>${emp.leads}/20</td>
            <td>${emp.calls}</td>
            <td style="font-weight: 700; color: var(--accent-success);">${emp.conversions}</td>
            <td>
                <div style="display: flex; align-items: center; gap: 0.5rem;">
                    <div class="progress-bar" style="flex: 1; max-width: 100px;">
                        <div class="progress-fill ${emp.performance >= 85 ? 'success' : 'warning'}" 
                             style="width: ${emp.performance}%"></div>
                    </div>
                    <span style="font-weight: 600; color: var(--text-primary);">${emp.performance}%</span>
                </div>
            </td>
            <td>
                <button class="btn-icon" onclick="viewEmployeeDetails('${emp.name}')" title="View Details">👁️</button>
                <button class="btn-icon" onclick="assignLeads('${emp.name}')" title="Assign Leads">➕</button>
            </td>
        </tr>
    `).join('');
}

// Load Courses Data
function loadCoursesData() {
    const grid = document.getElementById('coursesGrid');
    if (!grid) return;
    
    const courses = [
        { title: 'Artificial Intelligence', price: '₹49,999', students: 456, discount: '10%' },
        { title: 'Full Stack Development', price: '₹39,999', students: 678, discount: '15%' },
        { title: 'Data Science', price: '₹44,999', students: 534, discount: '10%' },
        { title: 'Digital Marketing', price: '₹29,999', students: 345, discount: '20%' },
        { title: 'Cloud Computing', price: '₹42,999', students: 423, discount: '10%' },
        { title: 'MBA Essentials', price: '₹34,999', students: 267, discount: '15%' },
    ];
    
    grid.innerHTML = courses.map(course => `
        <div class="course-card">
            <div class="course-image" style="background: linear-gradient(135deg, #0ea5e9 0%, #a855f7 100%); display: flex; align-items: center; justify-content: center; font-size: 3rem; height: 150px;">
                📚
            </div>
            <div class="course-content">
                <h3 class="course-title">${course.title}</h3>
                <div class="course-meta">
                    <span>👥 ${course.students} students</span>
                    <span>💰 ${course.price}</span>
                </div>
                <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--glass-border);">
                    <div style="display: flex; justify-content: space-between; align-items: center; margin-bottom: 0.5rem;">
                        <span style="color: var(--text-secondary);">Discount Available</span>
                        <span style="color: var(--accent-success); font-weight: 700;">${course.discount} OFF</span>
                    </div>
                    <button class="btn-sm" style="width: 100%; background: var(--gradient-primary); color: white; border: none;" 
                            onclick="enrollStudent('${course.title}')">
                        Enroll Student
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Initialize Charts
function initializeCharts() {
    // Lead Source Chart
    const leadSourceCtx = document.getElementById('leadSourceChart');
    if (leadSourceCtx) {
        new Chart(leadSourceCtx, {
            type: 'doughnut',
            data: {
                labels: ['Website', 'Referral', 'Facebook', 'Google Ads', 'LinkedIn', 'Instagram'],
                datasets: [{
                    data: [35, 25, 15, 12, 8, 5],
                    backgroundColor: ['#0ea5e9', '#a855f7', '#22c55e', '#f59e0b', '#ef4444', '#06b6d4']
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        position: 'bottom',
                        labels: { color: '#f8fafc', padding: 15 }
                    }
                }
            }
        });
    }
    
    // Conversion Trend Chart
    const conversionCtx = document.getElementById('conversionTrendChart');
    if (conversionCtx) {
        new Chart(conversionCtx, {
            type: 'line',
            data: {
                labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
                datasets: [{
                    label: 'Conversions',
                    data: [12, 15, 18, 14, 20, 23, 19],
                    borderColor: '#22c55e',
                    backgroundColor: 'rgba(34, 197, 94, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: { labels: { color: '#f8fafc' } }
                },
                scales: {
                    y: {
                        ticks: { color: '#94a3b8' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' }
                    },
                    x: {
                        ticks: { color: '#94a3b8' },
                        grid: { color: 'rgba(255, 255, 255, 0.1)' }
                    }
                }
            }
        });
    }
}

// Modal Functions
function openAddLeadModal() {
    showToast('Add Lead Modal - To be implemented', 'info');
}

function openEnrollStudentModal() {
    showToast('Enroll Student Modal - To be implemented', 'info');
}

function viewEmployeeDetails(name) {
    showToast(`Viewing details for ${name}`, 'info');
}

function assignLeads(name) {
    showToast(`Assigning leads to ${name}`, 'info');
}

function enrollStudent(course) {
    showToast(`Enrolling student in ${course}`, 'info');
}

// Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('adminSession');
        sessionStorage.removeItem('adminSession');
        window.location.href = '../login.html';
    }
}
