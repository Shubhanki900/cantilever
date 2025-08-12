// Main Application Initialization for Cantilever News

/**
 * Initialize the application when DOM is loaded
 */
document.addEventListener('DOMContentLoaded', function() {
    console.log('Cantilever News - Initializing application...');
    
    // Initialize authentication
    initializeAuth();
    
    // Initialize news functionality
    initializeNews();
    
    // Initialize UI interactions
    initializeUI();
    
    // Initialize accessibility features
    initializeAccessibility();
    
    console.log('Cantilever News - Application initialized successfully');
});

/**
 * Initialize authentication functionality
 */
function initializeAuth() {
    console.log('Initializing authentication...');
    
    // Check if user is already logged in
    checkAuthStatus();
    
    // Set up form submissions
    const loginForm = document.getElementById('loginForm');
    if (loginForm) {
        loginForm.addEventListener('submit', login);
    }
    
    const registerForm = document.getElementById('registerForm');
    if (registerForm) {
        registerForm.addEventListener('submit', register);
    }
}

/**
 * Initialize news functionality
 */
function initializeNews() {
    console.log('Initializing news functionality...');
    
    // Load initial news
    loadNews();
    
    // Set up search functionality
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                searchNews();
            }
        });
        
        // Optional: Add search suggestions
        searchInput.addEventListener('focus', function() {
            this.setAttribute('placeholder', 'Try: technology, health, business...');
        });
        
        searchInput.addEventListener('blur', function() {
            this.setAttribute('placeholder', 'Search for news topics...');
        });
    }
    
    // Set up filter change listeners
    const categoryFilter = document.getElementById('categoryFilter');
    if (categoryFilter) {
        categoryFilter.addEventListener('change', filterByCategory);
    }
    
    const sortFilter = document.getElementById('sortFilter');
    if (sortFilter) {
        sortFilter.addEventListener('change', sortNews);
    }
}

/**
 * Initialize UI interactions and event listeners
 */
function initializeUI() {
    console.log('Initializing UI interactions...');
    
    // Mobile menu toggle
    const mobileMenuButton = document.querySelector('.md\\:hidden button');
    if (mobileMenuButton) {
        mobileMenuButton.addEventListener('click', toggleMobileMenu);
    }
    
    // Modal close functionality
    setupModalListeners();
    
    // Smooth scrolling for anchor links
    setupSmoothScrolling();
    
    // Keyboard navigation
    setupKeyboardNavigation();
    
    // Add loading states to buttons
    setupButtonLoadingStates();
    
    // Add intersection observer for animations
    setupScrollAnimations();
}

/**
 * Initialize accessibility features
 */
function initializeAccessibility() {
    console.log('Initializing accessibility features...');
    
    // Add ARIA labels and descriptions
    addAriaLabels();
    
    // Set up skip navigation
    setupSkipNavigation();
    
    // Add focus management
    setupFocusManagement();
    
    // Add screen reader announcements
    setupScreenReaderAnnouncements();
}

/**
 * Toggle mobile menu
 */
function toggleMobileMenu() {
    const mobileMenu = document.getElementById('mobileMenu');
    const menuButton = document.querySelector('.md\\:hidden button i');
    
    if (mobileMenu) {
        const isHidden = mobileMenu.classList.contains('hidden');
        
        if (isHidden) {
            mobileMenu.classList.remove('hidden');
            menuButton.classList.remove('fa-bars');
            menuButton.classList.add('fa-times');
        } else {
            mobileMenu.classList.add('hidden');
            menuButton.classList.remove('fa-times');
            menuButton.classList.add('fa-bars');
        }
    } else {
        // Create mobile menu if it doesn't exist
        createMobileMenu();
    }
}

/**
 * Create mobile menu dynamically
 */
