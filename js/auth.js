// Authentication Functions for Cantilever News

// Authentication state variables
let isLoggedIn = false;
let currentUser = null;

/**
 * Check if user is already logged in on page load
 */
function checkAuthStatus() {
    const user = localStorage.getItem('currentUser');
    if (user) {
        try {
            isLoggedIn = true;
            currentUser = JSON.parse(user);
            showUserMenu();
        } catch (error) {
            console.error('Error parsing user data:', error);
            localStorage.removeItem('currentUser');
        }
    }
}

/**
 * Show user menu and hide auth buttons
 */
function showUserMenu() {
    const authButtons = document.getElementById('authButtons');
    const userMenu = document.getElementById('userMenu');
    const welcomeUser = document.getElementById('welcomeUser');
    
    if (authButtons) authButtons.classList.add('hidden');
    if (userMenu) userMenu.classList.remove('hidden');
    if (welcomeUser && currentUser) {
        welcomeUser.textContent = `Welcome, ${currentUser.name}!`;
    }
}

/**
 * Hide user menu and show auth buttons
 */
function hideUserMenu() {
    const authButtons = document.getElementById('authButtons');
    const userMenu = document.getElementById('userMenu');
    
    if (authButtons) authButtons.classList.remove('hidden');
    if (userMenu) userMenu.classList.add('hidden');
}

/**
 * Handle user login
 * @param {Event} event - Form submit event
 */
function login(event) {
    event.preventDefault();
    
    /** @type {HTMLInputElement|null} */
    const loginEmailElement = document.getElementById('loginEmail');
    /** @type {HTMLInputElement|null} */
    const loginPasswordElement = document.getElementById('loginPassword');
    
    if (!loginEmailElement || !loginPasswordElement) {
        showNotification('Login form elements not found!', 'error');
        return;
    }
    
    const email = loginEmailElement.value.trim();
    const password = loginPasswordElement.value;
    
    // Validate inputs
    if (!email || !password) {
        showNotification('Please fill in all fields!', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address!', 'error');
        return;
    }
    
    // Get users from localStorage
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Find user with matching credentials
    const user = users.find(u => u.email === email && u.password === password);
    
    if (user) {
        // Successful login
        isLoggedIn = true;
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(user));
        showUserMenu();
        closeModal('loginModal');
        showNotification('Login successful!', 'success');
        
        // Clear form
        /** @type {HTMLFormElement|null} */
        const loginForm = document.getElementById('loginForm');
        if (loginForm) {
            loginForm.reset();
        }
    } else {
        showNotification('Invalid email or password!', 'error');
    }
}

/**
 * Handle user registration
 * @param {Event} event - Form submit event
 */
function register(event) {
    event.preventDefault();
    
    /** @type {HTMLInputElement|null} */
    const registerNameElement = document.getElementById('registerName');
    /** @type {HTMLInputElement|null} */
    const registerEmailElement = document.getElementById('registerEmail');
    /** @type {HTMLInputElement|null} */
    const registerPasswordElement = document.getElementById('registerPassword');
    
    if (!registerNameElement || !registerEmailElement || !registerPasswordElement) {
        showNotification('Registration form elements not found!', 'error');
        return;
    }
    
    const name = registerNameElement.value.trim();
    const email = registerEmailElement.value.trim();
    const password = registerPasswordElement.value;
    
    // Validate inputs
    if (!name || !email || !password) {
        showNotification('Please fill in all fields!', 'error');
        return;
    }
    
    if (name.length < 2) {
        showNotification('Name must be at least 2 characters long!', 'error');
        return;
    }
    
    if (!isValidEmail(email)) {
        showNotification('Please enter a valid email address!', 'error');
        return;
    }
    
    const passwordValidation = validatePassword(password);
    if (!passwordValidation.isValid) {
        showNotification(passwordValidation.message, 'error');
        return;
    }
    
    // Get existing users
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    
    // Check if user already exists
    if (users.find(u => u.email === email)) {
        showNotification('User already exists with this email!', 'error');
        return;
    }
    
    // Create new user
    const newUser = {
        id: Date.now().toString(),
        name: name,
        email: email,
        password: password, // In production, this should be hashed
        createdAt: new Date().toISOString(),
        savedArticles: []
    };
    
    // Save user
    users.push(newUser);
    localStorage.setItem('users', JSON.stringify(users));
    
    showNotification('Registration successful! Please login.', 'success');
    switchModal('registerModal', 'loginModal');
    
    // Clear form
    /** @type {HTMLFormElement|null} */
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.reset();
    }
}

/**
 * Handle user logout
 */
function logout() {
    isLoggedIn = false;
    currentUser = null;
    localStorage.removeItem('currentUser');
    hideUserMenu();
    showNotification('Logged out successfully!', 'success');
    
    // Refresh news to hide personalized features
    if (typeof loadNews === 'function') {
        loadNews();
    }
}

/**
 * Open modal dialog
 * @param {string} modalId - ID of the modal to open
 */
function openModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
        
        // Focus on first input field
        /** @type {HTMLInputElement|null} */
        const firstInput = modal.querySelector('input[type="text"], input[type="email"]');
        if (firstInput) {
            setTimeout(() => firstInput.focus(), 100);
        }
    }
}

/**
 * Close modal dialog
 * @param {string} modalId - ID of the modal to close
 */
