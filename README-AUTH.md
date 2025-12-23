# Skillumni Admin Dashboard - Authentication Guide

## 🔐 Authentication System

The Skillumni Admin Dashboard is now protected with a secure authentication system including:

### Features
- ✅ **Login Page** - Secure username/password authentication
- ✅ **Session Management** - Persistent login with "Remember Me" option
- ✅ **Password Reset** - Multi-step password recovery process
- ✅ **Security Questions** - Additional verification for password reset
- ✅ **Auto-redirect** - Unauthorized users are redirected to login
- ✅ **Logout Functionality** - Secure session termination

---

## 📝 Default Admin Credentials

**Username:** `admin`  
**Password:** `admin123`

**Security Question:** What is your favorite color?  
**Security Answer:** `blue`

> ⚠️ **Important:** Please change the default password after first login in a production environment!

---

## 🚀 How to Use

### 1. **Access the Dashboard**
Navigate to: `http://localhost:3000/dashboard.html`

If you're not logged in, you'll be automatically redirected to the login page.

### 2. **Login**
- Go to `http://localhost:3000/login.html`
- Enter your username and password
- Optionally check "Remember Me" to stay logged in
- Click "Login to Dashboard"

### 3. **Forgot Password?**
If you forget your password:
1. Click "Forgot Password?" on the login page
2. Enter your username
3. Answer your security question
4. Set a new password
5. Login with your new credentials

### 4. **Logout**
Click the "🚪 Logout" button in the dashboard header to end your session.

---

## 🔧 Technical Details

### Session Storage
- **Remember Me Checked:** Session stored in `localStorage` (persists across browser sessions)
- **Remember Me Unchecked:** Session stored in `sessionStorage` (cleared when browser closes)

### User Data Storage
User credentials are stored in browser's `localStorage` under the key `adminUsers`.

### Security Features
- Password validation (minimum 6 characters)
- Security question verification for password reset
- Session validation on dashboard access
- Auto-redirect for unauthorized access

---

## 📁 File Structure

```
skillumni-website/
├── login.html              # Login page
├── forgot-password.html    # Password reset page
├── dashboard.html          # Protected admin dashboard
├── auth.js                 # Login authentication logic
├── reset-password.js       # Password reset logic
└── README-AUTH.md          # This file
```

---

## 🛠️ Adding New Admin Users

To add new admin users, you can use the browser console:

```javascript
// Get existing users
const users = JSON.parse(localStorage.getItem('adminUsers')) || [];

// Add new user
users.push({
    username: 'newadmin',
    password: 'newpassword123',
    securityQuestion: 'What is your pet\'s name?',
    securityAnswer: 'fluffy',
    createdAt: new Date().toISOString()
});

// Save back to localStorage
localStorage.setItem('adminUsers', JSON.stringify(users));
```

---

## 🔒 Security Best Practices

### For Production Deployment:

1. **Hash Passwords:** Implement password hashing (bcrypt, SHA-256)
2. **Use Backend Authentication:** Move authentication to a secure backend server
3. **Implement JWT:** Use JSON Web Tokens for session management
4. **Add Rate Limiting:** Prevent brute force attacks
5. **Enable HTTPS:** Always use SSL/TLS in production
6. **Add 2FA:** Implement two-factor authentication
7. **Session Timeout:** Add automatic logout after inactivity
8. **Audit Logging:** Track login attempts and admin actions

---

## 🎨 Customization

### Change Security Question
Edit the default admin in `auth.js`:

```javascript
const defaultAdmin = {
    username: 'admin',
    password: 'admin123',
    securityQuestion: 'Your custom question?',
    securityAnswer: 'your answer',
    createdAt: new Date().toISOString()
};
```

### Modify Session Duration
Add session expiration check in `dashboard.html`:

```javascript
const session = JSON.parse(sessionData);
const loginTime = new Date(session.loginTime);
const now = new Date();
const hoursSinceLogin = (now - loginTime) / (1000 * 60 * 60);

if (hoursSinceLogin > 24) {
    // Session expired
    logout();
}
```

---

## 📞 Support

For issues or questions about the authentication system, please contact the development team.

---

**Last Updated:** January 2025  
**Version:** 1.0.0