function createMobileMenu() {
    const header = document.querySelector('header nav');
    const mobileMenu = document.createElement('div');
    mobileMenu.id = 'mobileMenu';
    mobileMenu.className = 'md:hidden bg-white border-t border-gray-200 py-4';
    
    mobileMenu.innerHTML = `
        <div class="container mx-auto px-4">
            <div class="flex flex-col space-y-4">
                <a href="#" class="text-gray-600 hover:text-blue-600 transition duration-300">Home</a>
                <a href="#" class="text-gray-600 hover:text-blue-600 transition duration-300">Categories</a>
                <a href="#" class="text-gray-600 hover:text-blue-600 transition duration-300">About</a>
                <div class="pt-4 border-t border-gray-200">
                    <div id="mobileAuthButtons" class="flex flex-col space-y-2">
                        <button onclick="openModal('loginModal')" class="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition duration-300">
                            Login
                        </button>
                        <button onclick="openModal('registerModal')" class="border border-blue-600 text-blue-600 px-4 py-2 rounded-lg hover:bg-blue-50 transition duration-300">
                            Register
                        </button>
                    </div>
                    <div id="mobileUserMenu" class="hidden">
                        <span id="mobileWelcomeUser" class="text-gray-700 block mb-2"></span>
                        <button onclick="logout()" class="text-red-600 hover:text-red-700">
                            <i class="fas fa-sign-out-alt"></i> Logout
                        </button>
                    </div>
                </div>
            </div>
        </div>
    `;
    
    header.appendChild(mobileMenu);
}

/**
 * Set up modal event listeners
 */
function setupModalListeners() {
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
}

/**
 * Set up smooth scrolling for anchor links
 */