function closeModal(modalId) {
    const modal = document.getElementById(modalId);
    if (modal) {
        modal.classList.add('hidden');
        document.body.style.overflow = 'auto';
        
        // Clear any error states
        const inputs = modal.querySelectorAll('input');
        inputs.forEach(input => {
            input.classList.remove('error');
        });
    }
}

/**
 * Switch from one modal to another
 * @param {string} currentModalId - ID of current modal
 * @param {string} targetModalId - ID of target modal
 */
function switchModal(currentModalId, targetModalId) {
    closeModal(currentModalId);
    setTimeout(() => {
        openModal(targetModalId);
    }, 100);
}

/**
 * Save article for current user
 * @param {number} articleIndex - Index of article in current articles array
 */
function saveArticle(articleIndex) {
    if (!isLoggedIn) {
        showNotification('Please login to save articles!', 'error');
        openModal('loginModal');
        return;
    }
    
    // Check if allArticles is defined (from news.js)
    if (typeof allArticles === 'undefined' || !allArticles[articleIndex]) {
        showNotification('Article not found!', 'error');
        return;
    }
    
    const article = allArticles[articleIndex];
    const savedKey = `savedArticles_${currentUser.email}`;
    let savedArticles = JSON.parse(localStorage.getItem(savedKey) || '[]');
    
    // Check if article is already saved
    const alreadySaved = savedArticles.find(saved => saved.title === article.title);
    if (alreadySaved) {
        showNotification('Article already saved!', 'info');
        return;
    }
    
    // Add timestamp to saved article
    const savedArticle = {
        ...article,
        savedAt: new Date().toISOString()
    };
    
    savedArticles.push(savedArticle);
    localStorage.setItem(savedKey, JSON.stringify(savedArticles));
    showNotification('Article saved successfully!', 'success');
    
    // Update button state
    const saveButton = document.querySelector(`button[onclick="saveArticle(${articleIndex})"]`);
    if (saveButton) {
        saveButton.innerHTML = '<i class="fas fa-bookmark text-red-600"></i>';
        saveButton.setAttribute('title', 'Article saved');
    }
}

/**
 * Get saved articles for current user
 * @returns {Array} Array of saved articles
 */
function getSavedArticles() {
    if (!isLoggedIn) return [];
    
    const savedKey = `savedArticles_${currentUser.email}`;
    return JSON.parse(localStorage.getItem(savedKey) || '[]');
}

/**
 * Remove saved article
 * @param {string} articleTitle - Title of article to remove
 */
function removeSavedArticle(articleTitle) {
    if (!isLoggedIn) return;
    
    const savedKey = `savedArticles_${currentUser.email}`;
    let savedArticles = JSON.parse(localStorage.getItem(savedKey) || '[]');
    
    savedArticles = savedArticles.filter(article => article.title !== articleTitle);
    localStorage.setItem(savedKey, JSON.stringify(savedArticles));
    showNotification('Article removed from saved list!', 'success');
}

/**
 * Check if article is saved
 * @param {string} articleTitle - Title of article to check
 * @returns {boolean} True if article is saved
 */
function isArticleSaved(articleTitle) {
    if (!isLoggedIn) return false;
    
    const savedKey = `savedArticles_${currentUser.email}`;
    const savedArticles = JSON.parse(localStorage.getItem(savedKey) || '[]');
    
    return savedArticles.some(article => article.title === articleTitle);
}

// Event Listeners
document.addEventListener('DOMContentLoaded', function() {
    // Close modals when clicking outside
    window.addEventListener('click', function(event) {
        const modals = document.querySelectorAll('[id$="Modal"]');
        modals.forEach(modal => {
            if (event.target === modal) {
                closeModal(modal.id);
            }
        });
    });
    
    // Close modals with Escape key
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            const visibleModal = document.querySelector('[id$="Modal"]:not(.hidden)');
            if (visibleModal) {
                closeModal(visibleModal.id);
            }
        }
    });
    
    // Add form validation on input
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        const inputs = loginForm.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateInput(this);
            });
        });
    }
    
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        const inputs = registerForm.querySelectorAll('input');
        inputs.forEach(input => {
            input.addEventListener('blur', function() {
                validateInput(this);
            });
        });
    }
});

/**
 * Validate individual input field
 * @param {HTMLInputElement} input - Input element to validate
 */
function validateInput(input) {
    const value = input.value.trim();
    let isValid = true;
    let message = '';
    
    // Remove previous error state
    input.classList.remove('error');
    const parentNode = input.parentNode;
    if (parentNode) {
        const errorMessage = parentNode.querySelector('.error-message');
        if (errorMessage) {
            errorMessage.remove();
        }
    }
    
    // Validate based on input type
    if (input.type === 'email' && value) {
        if (!isValidEmail(value)) {
            isValid = false;
            message = 'Please enter a valid email address';
        }
    } else if (input.type === 'password' && value) {
        const validation = validatePassword(value);
        if (!validation.isValid) {
            isValid = false;
            message = validation.message;
        }
    } else if (input.id === 'registerName' && value) {
        if (value.length < 2) {
            isValid = false;
            message = 'Name must be at least 2 characters long';
        }
    }
    
    // Show error if invalid
    if (!isValid && parentNode) {
        input.classList.add('error');
        const errorDiv = document.createElement('div');
        errorDiv.className = 'error-message';
        errorDiv.textContent = message;
        parentNode.appendChild(errorDiv);
    }
    
    return isValid;
}