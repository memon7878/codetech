// Initialize EmailJS
(function() {
    // Initialize with your EmailJS public key
    // Get your key from: https://dashboard.emailjs.com/admin/account
    emailjs.init("YOUR_EMAILJS_PUBLIC_KEY"); // Replace with your actual key
})();

// Check if user is already logged in
window.addEventListener('DOMContentLoaded', () => {
    const isLoggedIn = localStorage.getItem('codetech_logged_in');
    if (isLoggedIn === 'true') {
        window.location.href = 'index.html';
    }
    
    // Request notification permission
    if ('Notification' in window && Notification.permission === 'default') {
        Notification.requestPermission();
    }
    
    // Real-time email validation
    const signupEmailInput = document.getElementById('signupEmail');
    if (signupEmailInput) {
        signupEmailInput.addEventListener('blur', function() {
            validateEmailRealtime(this.value, this);
        });
        
        signupEmailInput.addEventListener('input', function() {
            // Remove any previous validation styling
            this.style.borderColor = '';
        });
    }
    
    const loginEmailInput = document.getElementById('loginEmail');
    if (loginEmailInput) {
        loginEmailInput.addEventListener('blur', function() {
            validateEmailRealtime(this.value, this);
        });
        
        loginEmailInput.addEventListener('input', function() {
            this.style.borderColor = '';
        });
    }
});

// Switch between forms
function switchToSignup() {
    document.getElementById('loginForm').classList.remove('active');
    document.getElementById('signupForm').classList.add('active');
    document.getElementById('forgotPasswordForm').classList.remove('active');
}

function switchToLogin() {
    document.getElementById('signupForm').classList.remove('active');
    document.getElementById('loginForm').classList.add('active');
    document.getElementById('forgotPasswordForm').classList.remove('active');
}

function switchToForgotPassword() {
    document.getElementById('signupForm').classList.remove('active');
    document.getElementById('loginForm').classList.remove('active');
    document.getElementById('forgotPasswordForm').classList.add('active');
    
    // Auto-fill email from Sign In form
    const loginEmail = document.getElementById('loginEmail').value;
    if (loginEmail) {
        document.getElementById('forgotEmail').value = loginEmail;
    }
    
    // Reset the form
    document.getElementById('resetPasswordFields').style.display = 'none';
    document.getElementById('forgotPasswordButtonText').textContent = 'Verify Email';
}

// Toggle password visibility
function togglePassword(inputId) {
    const input = document.getElementById(inputId);
    const icon = input.parentElement.querySelector('.toggle-password');
    
    if (input.type === 'password') {
        input.type = 'text';
        icon.classList.remove('fa-eye');
        icon.classList.add('fa-eye-slash');
    } else {
        input.type = 'password';
        icon.classList.remove('fa-eye-slash');
        icon.classList.add('fa-eye');
    }
}

// Handle Login Form
document.getElementById('loginFormElement').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('loginEmail').value;
    const password = document.getElementById('loginPassword').value;
    const rememberMe = document.getElementById('rememberMe').checked;
    
    // Get stored users
    const users = JSON.parse(localStorage.getItem('codetech_users') || '[]');
    
    // Check if user exists
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Sign in successful
        localStorage.setItem('codetech_logged_in', 'true');
        localStorage.setItem('codetech_current_user', JSON.stringify({
            name: user.name,
            email: user.email
        }));
        
        if (rememberMe) {
            localStorage.setItem('codetech_remember', 'true');
        }
        
        showNotification('Sign in successful! Redirecting...', 'success');
        
        // Send browser notification
        sendBrowserNotification('Welcome Back to CodeTech!', `Signed in as ${user.name} (${user.email})`);
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    } else {
        showNotification('Invalid email or password!', 'error');
    }
});

