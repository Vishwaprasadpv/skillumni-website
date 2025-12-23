// ===== EMPLOYEE DASHBOARD JAVASCRIPT =====

// Initialize Dashboard
document.addEventListener('DOMContentLoaded', () => {
    initializeNavigation();
    updateDateTime();
    loadDashboardData();
    loadLeadsData();
    loadEnrollmentsData();
    loadActivityData();
    loadTicketsData();
    
    // Update time every minute
    setInterval(updateDateTime, 60000);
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

// Update Date and Time
function updateDateTime() {
    const now = new Date();
    
    // Update date display
    const dateDisplay = document.getElementById('dateDisplay');
    if (dateDisplay) {
        const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        dateDisplay.textContent = now.toLocaleDateString('en-US', options);
    }
    
    // Update time display
    const timeDisplay = document.getElementById('currentTime');
    if (timeDisplay) {
        const timeOptions = { hour: '2-digit', minute: '2-digit' };
        timeDisplay.textContent = now.toLocaleTimeString('en-US', timeOptions);
    }
}

// Load Dashboard Data
function loadDashboardData() {
    loadReminders();
}

// Load Reminders
function loadReminders() {
    const list = document.getElementById('remindersList');
    if (!list) return;
    
    const reminders = [
        { name: 'Rahul Kumar', course: 'AI & ML', time: '2:00 PM', priority: 'High' },
        { name: 'Anita Desai', course: 'Full Stack', time: '3:30 PM', priority: 'Medium' },
        { name: 'Karan Mehta', course: 'Data Science', time: '4:15 PM', priority: 'High' },
        { name: 'Pooja Nair', course: 'Digital Marketing', time: '5:00 PM', priority: 'Low' },
        { name: 'Sanjay Gupta', course: 'Cloud Computing', time: '5:45 PM', priority: 'Medium' },
    ];
    
    list.innerHTML = reminders.map(reminder => `
        <div class="reminder-item">
            <div class="reminder-info">
                <div class="reminder-name">${reminder.name}</div>
                <div class="reminder-course">📚 ${reminder.course}</div>
            </div>
            <div class="reminder-time">${reminder.time}</div>
            <div class="reminder-actions">
                <button class="btn-icon" onclick="callLead('${reminder.name}')" title="Call">📞</button>
                <button class="btn-icon" onclick="whatsappLead('${reminder.name}')" title="WhatsApp">💬</button>
            </div>
        </div>
    `).join('');
}

// Load Leads Data
function loadLeadsData() {
    const grid = document.getElementById('leadsGrid');
    if (!grid) return;
    
    const leads = [
        { name: 'Rahul Kumar', course: 'AI & ML', source: 'Website', phone: '+91 98765 43210', status: 'New', priority: 'High', notes: 'Interested in weekend batch' },
        { name: 'Anita Desai', course: 'Full Stack Development', source: 'Referral', phone: '+91 98765 43211', status: 'Contacted', priority: 'Medium', notes: 'Wants to know about EMI options' },
        { name: 'Karan Mehta', course: 'Data Science', source: 'Facebook', phone: '+91 98765 43212', status: 'Interested', priority: 'High', notes: 'Ready to enroll, waiting for batch dates' },
        { name: 'Pooja Nair', course: 'Digital Marketing', source: 'Google Ads', phone: '+91 98765 43213', status: 'New', priority: 'Low', notes: 'Wants more information' },
        { name: 'Sanjay Gupta', course: 'Cloud Computing', source: 'LinkedIn', phone: '+91 98765 43214', status: 'Contacted', priority: 'Medium', notes: 'Comparing with other institutes' },
        { name: 'Priya Sharma', course: 'MBA Essentials', source: 'Instagram', phone: '+91 98765 43215', status: 'New', priority: 'High', notes: 'Corporate training inquiry' },
    ];
    
    grid.innerHTML = leads.map(lead => `
        <div class="lead-card-detailed">
            <div class="lead-header">
                <div>
                    <div class="lead-name">${lead.name}</div>
                    <span class="badge" style="${
                        lead.priority === 'High' ? 'background: rgba(239, 68, 68, 0.2); color: #ef4444;' :
                        lead.priority === 'Medium' ? 'background: rgba(245, 158, 11, 0.2); color: #f59e0b;' :
                        'background: rgba(148, 163, 184, 0.2); color: #94a3b8;'
                    }">
                        ${lead.priority}
                    </span>
                </div>
                <span class="badge" style="background: rgba(14, 165, 233, 0.2); color: #0ea5e9;">
                    ${lead.status}
                </span>
            </div>
            <div class="lead-details">
                <div class="lead-detail-item">
                    <span>📚</span>
                    <span>${lead.course}</span>
                </div>
                <div class="lead-detail-item">
                    <span>📍</span>
                    <span>${lead.source}</span>
                </div>
                <div class="lead-detail-item">
                    <span>📞</span>
                    <span>${lead.phone}</span>
                </div>
                <div class="lead-detail-item">
                    <span>📝</span>
                    <span>${lead.notes}</span>
                </div>
            </div>
            <div class="lead-actions">
                <button class="action-btn-icon" onclick="callLead('${lead.name}')">
                    <span>📞</span>
                    <span>Call</span>
                </button>
                <button class="action-btn-icon" onclick="whatsappLead('${lead.name}')">
                    <span>💬</span>
                    <span>WhatsApp</span>
                </button>
                <button class="action-btn-icon" onclick="emailLead('${lead.name}')">
                    <span>📧</span>
                    <span>Email</span>
                </button>
            </div>
            <div style="margin-top: 1rem; padding-top: 1rem; border-top: 1px solid var(--glass-border);">
                <select class="form-input" onchange="updateLeadStatus('${lead.name}', this.value)" style="width: 100%; padding: 0.5rem;">
                    <option value="New" ${lead.status === 'New' ? 'selected' : ''}>New</option>
                    <option value="Contacted" ${lead.status === 'Contacted' ? 'selected' : ''}>Contacted</option>
                    <option value="Interested" ${lead.status === 'Interested' ? 'selected' : ''}>Interested</option>
                    <option value="Converted" ${lead.status === 'Converted' ? 'selected' : ''}>Converted</option>
                    <option value="Lost" ${lead.status === 'Lost' ? 'selected' : ''}>Lost</option>
                </select>
            </div>
        </div>
    `).join('');
}

// Load Enrollments Data
function loadEnrollmentsData() {
    const list = document.getElementById('enrollmentsList');
    if (!list) return;
    
    const enrollments = [
        { name: 'Vikram Singh', course: 'Cloud Computing', date: '2025-12-22', status: 'Completed' },
        { name: 'Neha Agarwal', course: 'Digital Marketing', date: '2025-12-21', status: 'Pending' },
        { name: 'Rohit Sharma', course: 'Data Science', date: '2025-12-20', status: 'Completed' },
    ];
    
    list.innerHTML = enrollments.map(enrollment => `
        <div class="enrollment-item">
            <div class="enrollment-info">
                <h4>${enrollment.name}</h4>
                <p>📚 ${enrollment.course} • 📅 ${enrollment.date}</p>
            </div>
            <span class="badge" style="${
                enrollment.status === 'Completed' ? 
                'background: rgba(34, 197, 94, 0.2); color: #22c55e;' : 
                'background: rgba(245, 158, 11, 0.2); color: #f59e0b;'
            }">
                ${enrollment.status}
            </span>
        </div>
    `).join('');
}

// Load Activity Data
function loadActivityData() {
    const timeline = document.getElementById('activityTimeline');
    if (!timeline) return;
    
    const activities = [
        { time: '10:30 AM', title: 'Called Rahul Kumar', description: 'Discussed AI & ML course details, interested in weekend batch' },
        { time: '11:15 AM', title: 'WhatsApp sent to Anita Desai', description: 'Sent course brochure and EMI options' },
        { time: '12:00 PM', title: 'Email sent to Karan Mehta', description: 'Sent batch schedule and enrollment form' },
        { time: '2:30 PM', title: 'Follow-up call to Pooja Nair', description: 'Answered queries about digital marketing curriculum' },
        { time: '3:45 PM', title: 'Enrolled Vikram Singh', description: 'Successfully enrolled in Cloud Computing course' },
    ];
    
    timeline.innerHTML = activities.map(activity => `
        <div class="timeline-item">
            <div class="timeline-time">${activity.time}</div>
            <div class="timeline-content">
                <div class="timeline-title">${activity.title}</div>
                <div class="timeline-description">${activity.description}</div>
            </div>
        </div>
    `).join('');
}

// Load Tickets Data
function loadTicketsData() {
    const list = document.getElementById('ticketsList');
    if (!list) return;
    
    const tickets = [
        { id: '#TKT001', subject: 'Lead not responding', status: 'Open', date: '2025-12-23' },
        { id: '#TKT002', subject: 'Payment gateway issue', status: 'In Progress', date: '2025-12-22' },
        { id: '#TKT003', subject: 'Course material request', status: 'Resolved', date: '2025-12-21' },
    ];
    
    list.innerHTML = tickets.map(ticket => `
        <div class="ticket-item">
            <div class="ticket-info">
                <h4>${ticket.id} - ${ticket.subject}</h4>
                <p>📅 ${ticket.date}</p>
            </div>
            <span class="badge" style="${
                ticket.status === 'Resolved' ? 'background: rgba(34, 197, 94, 0.2); color: #22c55e;' :
                ticket.status === 'In Progress' ? 'background: rgba(245, 158, 11, 0.2); color: #f59e0b;' :
                'background: rgba(239, 68, 68, 0.2); color: #ef4444;'
            }">
                ${ticket.status}
            </span>
        </div>
    `).join('');
}

// Lead Actions
function callLead(name) {
    showToast(`Calling ${name}...`, 'info');
    // Log activity
    logActivity('call', name);
}

function whatsappLead(name) {
    showToast(`Opening WhatsApp for ${name}...`, 'info');
    logActivity('whatsapp', name);
}

function emailLead(name) {
    showToast(`Opening email for ${name}...`, 'info');
    logActivity('email', name);
}

function updateLeadStatus(name, status) {
    showToast(`Updated ${name} status to ${status}`, 'success');
    logActivity('status_update', name, status);
}

// Log Activity
function logActivity(type, leadName, extra = '') {
    const activities = storage.get('employeeActivities', []);
    activities.unshift({
        type,
        leadName,
        extra,
        timestamp: new Date().toISOString()
    });
    storage.set('employeeActivities', activities.slice(0, 50)); // Keep last 50
}

// Modal Functions
function openEnrollmentForm() {
    showToast('Enrollment form ready', 'info');
}

function openTicketModal() {
    showToast('Create Ticket Modal - To be implemented', 'info');
}

function flagLead() {
    showToast('Flag Lead - To be implemented', 'info');
}

function openHelp() {
    showToast('Help Center - To be implemented', 'info');
}

// Form Submission
const enrollmentForm = document.getElementById('enrollmentForm');
if (enrollmentForm) {
    enrollmentForm.addEventListener('submit', (e) => {
        e.preventDefault();
        showToast('Student enrolled successfully!', 'success');
        enrollmentForm.reset();
    });
}

// Logout
function logout() {
    if (confirm('Are you sure you want to logout?')) {
        localStorage.removeItem('adminSession');
        sessionStorage.removeItem('adminSession');
        window.location.href = '../login.html';
    }
}
