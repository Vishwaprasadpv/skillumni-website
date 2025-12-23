# Skillumni Multi-Role Dashboard System

A comprehensive, role-based dashboard system for the Skillumni platform with three distinct access levels: Super Admin, Admin, and Employee.

## 🎯 Overview

This dashboard system provides complete platform management capabilities with role-based access control (RBAC), modern glassmorphism UI, and comprehensive analytics.

## 📊 Dashboard Roles

### 1. Super Admin Dashboard (Platform Owner Level)
**Access Level:** Full system control (Read–Write–Delete)  
**Users:** Founder, Directors, Core Management

#### Features:
- **Global Overview**
  - Total Users (Students, Employees, Trainers)
  - Total Leads / Conversions
  - Active Courses & Categories
  - Monthly Revenue, Pending Payments
  - Growth metrics (MoM, YoY)
  - System health & uptime

- **User & Role Management**
  - Create / Edit / Disable: Admins, Employees, Trainers
  - Role-based permissions (RBAC)
  - Login activity & audit logs

- **Course & Content Control**
  - Create / approve courses
  - Pricing, discounts, coupons
  - Trainer assignment
  - Course performance analytics
  - Course completion & dropout rates

- **Revenue & Finance**
  - Payments dashboard
  - Course-wise revenue
  - Refund approvals
  - Payouts to trainers
  - GST / invoice reports
  - Export to Excel / CSV

- **Lead & CRM Control**
  - View all leads (raw + qualified)
  - Lead source analytics
  - Team-wise conversion rates
  - Reassign leads between teams
  - CRM rule engine

- **Employees & Performance**
  - Employee productivity dashboard
  - Call / WhatsApp / follow-up stats
  - Conversion leaderboard
  - Attendance & activity tracking

- **Platform Settings**
  - Website CMS control
  - Email & WhatsApp templates
  - Notification rules
  - API & integrations
  - Security & backups

### 2. Admin Dashboard (Operations / Team Lead Level)
**Access Level:** Department-level control  
**Users:** Operations Manager, Sales Head, Academic Head

#### Features:
- **Admin Overview**
  - Assigned leads summary
  - Team performance snapshot
  - Daily / weekly targets
  - Revenue from assigned teams

- **Lead Management**
  - View & assign leads to employees
  - Lead status pipeline: New → Contacted → Interested → Converted → Lost
  - Priority tagging
  - Notes & interaction history

- **Employee Management**
  - Assign daily leads (limit enforced)
  - Monitor calls, messages, follow-ups
  - Reassign inactive leads
  - Employee-wise performance charts

- **Course & Enrollment**
  - View available courses
  - Enroll students manually
  - Apply offers / discounts
  - Batch & trainer mapping

- **Reports**
  - Conversion ratio
  - Employee performance reports
  - Course demand insights
  - Downloadable reports

- **Communication Tools**
  - WhatsApp panel
  - Email campaigns (pre-approved templates)
  - SMS / notification triggers

### 3. Employee Dashboard (Execution Level)
**Access Level:** Task-based, restricted  
**Users:** Counselors, Sales Executives, Support Staff

#### Features:
- **My Dashboard**
  - Today's assigned leads (max 20/day)
  - Follow-up reminders
  - Conversion progress bar
  - Daily targets vs achieved

- **Lead Interaction Panel**
  - Lead details (name, course interest, source)
  - One-click: Call, WhatsApp, Email
  - Interaction notes
  - Status update (mandatory after action)

- **Student Enrollment**
  - Course details view
  - Fee & payment status
  - Upload documents
  - Enrollment confirmation

- **Task & Activity Log**
  - Call history
  - Message history
  - Follow-up timeline
  - Daily activity summary

- **Support & Escalation**
  - Raise ticket to Admin
  - Flag hot / priority leads
  - Internal chat (optional)

## 🎨 Design Features

### Modern UI/UX
- **Dark Theme:** Professional dark mode with Skillumni branding
- **Glassmorphism:** Modern glass-morphic cards and panels
- **Color Coding:**
  - 🟢 Green → Converted
  - 🟡 Yellow → In progress
  - 🔴 Red → Lost
- **Responsive Design:** Mobile-friendly layouts
- **Smooth Animations:** Micro-interactions and transitions
- **Chart Visualizations:** Bar, Line, and Donut charts using Chart.js

### UI Components
- Sidebar navigation with collapsible menu
- Top bar with search and notifications
- Metric cards with trend indicators
- Data tables with sorting and filtering
- Modal dialogs for actions
- Toast notifications
- Confirm dialogs
- Loading states

## 🔐 Access Control Summary

| Role | Permissions |
|------|-------------|
| Super Admin | Full access to all features |
| Admin | Team + data access within department |
| Employee | Assigned leads and tasks only |

## 📁 File Structure

