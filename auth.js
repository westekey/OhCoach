// Tab switching functionality
const loginTab = document.querySelector('[data-tab="login"]');
const registerTab = document.querySelector('[data-tab="register"]');
const loginForm = document.getElementById('login-form');
const registerForm = document.getElementById('register-form');

loginTab.addEventListener('click', () => {
    loginTab.classList.add('active');
    registerTab.classList.remove('active');
    loginForm.classList.add('active');
    registerForm.classList.remove('active');
});

registerTab.addEventListener('click', () => {
    registerTab.classList.add('active');
    loginTab.classList.remove('active');
    registerForm.classList.add('active');
    loginForm.classList.remove('active');
});

// Form validation functions
function validateEmail(email) {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    return emailRegex.test(email);
}

function validatePassword(password) {
    return password.length >= 8;
}

// Login form submission
loginForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const email = document.getElementById('login-email').value;
    const password = document.getElementById('login-password').value;

    if (!validateEmail(email)) {
        showError('Email invalide');
        return;
    }

    try {
        const response = await fetch('/api/auth/login', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({ email, password }),
        });

        const data = await response.json();

        if (response.ok) {
            window.location.href = '/dashboard';
        } else {
            showError(data.error || 'Erreur lors de la connexion');
        }
    } catch (error) {
        showError('Erreur serveur');
    }
});

// Register form submission
registerForm.addEventListener('submit', async (e) => {
    e.preventDefault();
    
    const firstname = document.getElementById('register-firstname').value;
    const lastname = document.getElementById('register-lastname').value;
    const email = document.getElementById('register-email').value;
    const password = document.getElementById('register-password').value;
    const confirmPassword = document.getElementById('register-confirm-password').value;

    if (!firstname || !lastname) {
        showError('Veuillez remplir votre prénom et nom');
        return;
    }

    if (!validateEmail(email)) {
        showError('Email invalide');
        return;
    }

    if (!validatePassword(password)) {
        showError('Le mot de passe doit contenir au moins 8 caractères');
        return;
    }

    if (password !== confirmPassword) {
        showError('Les mots de passe ne correspondent pas');
        return;
    }

    try {
        const response = await fetch('/api/auth/register', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
            },
            body: JSON.stringify({
                firstName: firstname,
                lastName: lastname,
                email,
                password,
            }),
        });

        const data = await response.json();

        if (response.ok) {
            window.location.href = '/dashboard';
        } else {
            showError(data.error || 'Erreur lors de l\'inscription');
        }
    } catch (error) {
        showError('Erreur serveur');
    }
});

// Google OAuth button
const googleButtons = document.querySelectorAll('.google-btn');
googleButtons.forEach(button => {
    button.addEventListener('click', async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('/api/auth/google');
            const data = await response.json();
            window.location.href = data.url;
        } catch (error) {
            showError('Erreur lors de la connexion Google');
        }
    });
});

// Error modal functionality
const errorModal = document.getElementById('error-modal');
const errorMessage = document.getElementById('error-message');
const modalClose = document.querySelector('.modal-close');

function showError(message) {
    errorMessage.textContent = message;
    errorModal.classList.add('active');
}

modalClose.addEventListener('click', () => {
    errorModal.classList.remove('active');
});

// Close modal when clicking outside
errorModal.addEventListener('click', (e) => {
    if (e.target === errorModal) {
        errorModal.classList.remove('active');
    }
});

// Password visibility toggle
const passwordInputs = document.querySelectorAll('input[type="password"]');
passwordInputs.forEach(input => {
    const eyeIcon = document.createElement('i');
    eyeIcon.className = 'fas fa-eye password-toggle';
    input.parentNode.insertBefore(eyeIcon, input.nextSibling);

    eyeIcon.addEventListener('click', () => {
        const type = input.getAttribute('type') === 'password' ? 'text' : 'password';
        input.setAttribute('type', type);
        eyeIcon.className = `fas fa-eye${type === 'password' ? '' : '-slash'} password-toggle`;
    });
});
