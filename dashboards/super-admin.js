// ===== SUPER ADMIN DASHBOARD JAVASCRIPT =====

// Sample Data
const dashboardData = {
    users: {
        total: 12847,
        students: 8234,
        employees: 45,
        trainers: 68,
        admins: 12
    },
    revenue: {
        monthly: 4523450,
        pending: 854200,
        refunds: 123450,
        payouts: 1245600
    },
    leads: {
        total: 3456,
        new: 234,
        contacted: 156,
        interested: 89,
        converted: 45,
        lost: 23
    },
    courses: {
        total: 24,
        completions: 4567,
        dropoutRate: 8.5,
        avgRating: 4.7
    }
};

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    loadOverviewData();
    loadUsersData();
    loadCoursesData();
    loadRevenueData();
    loadLeadsData();
    loadEmployeeData();
    initializeCharts();
    loadRecentActivity();
});

// Navigation
function initializeNavigation() {
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.content-section');
    const pageTitle = document.getElementById('pageTitle');
    
    navItems.forEach(item => {
        item.addEventListener('click', (e) => {
            e.preventDefault();
            
            // Remove active class from all items
            navItems.forEach(nav => nav.classList.remove('active'));
            sections.forEach(section => section.classList.remove('active'));
            
            // Add active class to clicked item
            item.classList.add('active');
            
            // Show corresponding section
            const sectionId = item.dataset.section + '-section';
            const section = document.getElementById(sectionId);
            if (section) {
                section.classList.add('active');
                
                // Update page title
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
    // This would typically fetch from an API
    // For now, using sample data
}

// Load Users Data
function loadUsersData() {
    const usersTableBody = document.getElementById('usersTableBody');
    if (!usersTableBody) return;
    
    const sampleUsers = [
        { id: 1, name: 'Rajesh Kumar', role: 'Admin', email: 'rajesh@skillumni.com', phone: '+91 98765 43210', status: 'Active', lastLogin: '2 hours ago' },
        { id: 2, name: 'Priya Sharma', role: 'Employee', email: 'priya@skillumni.com', phone: '+91 98765 43211', status: 'Active', lastLogin: '5 mins ago' },
        { id: 3, name: 'Amit Patel', role: 'Trainer', email: 'amit@skillumni.com', phone: '+91 98765 43212', status: 'Active', lastLogin: '1 day ago' },
        { id: 4, name: 'Sneha Reddy', role: 'Employee', email: 'sneha@skillumni.com', phone: '+91 98765 43213', status: 'Inactive', lastLogin: '3 days ago' },
        { id: 5, name: 'Vikram Singh', role: 'Trainer', email: 'vikram@skillumni.com', phone: '+91 98765 43214', status: 'Active', lastLogin: '30 mins ago' },
    ];
    
    usersTableBody.innerHTML = sampleUsers.map(user => `
        <tr>
            <td><input type="checkbox"></td>
            <td>
                <div style="display: flex; align-items: center; gap: 0.75rem;">
                    <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(user.name)}&background=0ea5e9&color=fff" 
                         alt="${user.name}" 
                         style="width: 36px; height: 36px; border-radius: 50%;">
                    <span style="font-weight: 600; color: var(--text-primary);">${user.name}</span>
                </div>
            </td>
            <td><span class="badge" style="background: rgba(168, 85, 247, 0.2); color: #a855f7;">${user.role}</span></td>
            <td>${user.email}</td>
            <td>${user.phone}</td>
            <td>
                <span class="status-badge ${user.status.toLowerCase()}" style="${user.status === 'Active' ? 'background: rgba(34, 197, 94, 0.2); color: #22c55e;' : 'background: rgba(239, 68, 68, 0.2); color: #ef4444;'}">
                    ${user.status}
                </span>
            </td>
            <td>${user.lastLogin}</td>
            <td>
                <button class="btn-icon" onclick="editUser(${user.id})" title="Edit">✏️</button>
                <button class="btn-icon" onclick="deleteUser(${user.id})" title="Delete">🗑️</button>
            </td>
        </tr>
    `).join('');
}

// Load Courses Data
function loadCoursesData() {
    const coursesGrid = document.getElementById('coursesGrid');
    if (!coursesGrid) return;
    
    const sampleCourses = [
        { id: 1, title: 'Artificial Intelligence', category: 'Technical', students: 456, rating: 4.8, price: '₹49,999' },
        { id: 2, title: 'Full Stack Development', category: 'Technical', students: 678, rating: 4.7, price: '₹39,999' },
        { id: 3, title: 'Data Science', category: 'Technical', students: 534, rating: 4.9, price: '₹44,999' },
        { id: 4, title: 'Digital Marketing', category: 'Management', students: 345, rating: 4.6, price: '₹29,999' },
        { id: 5, title: 'Cloud Computing', category: 'Technical', students: 423, rating: 4.7, price: '₹42,999' },
        { id: 6, title: 'MBA Essentials', category: 'Management', students: 267, rating: 4.5, price: '₹34,999' },
    ];
    
    coursesGrid.innerHTML = sampleCourses.map(course => `
        <div class="course-card">
            <div class="course-image" style="background: linear-gradient(135deg, #0ea5e9 0%, #a855f7 100%); display: flex; align-items: center; justify-content: center; font-size: 3rem;">
                📚
            </div>
            <div class="course-content">
                <h3 class="course-title">${course.title}</h3>
                <div class="course-meta">
                    <span>📂 ${course.category}</span>
                    <span>⭐ ${course.rating}</span>
                </div>
                <div class="course-stats">
                    <div class="course-stat">
                        <div class="course-stat-value">${course.students}</div>
                        <div class="course-stat-label">Students</div>
                    </div>
                    <div class="course-stat">
                        <div class="course-stat-value">${course.price}</div>
                        <div class="course-stat-label">Price</div>
                    </div>
                </div>
                <div style="margin-top: 1rem; display: flex; gap: 0.5rem;">
                    <button class="btn-sm" style="flex: 1; background: var(--gradient-primary); color: white; border: none;">Edit</button>
                    <button class="btn-sm" style="background: rgba(239, 68, 68, 0.1); color: #ef4444; border: 1px solid rgba(239, 68, 68, 0.3);">Delete</button>
                </div>
            </div>
        </div>
    `).join('');
}

// Load Revenue Data
function loadRevenueData() {
    const transactionsTableBody = document.getElementById('transactionsTableBody');
    if (!transactionsTableBody) return;
    
    const sampleTransactions = [
        { id: 'TXN001', student: 'Rahul Verma', course: 'AI & ML', amount: '₹49,999', status: 'Completed', date: '2025-12-20' },
        { id: 'TXN002', student: 'Anita Desai', course: 'Full Stack', amount: '₹39,999', status: 'Pending', date: '2025-12-21' },
        { id: 'TXN003', student: 'Karan Mehta', course: 'Data Science', amount: '₹44,999', status: 'Completed', date: '2025-12-22' },
        { id: 'TXN004', student: 'Pooja Nair', course: 'Digital Marketing', amount: '₹29,999', status: 'Failed', date: '2025-12-22' },
        { id: 'TXN005', student: 'Sanjay Gupta', course: 'Cloud Computing', amount: '₹42,999', status: 'Completed', date: '2025-12-23' },
    ];
    
    transactionsTableBody.innerHTML = sampleTransactions.map(txn => `
        <tr>
            <td style="font-family: monospace; color: var(--accent-primary);">${txn.id}</td>
            <td style="font-weight: 600; color: var(--text-primary);">${txn.student}</td>
            <td>${txn.course}</td>
            <td style="font-weight: 700; color: var(--accent-success);">${txn.amount}</td>
            <td>
                <span class="badge" style="${
                    txn.status === 'Completed' ? 'background: rgba(34, 197, 94, 0.2); color: #22c55e;' :
                    txn.status === 'Pending' ? 'background: rgba(245, 158, 11, 0.2); color: #f59e0b;' :
                    'background: rgba(239, 68, 68, 0.2); color: #ef4444;'
                }">
                    ${txn.status}
                </span>
            </td>
            <td>${txn.date}</td>
            <td>
                <button class="btn-icon" title="View Details">👁️</button>
                <button class="btn-icon" title="Download Invoice">📥</button>
            </td>
        </tr>
    `).join('');
}

// Load Leads Data
function loadLeadsData() {
    const stages = ['newLeads', 'contactedLeads', 'interestedLeads', 'convertedLeads', 'lostLeads'];
    const sampleLeads = {
        newLeads: [
            { name: 'Arjun Kapoor', course: 'AI & ML', source: 'Website', priority: 'High' },
            { name: 'Divya Iyer', course: 'Full Stack', source: 'Referral', priority: 'Medium' },
        ],
        contactedLeads: [
            { name: 'Rohit Sharma', course: 'Data Science', source: 'Facebook', priority: 'High' },
        ],
        interestedLeads: [
            { name: 'Neha Agarwal', course: 'Digital Marketing', source: 'Google Ads', priority: 'Medium' },
        ],
        convertedLeads: [
            { name: 'Varun Dhawan', course: 'Cloud Computing', source: 'LinkedIn', priority: 'High' },
        ],
        lostLeads: [
            { name: 'Isha Malhotra', course: 'MBA Essentials', source: 'Instagram', priority: 'Low' },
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
                <div style="font-size: 0.85rem; color: var(--text-muted);">📍 ${lead.source}</div>
                <div style="margin-top: 0.5rem;">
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

// Load Employee Data
function loadEmployeeData() {
    const leaderboardList = document.getElementById('leaderboardList');
    if (!leaderboardList) return;
    
    const topPerformers = [
        { rank: 1, name: 'Priya Sharma', conversions: 45, calls: 234, followUps: 156 },
        { rank: 2, name: 'Rahul Verma', conversions: 42, calls: 221, followUps: 148 },
        { rank: 3, name: 'Sneha Reddy', conversions: 38, calls: 198, followUps: 132 },
        { rank: 4, name: 'Amit Patel', conversions: 35, calls: 187, followUps: 125 },
        { rank: 5, name: 'Vikram Singh', conversions: 32, calls: 176, followUps: 118 },
    ];
    
    leaderboardList.innerHTML = topPerformers.map(performer => `
        <div class="leaderboard-item">
            <div class="rank ${performer.rank === 1 ? 'gold' : performer.rank === 2 ? 'silver' : performer.rank === 3 ? 'bronze' : ''}" 
                 style="${performer.rank > 3 ? 'background: var(--secondary-bg); color: var(--text-primary);' : ''}">
                ${performer.rank}
            </div>
            <img src="https://ui-avatars.com/api/?name=${encodeURIComponent(performer.name)}&background=0ea5e9&color=fff" 
                 alt="${performer.name}" 
                 style="width: 40px; height: 40px; border-radius: 50%;">
            <div style="flex: 1;">
                <div style="font-weight: 600; color: var(--text-primary);">${performer.name}</div>
                <div style="font-size: 0.85rem; color: var(--text-muted);">
                    ${performer.conversions} conversions • ${performer.calls} calls
                </div>
            </div>
            <div style="text-align: right;">
                <div style="font-weight: 700; font-size: 1.5rem; color: var(--accent-success);">${performer.conversions}</div>
                <div style="font-size: 0.75rem; color: var(--text-muted);">Conversions</div>
            </div>
        </div>
    `).join('');
}

// Initialize Charts
function initializeCharts() {
    // Revenue Chart
    const revenueCtx = document.getElementById('revenueChart');
    if (revenueCtx) {
        new Chart(revenueCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'],
                datasets: [{
                    label: 'Revenue (₹ Lakhs)',
                    data: [28, 32, 35, 38, 42, 45, 48, 52, 49, 51, 47, 45],
                    borderColor: '#0ea5e9',
                    backgroundColor: 'rgba(14, 165, 233, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: false,
                plugins: {
                    legend: {
                        labels: { color: '#f8fafc' }
                    }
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
    
    // Lead Source Chart
    const leadSourceCtx = document.getElementById('leadSourceChart');
    if (leadSourceCtx) {
        new Chart(leadSourceCtx, {
            type: 'doughnut',
            data: {
                labels: ['Website', 'Referral', 'Facebook', 'Google Ads', 'LinkedIn', 'Instagram'],
                datasets: [{
                    data: [35, 25, 15, 12, 8, 5],
                    backgroundColor: [
                        '#0ea5e9',
                        '#a855f7',
                        '#22c55e',
                        '#f59e0b',
                        '#ef4444',
                        '#06b6d4'
                    ]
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
}

// Load Recent Activity
function loadRecentActivity() {
    const activityList = document.getElementById('activityList');
    if (!activityList) return;
    
    const activities = [
        { icon: '👤', title: 'New user registered', description: 'Rahul Verma joined as a student', time: '5 mins ago', iconBg: 'rgba(34, 197, 94, 0.2)' },
        { icon: '💰', title: 'Payment received', description: '₹49,999 from Anita Desai', time: '15 mins ago', iconBg: 'rgba(14, 165, 233, 0.2)' },
        { icon: '📚', title: 'Course updated', description: 'AI & ML course content revised', time: '1 hour ago', iconBg: 'rgba(168, 85, 247, 0.2)' },
        { icon: '🎯', title: 'Lead converted', description: 'Karan Mehta enrolled in Data Science', time: '2 hours ago', iconBg: 'rgba(245, 158, 11, 0.2)' },
        { icon: '⚠️', title: 'Refund requested', description: 'Pooja Nair requested refund', time: '3 hours ago', iconBg: 'rgba(239, 68, 68, 0.2)' },
    ];
    
    activityList.innerHTML = activities.map(activity => `
        <div class="activity-item">
            <div class="activity-icon" style="background: ${activity.iconBg};">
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

// Modal Functions
function openCreateUserModal() {
    const modal = document.getElementById('createUserModal');
    if (modal) {
        modal.classList.add('active');
        document.body.style.overflow = 'hidden'; // Prevent background scroll
    }
}

function closeCreateUserModal() {
    const modal = document.getElementById('createUserModal');
    if (modal) {
        modal.classList.remove('active');
        document.body.style.overflow = ''; // Restore scroll
        document.getElementById('createUserForm').reset();
        // Hide all role-specific fields
        document.getElementById('roleSpecificFields').style.display = 'none';
        document.getElementById('adminEmployeeFields').style.display = 'none';
        document.getElementById('trainerFields').style.display = 'none';
        document.getElementById('studentFields').style.display = 'none';
    }
}

function handleRoleChange(role) {
    const roleSpecificFields = document.getElementById('roleSpecificFields');
    const adminEmployeeFields = document.getElementById('adminEmployeeFields');
    const trainerFields = document.getElementById('trainerFields');
    const studentFields = document.getElementById('studentFields');
    
    // Hide all role-specific fields first
    adminEmployeeFields.style.display = 'none';
    trainerFields.style.display = 'none';
    studentFields.style.display = 'none';
    
    // Show relevant fields based on role
    if (role === 'admin' || role === 'employee') {
        roleSpecificFields.style.display = 'block';
        adminEmployeeFields.style.display = 'block';
    } else if (role === 'trainer') {
        roleSpecificFields.style.display = 'block';
        trainerFields.style.display = 'block';
    } else if (role === 'student') {
        roleSpecificFields.style.display = 'block';
        studentFields.style.display = 'block';
    } else {
        roleSpecificFields.style.display = 'none';
    }
}

function handleCreateUser(event) {
    event.preventDefault();
    
    // Get form data
    const formData = new FormData(event.target);
    const userData = {
        name: formData.get('userName'),
        email: formData.get('userEmail'),
        phone: formData.get('userPhone'),
        role: formData.get('userRole'),
        username: formData.get('userUsername'),
        password: formData.get('userPassword'),
        status: formData.get('userStatus'),
        sendWelcomeEmail: formData.get('sendWelcomeEmail') === 'on',
        permissions: formData.getAll('permissions'),
        createdAt: new Date().toISOString()
    };
    
    // Add role-specific data
    if (userData.role === 'admin' || userData.role === 'employee') {
        userData.department = formData.get('userDepartment');
        userData.manager = formData.get('userManager');
    } else if (userData.role === 'trainer') {
        userData.expertise = formData.get('trainerExpertise');
        userData.experience = formData.get('trainerExperience');
    } else if (userData.role === 'student') {
        userData.course = formData.get('studentCourse');
        userData.batch = formData.get('studentBatch');
    }
    
    // Validate password strength
    const password = userData.password;
    const passwordRegex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
    
    if (!passwordRegex.test(password)) {
        showToast('Password must be at least 8 characters with uppercase, lowercase, and number', 'error');
        return;
    }
    
    // In a real application, this would send data to the server
    console.log('Creating user:', userData);
    
    // Simulate API call
    setTimeout(() => {
        // Show success message
        showToast(`User "${userData.name}" created successfully!`, 'success');
        
        // Close modal
        closeCreateUserModal();
        
        // Reload users table (in real app, this would fetch from server)
        loadUsersData();
        
        // Send welcome email if checked
        if (userData.sendWelcomeEmail) {
            setTimeout(() => {
                showToast(`Welcome email sent to ${userData.email}`, 'info');
            }, 1000);
        }
    }, 500);
}

function openCreateCourseModal() {
    showToast('Create Course Modal - Coming soon!', 'info');
}

function editUser(userId) {
    // Find the user data (in a real app, this would fetch from server)
    const sampleUsers = [
        { id: 1, name: 'Rajesh Kumar', role: 'Admin', email: 'rajesh@skillumni.com', phone: '+91 98765 43210', status: 'Active', username: 'rajesh' },
        { id: 2, name: 'Priya Sharma', role: 'Employee', email: 'priya@skillumni.com', phone: '+91 98765 43211', status: 'Active', username: 'priya' },
        { id: 3, name: 'Amit Patel', role: 'Trainer', email: 'amit@skillumni.com', phone: '+91 98765 43212', status: 'Active', username: 'amit' },
        { id: 4, name: 'Sneha Reddy', role: 'Employee', email: 'sneha@skillumni.com', phone: '+91 98765 43213', status: 'Inactive', username: 'sneha' },
        { id: 5, name: 'Vikram Singh', role: 'Trainer', email: 'vikram@skillumni.com', phone: '+91 98765 43214', status: 'Active', username: 'vikram' },
    ];
    
    const user = sampleUsers.find(u => u.id === userId);
    if (!user) {
        showToast('User not found', 'error');
        return;
    }
    
    // Create edit modal
    const modal = document.createElement('div');
    modal.className = 'modal active';
    modal.id = 'editUserModal';
    modal.innerHTML = `
        <div class="modal-overlay" onclick="closeEditUserModal()"></div>
        <div class="modal-content">
            <div class="modal-header">
                <h2>✏️ Edit User</h2>
                <button class="modal-close" onclick="closeEditUserModal()">✕</button>
            </div>
            <form id="editUserForm" onsubmit="handleEditUser(event, ${userId})">
                <div class="modal-body">
                    <div class="form-section">
                        <h3 class="form-section-title">Personal Information</h3>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="editUserName">Full Name *</label>
                                <input type="text" id="editUserName" name="userName" class="form-input" value="${user.name}" required>
                            </div>
                            <div class="form-group">
                                <label for="editUserEmail">Email Address *</label>
                                <input type="email" id="editUserEmail" name="userEmail" class="form-input" value="${user.email}" required>
                            </div>
                        </div>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="editUserPhone">Phone Number *</label>
                                <input type="tel" id="editUserPhone" name="userPhone" class="form-input" value="${user.phone}" required>
                            </div>
                            <div class="form-group">
                                <label for="editUserRole">Role *</label>
                                <select id="editUserRole" name="userRole" class="form-input" required>
                                    <option value="super-admin" ${user.role === 'Super Admin' ? 'selected' : ''}>Super Admin</option>
                                    <option value="admin" ${user.role === 'Admin' ? 'selected' : ''}>Admin</option>
                                    <option value="employee" ${user.role === 'Employee' ? 'selected' : ''}>Employee</option>
                                    <option value="trainer" ${user.role === 'Trainer' ? 'selected' : ''}>Trainer</option>
                                    <option value="student" ${user.role === 'Student' ? 'selected' : ''}>Student</option>
                                </select>
                            </div>
                        </div>
                    </div>
                    
                    <div class="form-section">
                        <h3 class="form-section-title">Account Status</h3>
                        <div class="form-row">
                            <div class="form-group">
                                <label for="editUserStatus">Status *</label>
                                <select id="editUserStatus" name="userStatus" class="form-input" required>
                                    <option value="active" ${user.status === 'Active' ? 'selected' : ''}>Active</option>
                                    <option value="inactive" ${user.status === 'Inactive' ? 'selected' : ''}>Inactive</option>
                                    <option value="suspended">Suspended</option>
                                </select>
                            </div>
                            <div class="form-group">
                                <label for="editUserUsername">Username *</label>
                                <input type="text" id="editUserUsername" name="userUsername" class="form-input" value="${user.username}" required>
                            </div>
                        </div>
                    </div>
                </div>
                <div class="modal-footer">
                    <button type="button" class="btn-secondary" onclick="closeEditUserModal()">Cancel</button>
                    <button type="submit" class="btn-primary">
                        <span>💾</span> Save Changes
                    </button>
                </div>
            </form>
        </div>
    `;
    
    document.body.appendChild(modal);
    document.body.style.overflow = 'hidden';
}

function closeEditUserModal() {
    const modal = document.getElementById('editUserModal');
    if (modal) {
        modal.remove();
        document.body.style.overflow = '';
    }
}

function handleEditUser(event, userId) {
    event.preventDefault();
    
    const formData = new FormData(event.target);
    const userData = {
        id: userId,
        name: formData.get('userName'),
        email: formData.get('userEmail'),
        phone: formData.get('userPhone'),
        role: formData.get('userRole'),
        status: formData.get('userStatus'),
        username: formData.get('userUsername'),
        updatedAt: new Date().toISOString()
    };
    
    // In a real application, this would send data to the server
    console.log('Updating user:', userData);
    
    // Simulate API call
    setTimeout(() => {
        showToast(`User "${userData.name}" updated successfully!`, 'success');
        closeEditUserModal();
        loadUsersData(); // Reload the table
    }, 500);
}

function deleteUser(userId) {
    confirmDialog(
        'Are you sure you want to delete this user? This action cannot be undone.',
        () => {
            // Simulate deletion
            console.log('Deleting user:', userId);
            
            setTimeout(() => {
                showToast('User deleted successfully', 'success');
                loadUsersData(); // Reload the table
            }, 300);
        }
    );
}

// Logout Function
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('adminSession');
        sessionStorage.removeItem('adminSession');
        window.location.href = '../login.html';
    }
}
