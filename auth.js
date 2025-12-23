// Authentication JavaScript for Login

// Default admin credentials (stored in localStorage)
function initializeDefaultAdmin() {
    const users = JSON.parse(localStorage.getItem('adminUsers')) || [];

    // If no users exist, create default admin
    if (users.length === 0) {
        const defaultAdmin = {
            username: 'admin',
            password: 'admin123', // In production, this should be hashed
            securityQuestion: 'What is your favorite color?',
            securityAnswer: 'blue',
            createdAt: new Date().toISOString()
        };
        users.push(defaultAdmin);
        localStorage.setItem('adminUsers', JSON.stringify(users));
        console.log('Default admin created: username=admin, password=admin123');
    }
}

// Initialize on page load
initializeDefaultAdmin();

// Toggle password visibility
function togglePassword() {
    const passwordInput = document.getElementById('password');
    const toggleIcon = document.querySelector('.password-toggle');

    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.textContent = '🙈';
    } else {
        passwordInput.type = 'password';
        toggleIcon.textContent = '👁️';
    }
}

// Show alert message
function showAlert(message, type = 'error') {
    const alert = document.getElementById('alert');
    alert.textContent = message;
    alert.className = `alert alert-${type}`;
    alert.style.display = 'block';

    // Auto-hide after 5 seconds
    setTimeout(() => {
        alert.style.display = 'none';
    }, 5000);
}

// Validate credentials
function validateLogin(username, password) {
    const users = JSON.parse(localStorage.getItem('adminUsers')) || [];
    const user = users.find(u => u.username === username && u.password === password);
    return user;
}

// Handle login form submission
document.getElementById('loginForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const username = document.getElementById('username').value.trim();
    const password = document.getElementById('password').value;
    const rememberMe = document.getElementById('rememberMe').checked;

    // Validate inputs
    if (!username || !password) {
        showAlert('Please enter both username and password', 'error');
        return;
    }

    // Add loading state
    const loginBtn = document.querySelector('.login-btn');
    loginBtn.classList.add('loading');
    loginBtn.textContent = 'Logging in';

    // Simulate network delay
    setTimeout(() => {
        const user = validateLogin(username, password);

        if (user) {
            // Store session
            const sessionData = {
                username: user.username,
                loginTime: new Date().toISOString(),
                rememberMe: rememberMe
            };

            if (rememberMe) {
                localStorage.setItem('adminSession', JSON.stringify(sessionData));
            } else {
                sessionStorage.setItem('adminSession', JSON.stringify(sessionData));
            }

            showAlert('Login successful! Redirecting...', 'success');

            // Redirect to dashboard
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        } else {
            loginBtn.classList.remove('loading');
            loginBtn.textContent = 'Login to Dashboard';
            showAlert('Invalid username or password. Please try again.', 'error');
        }
    }, 800);
});

// Check if user is already logged in
function checkExistingSession() {
    const sessionData = localStorage.getItem('adminSession') || sessionStorage.getItem('adminSession');

    if (sessionData) {
        const session = JSON.parse(sessionData);
        // If session exists and is valid, redirect to dashboard
        if (session.username) {
            showAlert('You are already logged in. Redirecting...', 'success');
            setTimeout(() => {
                window.location.href = 'dashboard.html';
            }, 1000);
        }
    }
}

// Check session on page load
checkExistingSession();

// Handle Enter key on form
document.getElementById('loginForm').addEventListener('keypress', function (e) {
    if (e.key === 'Enter') {
        e.preventDefault();
        this.dispatchEvent(new Event('submit'));
    }
});