// Handle Signup Form
document.getElementById('signupFormElement').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const name = document.getElementById('signupName').value;
    const email = document.getElementById('signupEmail').value;
    const phone = document.getElementById('signupPhone').value;
    const password = document.getElementById('signupPassword').value;
    const confirmPassword = document.getElementById('confirmPassword').value;
    const agreeTerms = document.getElementById('agreeTerms').checked;
    
    // Enhanced Email Validation
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    if (!emailRegex.test(email)) {
        showNotification('Please enter a valid email address!', 'error');
        return;
    }
    
    // Additional email validation checks
    const emailParts = email.split('@');
    const localPart = emailParts[0];
    const domain = emailParts[1]?.toLowerCase();
    
    // Check for invalid patterns
    if (localPart.startsWith('.') || localPart.endsWith('.')) {
        showNotification('Email cannot start or end with a dot!', 'error');
        return;
    }
    
    if (localPart.includes('..')) {
        showNotification('Email cannot contain consecutive dots!', 'error');
        return;
    }
    
    if (localPart.length < 1 || localPart.length > 64) {
        showNotification('Email username must be between 1-64 characters!', 'error');
        return;
    }
    
    // Check for common email providers and validate domain
    const validDomains = [
        'gmail.com', 'googlemail.com',
        'yahoo.com', 'yahoo.co.in', 'yahoo.co.uk',
        'outlook.com', 'hotmail.com', 'live.com',
        'icloud.com', 'me.com', 'mac.com',
        'protonmail.com', 'proton.me',
        'aol.com', 'zoho.com', 'yandex.com',
        'mail.com', 'gmx.com', 'tutanota.com'
    ];
    
    // Check if domain is valid
    if (!domain || domain.length < 3) {
        showNotification('Invalid email domain!', 'error');
        return;
    }
    
    // Check for common typos in popular domains
    const commonTypos = {
        'gmial.com': 'gmail.com',
        'gmai.com': 'gmail.com',
        'gmil.com': 'gmail.com',
        'yahooo.com': 'yahoo.com',
        'yaho.com': 'yahoo.com',
        'outlok.com': 'outlook.com',
        'hotmial.com': 'hotmail.com'
    };
    
    if (commonTypos[domain]) {
        const correctDomain = commonTypos[domain];
        const correctedEmail = `${localPart}@${correctDomain}`;
        const useCorrected = confirm(`Did you mean "${correctedEmail}"?`);
        if (useCorrected) {
            document.getElementById('signupEmail').value = correctedEmail;
            showNotification('Email corrected! Please submit again.', 'success');
            return;
        }
    }
    
    // Warn for uncommon domains
    if (!validDomains.includes(domain)) {
        showNotification(`⚠️ Warning: "${domain}" is not a common email provider. Make sure it's correct!`, 'error');
        const proceed = confirm(`Continue with "${email}"?`);
        if (!proceed) return;
    }
    
    // Validation
    if (!agreeTerms) {
        showNotification('Please agree to Terms & Conditions', 'error');
        return;
    }
    
    if (password !== confirmPassword) {
        showNotification('Passwords do not match!', 'error');
        return;
    }
    
    if (password.length < 6) {
        showNotification('Password must be at least 6 characters!', 'error');
        return;
    }
    
    // Get existing users
    const users = JSON.parse(localStorage.getItem('codetech_users') || '[]');
    
    // Check if email already exists
    if (users.some(u => u.email === email)) {
        showNotification('Email already registered! Please sign in.', 'error');
        return;
    }
    
    // Add new user
    users.push({
        name: name,
        email: email,
        phone: phone,
        password: password,
        registeredAt: new Date().toISOString()
    });
    
    localStorage.setItem('codetech_users', JSON.stringify(users));
    
    showNotification('Account created successfully! Please sign in.', 'success');
    
    // Send browser notification
    sendBrowserNotification('Welcome to CodeTech!', `Account created for ${email}. Please check your email for verification.`);
    
    // Send email notification to CodeTech owner
    sendSignupNotificationEmail(name, email, phone);
    
    // Store email for auto-fill
    localStorage.setItem('codetech_signup_email', email);
    
    // Clear form
    document.getElementById('signupFormElement').reset();
    
    // Switch to sign in and auto-fill email
    setTimeout(() => {
        switchToLogin();
        // Auto-fill the email in sign in form
        document.getElementById('loginEmail').value = email;
        // Focus on password field
        document.getElementById('loginPassword').focus();
    }, 1500);
});