function setupSmoothScrolling() {
    const links = document.querySelectorAll('a[href^="#"]');
    links.forEach(link => {
        link.addEventListener('click', function(e) {
            const href = this.getAttribute('href');
            if (href === '#') return;
            
            e.preventDefault();
            const target = document.querySelector(href);
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

/**
 * Set up keyboard navigation
 */
function setupKeyboardNavigation() {
    // Add keyboard navigation for cards
    const cards = document.querySelectorAll('.card-hover');
    cards.forEach((card, index) => {
        card.setAttribute('tabindex', '0');
        card.setAttribute('role', 'article');
        
        card.addEventListener('keydown', function(e) {
            if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                const readMoreLink = card.querySelector('a');
                if (readMoreLink) {
                    readMoreLink.click();
                }
            }
        });
    });
}

/**
 * Set up button loading states
 */
function setupButtonLoadingStates() {
    const buttons = document.querySelectorAll('button[onclick]');
    buttons.forEach(button => {
        const originalOnClick = button.getAttribute('onclick');
        button.addEventListener('click', function() {
            // Add loading state
            this.classList.add('loading');
            this.disabled = true;
            
            // Remove loading state after a short delay
            setTimeout(() => {
                this.classList.remove('loading');
                this.disabled = false;
            }, 300);
        });
    });
}

/**
 * Set up scroll animations using Intersection Observer
 */
function setupScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    // Observe news cards
    const cards = document.querySelectorAll('.card-hover');
    cards.forEach(card => {
        card.style.opacity = '0';
        card.style.transform = 'translateY(20px)';
        card.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(card);
    });
}

/**
 * Add ARIA labels for accessibility
 */
function addAriaLabels() {
    // Add ARIA labels to navigation
    const nav = document.querySelector('nav');
    if (nav) {
        nav.setAttribute('aria-label', 'Main navigation');
    }
    
    // Add ARIA labels to form elements
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        const formTitle = form.querySelector('h3');
        if (formTitle) {
            const titleId = 'form-title-' + Math.random().toString(36).substr(2, 9);
            formTitle.id = titleId;
            form.setAttribute('aria-labelledby', titleId);
        }
    });
    
    // Add ARIA labels to buttons
    const buttons = document.querySelectorAll('button');
    buttons.forEach(button => {
        if (!button.getAttribute('aria-label') && !button.textContent.trim()) {
            const icon = button.querySelector('i');
            if (icon) {
                if (icon.classList.contains('fa-search')) {
                    button.setAttribute('aria-label', 'Search');
                } else if (icon.classList.contains('fa-times')) {
                    button.setAttribute('aria-label', 'Close');
                } else if (icon.classList.contains('fa-share-alt')) {
                    button.setAttribute('aria-label', 'Share article');
                } else if (icon.classList.contains('fa-bookmark')) {
                    button.setAttribute('aria-label', 'Save article');
                }
            }
        }
    });
}

/**
 * Set up skip navigation for accessibility
 */
function setupSkipNavigation() {
    const skipLink = document.createElement('a');
    skipLink.href = '#main-content';
    skipLink.textContent = 'Skip to main content';
    skipLink.className = 'sr-only focus:not-sr-only focus:absolute focus:top-4 focus:left-4 bg-blue-600 text-white px-4 py-2 rounded z-50';
    
    // Add skip link CSS
    const style = document.createElement('style');
    style.textContent = `
        .sr-only {
            position: absolute;
            width: 1px;
            height: 1px;
            padding: 0;
            margin: -1px;
            overflow: hidden;
            clip: rect(0, 0, 0, 0);
            white-space: nowrap;
            border: 0;
        }
        .focus\\:not-sr-only:focus {
            position: static;
            width: auto;
            height: auto;
            padding: 0.5rem 1rem;
            margin: 0;
            overflow: visible;
            clip: auto;
            white-space: normal;
        }
    `;
    document.head.appendChild(style);
    
    document.body.insertBefore(skipLink, document.body.firstChild);
    
    // Add main content ID
    const newsSection = document.querySelector('section.py-12');
    if (newsSection) {
        newsSection.id = 'main-content';
        newsSection.setAttribute('role', 'main');
    }
}

/**
 * Set up focus management
 */
function setupFocusManagement() {
    // Store the element that triggered modal opening
    let modalTrigger = null;
    
    // Override openModal to store trigger
    const originalOpenModal = window.openModal;
    window.openModal = function(modalId) {
        modalTrigger = document.activeElement;
        originalOpenModal(modalId);
        
        // Focus on first input in modal
        setTimeout(() => {
            const modal = document.getElementById(modalId);
            const firstInput = modal.querySelector('input, button');
            if (firstInput) {
                firstInput.focus();
            }
        }, 100);
    };
    
    // Override closeModal to restore focus
    const originalCloseModal = window.closeModal;
    window.closeModal = function(modalId) {
        originalCloseModal(modalId);
        
        // Restore focus to trigger element
        if (modalTrigger) {
            modalTrigger.focus();
            modalTrigger = null;
        }
    };
}

/**
 * Set up screen reader announcements
 */
function setupScreenReaderAnnouncements() {
    // Create live region for announcements
    const liveRegion = document.createElement('div');
    liveRegion.id = 'live-region';
    liveRegion.setAttribute('aria-live', 'polite');
    liveRegion.setAttribute('aria-atomic', 'true');
    liveRegion.className = 'sr-only';
    document.body.appendChild(liveRegion);
    
    // Override showNotification to include screen reader announcements
    const originalShowNotification = window.showNotification;
    window.showNotification = function(message, type) {
        originalShowNotification(message, type);
        
        // Announce to screen readers
        liveRegion.textContent = message;
        setTimeout(() => {
            liveRegion.textContent = '';
        }, 1000);
    };
}

/**
 * Handle application errors gracefully
 */
window.addEventListener('error', function(event) {
    console.error('Application error:', event.error);
    showNotification('An error occurred. Please refresh the page.', 'error');
});

/**
 * Handle unhandled promise rejections
 */
window.addEventListener('unhandledrejection', function(event) {
    console.error('Unhandled promise rejection:', event.reason);
    showNotification('An error occurred while loading content.', 'error');
});

/**
 * Performance monitoring
 */
window.addEventListener('load', function() {
    // Log performance metrics
    if (window.performance && window.performance.timing) {
        const loadTime = window.performance.timing.loadEventEnd - window.performance.timing.navigationStart;
        console.log(`Page loaded in ${loadTime}ms`);
    }
});

/**
 * Service worker registration (for future PWA features)
 */
if ('serviceWorker' in navigator) {
    window.addEventListener('load', function() {
        // Uncomment when you have a service worker file
        // navigator.serviceWorker.register('/sw.js')
        //     .then(function(registration) {
        //         console.log('SW registered: ', registration);
        //     })
        //     .catch(function(registrationError) {
        //         console.log('SW registration failed: ', registrationError);
        //     });
    });
}