// Login Page JavaScript

// DOM Elements
const loginForm = document.getElementById('login-form');
const signupForm = document.getElementById('signup-form');
const showSignupLink = document.getElementById('show-signup');
const showLoginLink = document.getElementById('show-login');
const loginFormElement = document.getElementById('login-form-element');
const signupFormElement = document.getElementById('signup-form-element');
const togglePasswordBtns = document.querySelectorAll('.toggle-password');

// Toggle between login and signup forms
function showSignup() {
    loginForm.classList.remove('active');
    signupForm.classList.add('active');
}

function showLogin() {
    signupForm.classList.remove('active');
    loginForm.classList.add('active');
}

// Toggle password visibility
function togglePassword(e) {
    const btn = e.currentTarget;
    const targetId = btn.dataset.target;
    const input = document.getElementById(targetId);
    
    if (input.type === 'password') {
        input.type = 'text';
        btn.style.color = 'var(--accent)';
    } else {
        input.type = 'password';
        btn.style.color = 'var(--text-muted)';
    }
}

// Handle login form submission
function handleLogin(e) {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;
    const rememberMe = document.getElementById('remember-me').checked;
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('quizUsers') || '[]');
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Store current user session
        const session = {
            name: user.name,
            email: user.email,
            loggedIn: true
        };
        
        if (rememberMe) {
            localStorage.setItem('quizSession', JSON.stringify(session));
        } else {
            sessionStorage.setItem('quizSession', JSON.stringify(session));
        }
        
        alert(`Welcome back, ${user.name}!`);
        window.location.href = 'index.html';
    } else {
        alert('Invalid email or password. Please try again.');
    }
}

// Handle signup form submission
function handleSignup(e) {
    e.preventDefault();
    
    const name = document.getElementById('signup-name').value;
    const email = document.getElementById('signup-email').value;
    const password = document.getElementById('signup-password').value;
    const confirm = document.getElementById('signup-confirm').value;
    
    // Validation
    if (password !== confirm) {
        alert('Passwords do not match!');
        return;
    }
    
    if (password.length < 6) {
        alert('Password must be at least 6 characters long!');
        return;
    }
    
    // Get existing users
    const users = JSON.parse(localStorage.getItem('quizUsers') || '[]');
    
    // Check if email already exists
    if (users.some(u => u.email === email)) {
        alert('An account with this email already exists!');
        return;
    }
    
    // Add new user
    users.push({
        name,
        email,
        password,
        createdAt: new Date().toISOString()
    });
    
    localStorage.setItem('quizUsers', JSON.stringify(users));
    
    alert('Account created successfully! Please sign in.');
    showLogin();
    
    // Clear form
    signupFormElement.reset();
}

// Check if user is already logged in
function checkSession() {
    const session = JSON.parse(
        localStorage.getItem('quizSession') || 
        sessionStorage.getItem('quizSession') || 
        'null'
    );
    
    if (session && session.loggedIn) {
        // User is already logged in, redirect to home
        // Uncomment the line below to enable auto-redirect
        // window.location.href = 'index.html';
    }
}

// Event listeners
showSignupLink.addEventListener('click', (e) => {
    e.preventDefault();
    showSignup();
});

showLoginLink.addEventListener('click', (e) => {
    e.preventDefault();
    showLogin();
});

togglePasswordBtns.forEach(btn => {
    btn.addEventListener('click', togglePassword);
});

loginFormElement.addEventListener('submit', handleLogin);
signupFormElement.addEventListener('submit', handleSignup);

// Initialize
document.addEventListener('DOMContentLoaded', checkSession);