// Handle Forgot Password Form
document.getElementById('forgotPasswordFormElement').addEventListener('submit', (e) => {
    e.preventDefault();
    
    const email = document.getElementById('forgotEmail').value;
    const resetFields = document.getElementById('resetPasswordFields');
    const buttonText = document.getElementById('forgotPasswordButtonText');
    
    // Get existing users
    const users = JSON.parse(localStorage.getItem('codetech_users') || '[]');
    
    // Check if showing password fields or verifying email
    if (resetFields.style.display === 'none') {
        // Step 1: Verify email
        const userExists = users.some(u => u.email === email);
        
        if (userExists) {
            // Show password reset fields
            resetFields.style.display = 'block';
            buttonText.textContent = 'Update Password';
            document.getElementById('newPassword').required = true;
            document.getElementById('confirmNewPassword').required = true;
            showNotification('Email verified! Enter your new password.', 'success');
        } else {
            showNotification('Email not found! Please sign up first.', 'error');
        }
    } else {
        // Step 2: Update password
        const newPassword = document.getElementById('newPassword').value;
        const confirmPassword = document.getElementById('confirmNewPassword').value;
        
        // Validation
        if (newPassword.length < 6) {
            showNotification('Password must be at least 6 characters!', 'error');
            return;
        }
        
        if (newPassword !== confirmPassword) {
            showNotification('Passwords do not match!', 'error');
            return;
        }
        
        // Update password
        const userIndex = users.findIndex(u => u.email === email);
        if (userIndex !== -1) {
            users[userIndex].password = newPassword;
            localStorage.setItem('codetech_users', JSON.stringify(users));
            
            showNotification('Password updated successfully! Please sign in.', 'success');
            
            // Reset form and switch to login
            document.getElementById('forgotPasswordFormElement').reset();
            resetFields.style.display = 'none';
            buttonText.textContent = 'Verify Email';
            
            setTimeout(() => {
                switchToLogin();
                // Auto-fill email
                document.getElementById('loginEmail').value = email;
                document.getElementById('loginPassword').focus();
            }, 1500);
        }
    }
});