```
dashboards/
├── super-admin.html          # Super Admin dashboard page
├── admin.html                # Admin dashboard page (to be created)
├── employee.html             # Employee dashboard page (to be created)
├── dashboard-common.css      # Shared styles for all dashboards
├── super-admin.css           # Super Admin specific styles
├── admin.css                 # Admin specific styles (to be created)
├── employee.css              # Employee specific styles (to be created)
├── dashboard-common.js       # Shared JavaScript utilities
├── super-admin.js            # Super Admin functionality
├── admin.js                  # Admin functionality (to be created)
├── employee.js               # Employee functionality (to be created)
└── README.md                 # This file
```

## 🚀 Getting Started

### Prerequisites
- Modern web browser (Chrome, Firefox, Safari, Edge)
- Node.js (for development server)
- Chart.js library (loaded via CDN)

### Installation

1. **Clone or navigate to the project:**
   ```bash
   cd skillumni-website/dashboards
   ```

2. **Open in browser:**
   - For development: Use Live Server or similar
   - Direct: Open `super-admin.html` in browser

### Login Credentials (Demo)

**Super Admin:**
- Username: `admin`
- Password: `admin123`
- Role: `super-admin`

**Admin:**
- Username: `manager`
- Password: `manager123`
- Role: `admin`

**Employee:**
- Username: `employee`
- Password: `employee123`
- Role: `employee`

## 💻 Usage

### Navigation
- Click sidebar menu items to switch between sections
- Use the search bar to find specific data
- Click notification bell for alerts
- Use time filters to view data for different periods

### Data Management
- **Create:** Click "Create" or "Add" buttons
- **Edit:** Click edit icon (✏️) on table rows
- **Delete:** Click delete icon (🗑️) and confirm
- **Export:** Click "Export" button to download data as CSV/Excel

### Filters & Search
- Use search boxes to filter data in real-time
- Select dropdown filters for specific categories
- Combine multiple filters for precise results

## 🔧 Customization

### Colors
Edit CSS variables in `dashboard-common.css`:
```css
:root {
    --accent-primary: #0ea5e9;
    --accent-secondary: #a855f7;
    --accent-success: #22c55e;
    --accent-warning: #f59e0b;
    --accent-danger: #ef4444;
}
```

### Data Sources
Update data fetching in respective JS files:
```javascript
// Replace sample data with API calls
const data = await api.get('/endpoint');
```

## 📊 Charts & Analytics

### Chart.js Integration
Charts are created using Chart.js library:
- Revenue trends (Line chart)
- Lead sources (Doughnut chart)
- Conversion rates (Bar chart)
- Performance metrics (Mixed charts)

### Customizing Charts
Edit chart configurations in `super-admin.js`:
```javascript
new Chart(ctx, {
    type: 'line',
    data: { /* your data */ },
    options: { /* your options */ }
});
```

## 🔌 Backend Integration

### API Setup
The `api` helper in `dashboard-common.js` is ready for backend integration:

```javascript
// Example usage
const users = await api.get('/users');
const newUser = await api.post('/users', userData);
const updated = await api.put('/users/123', userData);
await api.delete('/users/123');
```

### Authentication
Session management uses localStorage/sessionStorage:
```javascript
{
    username: 'admin',
    role: 'super-admin',
    token: 'jwt-token-here',
    timestamp: 1234567890
}
```

## 📱 Responsive Design

### Breakpoints
- **Desktop:** > 1024px (Full sidebar)
- **Tablet:** 768px - 1024px (Collapsible sidebar)
- **Mobile:** < 768px (Hidden sidebar, hamburger menu)

### Mobile Features
- Touch-friendly buttons and controls
- Swipe gestures for navigation
- Optimized table layouts
- Responsive charts

## 🎯 Best Practices

### Performance
- Lazy load data for large datasets
- Use pagination for tables
- Debounce search inputs
- Cache frequently accessed data

### Security
- Always validate user input
- Sanitize data before display
- Use HTTPS in production
- Implement CSRF protection
- Regular security audits

### Accessibility
- Keyboard navigation support
- ARIA labels for screen readers
- High contrast mode support
- Focus indicators

## 🐛 Troubleshooting

### Common Issues

**Dashboard not loading:**
- Check console for errors
- Verify session data in localStorage
- Clear cache and reload

**Charts not displaying:**
- Ensure Chart.js is loaded
- Check canvas element IDs
- Verify data format

**Authentication failing:**
- Clear localStorage
- Check login credentials
- Verify session expiry

## 🔄 Future Enhancements

- [ ] Real-time notifications using WebSockets
- [ ] Advanced analytics with predictive models
- [ ] Bulk operations for data management
- [ ] Custom report builder
- [ ] Mobile app version
- [ ] Dark/Light theme toggle
- [ ] Multi-language support
- [ ] Advanced filtering and sorting
- [ ] Data visualization customization
- [ ] Integration with third-party tools

## 📝 License

This dashboard system is part of the Skillumni platform.

## 👥 Support

For support and questions:
- Email: support@skillumni.com
- Documentation: [Link to docs]
- Issue Tracker: [Link to issues]

---

**Version:** 1.0.0  
**Last Updated:** December 2025  
**Developed by:** Skillumni Team
