// Password Reset JavaScript

let currentStep = 1;
let currentUsername = '';

// Show specific step
function showStep(step) {
    // Hide all steps
    document.querySelectorAll('.step').forEach(s => s.classList.remove('active'));

    // Show current step
    document.getElementById(`step${step}`).classList.add('active');
    currentStep = step;
}

// Show alert message
function showAlert(message, type = 'error', stepNum = 1) {
    const alert = document.getElementById(`alert${stepNum}`);
    alert.textContent = message;
    alert.className = `alert alert-${type}`;
    alert.style.display = 'block';

    // Auto-hide after 5 seconds
    setTimeout(() => {
        alert.style.display = 'none';
    }, 5000);
}

// Toggle password visibility
function togglePassword(inputId) {
    const passwordInput = document.getElementById(inputId);
    const toggleIcon = passwordInput.nextElementSibling;

    if (passwordInput.type === 'password') {
        passwordInput.type = 'text';
        toggleIcon.textContent = '🙈';
    } else {
        passwordInput.type = 'password';
        toggleIcon.textContent = '👁️';
    }
}

// Step 1: Verify username
document.getElementById('usernameForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const username = document.getElementById('reset-username').value.trim();

    if (!username) {
        showAlert('Please enter your username', 'error', 1);
        return;
    }

    // Check if user exists
    const users = JSON.parse(localStorage.getItem('adminUsers')) || [];
    const user = users.find(u => u.username === username);

    if (user) {
        currentUsername = username;

        // Display security question
        document.getElementById('security-question-label').textContent = user.securityQuestion || 'What is your favorite color?';

        showAlert('Username verified! Please answer your security question.', 'success', 1);

        setTimeout(() => {
            showStep(2);
        }, 1000);
    } else {
        showAlert('Username not found. Please check and try again.', 'error', 1);
    }
});

// Step 2: Verify security answer
document.getElementById('securityForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const answer = document.getElementById('security-answer').value.trim().toLowerCase();

    if (!answer) {
        showAlert('Please enter your security answer', 'error', 2);
        return;
    }

    // Verify security answer
    const users = JSON.parse(localStorage.getItem('adminUsers')) || [];
    const user = users.find(u => u.username === currentUsername);

    if (user && user.securityAnswer.toLowerCase() === answer) {
        showAlert('Security answer verified! You can now reset your password.', 'success', 2);

        setTimeout(() => {
            showStep(3);
        }, 1000);
    } else {
        showAlert('Incorrect security answer. Please try again.', 'error', 2);
    }
});

// Step 3: Reset password
document.getElementById('resetPasswordForm').addEventListener('submit', function (e) {
    e.preventDefault();

    const newPassword = document.getElementById('new-password').value;
    const confirmPassword = document.getElementById('confirm-password').value;

    // Validation
    if (!newPassword || !confirmPassword) {
        showAlert('Please fill in all fields', 'error', 3);
        return;
    }

    if (newPassword.length < 6) {
        showAlert('Password must be at least 6 characters long', 'error', 3);
        return;
    }

    if (newPassword !== confirmPassword) {
        showAlert('Passwords do not match. Please try again.', 'error', 3);
        return;
    }

    // Update password
    const users = JSON.parse(localStorage.getItem('adminUsers')) || [];
    const userIndex = users.findIndex(u => u.username === currentUsername);

    if (userIndex !== -1) {
        users[userIndex].password = newPassword;
        users[userIndex].lastPasswordReset = new Date().toISOString();
        localStorage.setItem('adminUsers', JSON.stringify(users));

        showAlert('Password reset successful!', 'success', 3);

        setTimeout(() => {
            showStep(4);
        }, 1000);
    } else {
        showAlert('An error occurred. Please try again.', 'error', 3);
    }
});

// Password strength indicator (optional enhancement)
document.getElementById('new-password')?.addEventListener('input', function (e) {
    const password = e.target.value;
    let strength = 0;

    if (password.length >= 6) strength++;
    if (password.length >= 10) strength++;
    if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
    if (/\d/.test(password)) strength++;
    if (/[^a-zA-Z\d]/.test(password)) strength++;

    // You can add a visual strength indicator here
    console.log('Password strength:', strength);
});