// Notification Function
function showNotification(message, type) {
    // Remove existing notification
    const existing = document.querySelector('.notification');
    if (existing) {
        existing.remove();
    }
    
    // Create notification
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.innerHTML = `
        <i class="fas ${type === 'success' ? 'fa-check-circle' : 'fa-exclamation-circle'}"></i>
        <span>${message}</span>
    `;
    
    // Add styles
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        background: ${type === 'success' ? 'linear-gradient(45deg, #4caf50, #8bc34a)' : 'linear-gradient(45deg, #f44336, #ff5722)'};
        color: white;
        padding: 1rem 1.5rem;
        border-radius: 10px;
        box-shadow: 0 5px 20px rgba(0,0,0,0.3);
        display: flex;
        align-items: center;
        gap: 0.75rem;
        font-weight: 500;
        z-index: 1000;
        animation: slideInRight 0.4s ease;
    `;
    
    document.body.appendChild(notification);
    
    // Remove after 3 seconds
    setTimeout(() => {
        notification.style.animation = 'slideOutRight 0.4s ease';
        setTimeout(() => notification.remove(), 400);
    }, 3000);
}

// Add animation styles
const style = document.createElement('style');
style.textContent = `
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

// Browser Notification Function
function sendBrowserNotification(title, body) {
    if ('Notification' in window && Notification.permission === 'granted') {
        const notification = new Notification(title, {
            body: body,
            icon: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="75" font-size="75">🚀</text></svg>',
            badge: 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 100"><text y="75" font-size="75">💻</text></svg>',
            tag: 'codetech-auth',
            requireInteraction: false,
            vibrate: [200, 100, 200]
        });
        
        // Auto close after 5 seconds
        setTimeout(() => notification.close(), 5000);
        
        // Handle click
        notification.onclick = function() {
            window.focus();
            notification.close();
        };
    } else if ('Notification' in window && Notification.permission === 'default') {
        // Request permission
        Notification.requestPermission().then(permission => {
            if (permission === 'granted') {
                sendBrowserNotification(title, body);
            }
        });
    }
}

// Show Google Setup Instructions
function showGoogleSetupInstructions() {
    const setupInfo = document.getElementById('googleSetupInfo');
    if (setupInfo) {
        setupInfo.style.display = 'block';
        setupInfo.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
    }
}

// Close Google Setup Instructions
function closeGoogleSetup() {
    const setupInfo = document.getElementById('googleSetupInfo');
    if (setupInfo) {
        setupInfo.style.display = 'none';
    }
}

// Real Google OAuth Sign-In Handler
function handleGoogleSignIn(response) {
    try {
        // Decode the JWT token from Google
        const credential = response.credential;
        const payload = parseJwt(credential);
        
        // Extract user information from Google
        const googleEmail = payload.email;
        const googleName = payload.name || payload.given_name || googleEmail.split('@')[0];
        const googlePicture = payload.picture || '';
        const googleId = payload.sub;
        
        console.log('Google Sign-In successful:', {
            email: googleEmail,
            name: googleName,
            picture: googlePicture
        });
        
        // Get existing users
        const users = JSON.parse(localStorage.getItem('codetech_users') || '[]');
        
        // Check if user exists
        let user = users.find(u => u.email === googleEmail);
        
        if (!user) {
            // Create new user with Google account
            user = {
                name: googleName,
                email: googleEmail,
                phone: '',
                password: 'google_oauth_' + googleId,
                registeredAt: new Date().toISOString(),
                provider: 'google',
                googleId: googleId,
                picture: googlePicture,
                emailVerified: payload.email_verified || false
            };
            users.push(user);
            localStorage.setItem('codetech_users', JSON.stringify(users));
            
            showNotification('Account created with Google! Welcome!', 'success');
            sendBrowserNotification('Welcome to CodeTech!', `Signed up with Google: ${googleEmail}`);
        } else {
            // Update user info if signed in before
            user.picture = googlePicture;
            user.name = googleName;
            localStorage.setItem('codetech_users', JSON.stringify(users));
            
            showNotification('Welcome back! Signed in with Google.', 'success');
            sendBrowserNotification('Welcome Back!', `Signed in with Google: ${googleEmail}`);
        }
        
        // Log in the user
        localStorage.setItem('codetech_logged_in', 'true');
        localStorage.setItem('codetech_current_user', JSON.stringify({
            name: user.name,
            email: user.email,
            provider: 'google',
            picture: googlePicture,
            emailVerified: user.emailVerified
        }));
        
        // Redirect to main page
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
        
    } catch (error) {
        console.error('Google Sign-In error:', error);
        showNotification('Google Sign-In failed. Please try again.', 'error');
    }
}

// Parse JWT token to extract user info
function parseJwt(token) {
    try {
        const base64Url = token.split('.')[1];
        const base64 = base64Url.replace(/-/g, '+').replace(/_/g, '/');
        const jsonPayload = decodeURIComponent(atob(base64).split('').map(function(c) {
            return '%' + ('00' + c.charCodeAt(0).toString(16)).slice(-2);
        }).join(''));
        return JSON.parse(jsonPayload);
    } catch (error) {
        console.error('Error parsing JWT:', error);
        return {};
    }
}

// GitHub Login Function
function loginWithGithub() {
    showNotification('Opening GitHub Sign In...', 'success');
    
    // Simulate GitHub OAuth (In production, you'd use GitHub OAuth API)
    const githubUsername = prompt('Enter your GitHub username for demo:');
    
    if (githubUsername) {
        const githubEmail = `${githubUsername}@github.com`;
        
        // Get existing users
        const users = JSON.parse(localStorage.getItem('codetech_users') || '[]');
        
        // Check if user exists
        let user = users.find(u => u.email === githubEmail);
        
        if (!user) {
            // Create new user
            user = {
                name: githubUsername,
                email: githubEmail,
                phone: '',
                password: 'github_oauth_' + Math.random().toString(36).substring(7),
                registeredAt: new Date().toISOString(),
                provider: 'github'
            };
            users.push(user);
            localStorage.setItem('codetech_users', JSON.stringify(users));
            
            // Send notification
            sendBrowserNotification('Welcome to CodeTech!', `Signed up with GitHub: ${githubUsername}`);
        } else {
            // Send notification
            sendBrowserNotification('Welcome Back!', `Signed in with GitHub: ${githubUsername}`);
        }
        
        // Log in
        localStorage.setItem('codetech_logged_in', 'true');
        localStorage.setItem('codetech_current_user', JSON.stringify({
            name: user.name,
            email: user.email,
            provider: 'github'
        }));
        
        showNotification('GitHub Sign In successful! Redirecting...', 'success');
        
        setTimeout(() => {
            window.location.href = 'index.html';
        }, 1500);
    }
}

// Real-time Email Validation Function
function validateEmailRealtime(email, inputElement) {
    if (!email) return;
    
    const emailRegex = /^[a-zA-Z0-9._-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
    
    // Basic format check
    if (!emailRegex.test(email)) {
        inputElement.style.borderColor = '#f44336';
        createEmailHint(inputElement, '❌ Invalid email format', 'error');
        return false;
    }
    
    const emailParts = email.split('@');
    const localPart = emailParts[0];
    const domain = emailParts[1]?.toLowerCase();
    
    // Check for invalid patterns
    if (localPart.startsWith('.') || localPart.endsWith('.') || localPart.includes('..')) {
        inputElement.style.borderColor = '#f44336';
        createEmailHint(inputElement, '❌ Invalid email pattern', 'error');
        return false;
    }
    
    // Check for common typos
    const commonTypos = {
        'gmial.com': 'gmail.com',
        'gmai.com': 'gmail.com',
        'gmil.com': 'gmail.com',
        'yahooo.com': 'yahoo.com',
        'yaho.com': 'yahoo.com',
        'outlok.com': 'outlook.com',
        'hotmial.com': 'hotmail.com'
    };
    
    if (commonTypos[domain]) {
        inputElement.style.borderColor = '#ff9800';
        createEmailHint(inputElement, `💡 Did you mean @${commonTypos[domain]}?`, 'warning');
        return false;
    }
    
    // Check for valid domains
    const validDomains = [
        'gmail.com', 'googlemail.com',
        'yahoo.com', 'yahoo.co.in', 'yahoo.co.uk',
        'outlook.com', 'hotmail.com', 'live.com',
        'icloud.com', 'me.com', 'mac.com',
        'protonmail.com', 'proton.me',
        'aol.com', 'zoho.com', 'yandex.com',
        'mail.com', 'gmx.com', 'tutanota.com'
    ];
    
    if (validDomains.includes(domain)) {
        inputElement.style.borderColor = '#4caf50';
        createEmailHint(inputElement, '✅ Valid email address', 'success');
        return true;
    } else {
        inputElement.style.borderColor = '#ff9800';
        createEmailHint(inputElement, '⚠️ Uncommon email provider', 'warning');
        return true;
    }
}

// Create email validation hint below input
function createEmailHint(inputElement, message, type) {
    // Remove existing hint
    const existingHint = inputElement.parentElement.querySelector('.email-hint');
    if (existingHint) {
        existingHint.remove();
    }
    
    // Create new hint
    const hint = document.createElement('div');
    hint.className = 'email-hint';
    hint.textContent = message;
    hint.style.cssText = `
        font-size: 0.85rem;
        margin-top: 0.5rem;
        color: ${type === 'success' ? '#4caf50' : type === 'warning' ? '#ff9800' : '#f44336'};
        font-weight: 500;
        animation: fadeIn 0.3s ease;
    `;
    
    inputElement.parentElement.appendChild(hint);
    
    // Auto remove after 3 seconds for success messages
    if (type === 'success') {
        setTimeout(() => {
            hint.style.opacity = '0';
            hint.style.transition = 'opacity 0.3s ease';
            setTimeout(() => hint.remove(), 300);
        }, 3000);
    }
}

// Send Email Notification to CodeTech Owner
function sendSignupNotificationEmail(userName, userEmail, userPhone) {
    // Email template parameters
    const templateParams = {
        to_email: 'ayan.memon7456@gmail.com',
        to_name: 'Ayan Memon',
        from_name: 'CodeTech Notification System',
        subject: '🎉 New User Signup on CodeTech Portfolio!',
        user_name: userName,
        user_email: userEmail,
        user_phone: userPhone || 'Not provided',
        signup_date: new Date().toLocaleString('en-IN', { 
            timeZone: 'Asia/Kolkata',
            dateStyle: 'full',
            timeStyle: 'long'
        }),
        message: `
A new user has signed up on your CodeTech portfolio website!

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━
👤 NEW USER DETAILS
━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

Name: ${userName}
Email: ${userEmail}
Phone: ${userPhone || 'Not provided'}
Signup Date: ${new Date().toLocaleString('en-IN', { timeZone: 'Asia/Kolkata' })}

━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━

This is an automated notification from your CodeTech Portfolio website.
You can reach out to this user at: ${userEmail}

Best regards,
CodeTech Notification System
        `
    };
    
    // Send email using EmailJS
    // Service ID and Template ID need to be configured in EmailJS dashboard
    emailjs.send('YOUR_SERVICE_ID', 'YOUR_TEMPLATE_ID', templateParams)
        .then(function(response) {
            console.log('✅ Email notification sent successfully!', response.status, response.text);
        }, function(error) {
            console.log('❌ Failed to send email notification:', error);
            // Don't show error to user - this is a background notification
        });
}
