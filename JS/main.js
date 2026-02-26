// ACI Institute Website - Main JavaScript File
// Professional bilingual website with smooth interactions

class ACIWebsite {
    constructor() {
        this.currentLanguage = 'en';
        this.isRTL = false;
        this.init();
    }

    init() {
        this.setupEventListeners();
        this.setupScrollEffects();
        this.setupLanguageToggle();
        this.setupMobileMenu();
        this.setupFormHandling();
        this.setupRegisterModal();
        this.setupAnimations();
        this.loadLanguage();
    }

    setupEventListeners() {
        // Header scroll effect
        window.addEventListener('scroll', () => this.handleScroll());
        
        // Smooth scrolling for navigation links
        document.querySelectorAll('a[href^="#"]').forEach(link => {
            link.addEventListener('click', (e) => this.handleSmoothScroll(e));
        });

        // Form submission
        const contactForm = document.querySelector('.form');
        if (contactForm) {
            contactForm.addEventListener('submit', (e) => this.handleFormSubmit(e));
        }

        // Keyboard navigation
        document.addEventListener('keydown', (e) => this.handleKeyboardNavigation(e));
    }

    setupScrollEffects() {
        // Intersection Observer for animations
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observe elements for animation
        document.querySelectorAll('.feature-card, .objective-item, .contact-item').forEach(el => {
            observer.observe(el);
        });
    }

    setupLanguageToggle() {
        const langToggle = document.getElementById('langToggle');
        if (langToggle) {
            langToggle.addEventListener('click', () => this.toggleLanguage());
        }
    }

    setupMobileMenu() {
        const mobileToggle = document.getElementById('mobileMenuToggle');
        const nav = document.querySelector('.nav');
        
        if (mobileToggle && nav) {
            mobileToggle.addEventListener('click', () => {
                nav.classList.toggle('mobile-open');
                mobileToggle.classList.toggle('active');
                document.body.classList.toggle('menu-open');
            });

            // Close mobile menu when clicking on links
            document.querySelectorAll('.nav-link').forEach(link => {
                link.addEventListener('click', () => {
                    nav.classList.remove('mobile-open');
                    mobileToggle.classList.remove('active');
                    document.body.classList.remove('menu-open');
                });
            });

            // Close mobile menu when clicking outside
            document.addEventListener('click', (e) => {
                if (!nav.contains(e.target) && !mobileToggle.contains(e.target)) {
                    nav.classList.remove('mobile-open');
                    mobileToggle.classList.remove('active');
                    document.body.classList.remove('menu-open');
                }
            });
        }
    }

    setupFormHandling() {
        // Form field animations
        document.querySelectorAll('.form-group input, .form-group textarea').forEach(field => {
            field.addEventListener('focus', () => {
                field.parentElement.classList.add('focused');
            });

            field.addEventListener('blur', () => {
                if (!field.value) {
                    field.parentElement.classList.remove('focused');
                }
            });

            // Check if field has value on load
            if (field.value) {
                field.parentElement.classList.add('focused');
            }
        });
    }

    /* Registration modal: open/close handlers and submit feedback */
    setupRegisterModal() {
        const openBtn = document.getElementById('openRegister');
        const modal = document.getElementById('registerModal');
        if (!openBtn || !modal) return;

        const closeBtn = modal.querySelector('.modal-close');
        const form = modal.querySelector('form.register-form');

        openBtn.addEventListener('click', (e) => {
            e.preventDefault();
            this.openRegisterModal();
        });

        if (closeBtn) closeBtn.addEventListener('click', () => this.closeRegisterModal());

        modal.addEventListener('click', (e) => {
            if (e.target === modal) this.closeRegisterModal();
        });

        if (form) form.addEventListener('submit', (e) => this.handleRegisterSubmit(e));
    }

    openRegisterModal() {
        const modal = document.getElementById('registerModal');
        if (!modal) return;
        modal.classList.add('open');
        document.body.classList.add('no-scroll');
        const openBtn = document.getElementById('openRegister');
        if (openBtn) {
            openBtn.classList.add('btn-clicked');
            setTimeout(() => openBtn.classList.remove('btn-clicked'), 300);
        }
    }

    closeRegisterModal() {
        const modal = document.getElementById('registerModal');
        if (!modal) return;
        modal.classList.remove('open');
        document.body.classList.remove('no-scroll');
    }

    handleRegisterSubmit(e) {
        e.preventDefault();
        const form = e.target;
        const submitButton = form.querySelector('button[type="submit"]');
        if (!submitButton) return;

        const originalText = submitButton.textContent;
        submitButton.textContent = this.currentLanguage === 'en' ? 'Creating...' : 'جاري الإنشاء...';
        submitButton.disabled = true;
        submitButton.classList.add('loading');

        // Simulate network flow + subtle animation
        setTimeout(() => {
            // success
            this.showNotification(
                this.currentLanguage === 'en' ? 'Account created — check your email!' : 'تم إنشاء الحساب — تحقق من بريدك الإلكتروني!',
                'success'
            );

            form.reset();
            document.querySelectorAll('.form-group').forEach(group => group.classList.remove('focused'));

            submitButton.classList.remove('loading');
            submitButton.disabled = false;
            submitButton.textContent = originalText;

            // close modal after a short pause to let animation show
            setTimeout(() => this.closeRegisterModal(), 600);
        }, 1400);
    }

    setupAnimations() {
        // Add animation classes to elements
        const animateElements = document.querySelectorAll('.feature-card, .objective-item');
        animateElements.forEach((el, index) => {
            el.style.animationDelay = `${index * 0.1}s`;
        });
    }

    handleScroll() {
        const header = document.querySelector('.header');
        const scrollY = window.scrollY;

        if (scrollY > 100) {
            header.classList.add('scrolled');
        } else {
            header.classList.remove('scrolled');
        }

        // Update active navigation link
        this.updateActiveNavLink();
    }

    updateActiveNavLink() {
        const sections = document.querySelectorAll('section[id]');
        const navLinks = document.querySelectorAll('.nav-link');
        
        let currentSection = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 100;
            const sectionHeight = section.offsetHeight;
            
            if (window.scrollY >= sectionTop && window.scrollY < sectionTop + sectionHeight) {
                currentSection = section.getAttribute('id');
            }
        });

        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === `#${currentSection}`) {
                link.classList.add('active');
            }
        });
    }

    handleSmoothScroll(e) {
        e.preventDefault();
        const targetId = e.target.getAttribute('href');
        const targetSection = document.querySelector(targetId);
        
        if (targetSection) {
            const headerHeight = document.querySelector('.header').offsetHeight;
            const targetPosition = targetSection.offsetTop - headerHeight;
            
            window.scrollTo({
                top: targetPosition,
                behavior: 'smooth'
            });
        }
    }

    toggleLanguage() {
        this.currentLanguage = this.currentLanguage === 'en' ? 'ar' : 'en';
        this.isRTL = this.currentLanguage === 'ar';
        
        // Update HTML attributes
        document.documentElement.lang = this.currentLanguage;
        document.documentElement.dir = this.isRTL ? 'rtl' : 'ltr';
        
        // Update body class
        document.body.classList.toggle('rtl', this.isRTL);
        
        // Update all elements with data attributes
        this.updateLanguageContent();
        
        // Update language toggle button
        this.updateLanguageToggle();
        
        // Save language preference
        localStorage.setItem('aci-language', this.currentLanguage);
        
        // Trigger custom event
        document.dispatchEvent(new CustomEvent('languageChanged', {
            detail: { language: this.currentLanguage, isRTL: this.isRTL }
        }));
    }

    updateLanguageContent() {
        const elements = document.querySelectorAll('[data-en][data-ar]');
        
        elements.forEach(element => {
            const text = element.getAttribute(`data-${this.currentLanguage}`);
            if (text) {
                element.textContent = text;
            }
        });

        // Update form placeholders
        this.updateFormPlaceholders();
    }

    updateFormPlaceholders() {
        const formGroups = document.querySelectorAll('.form-group');
        formGroups.forEach(group => {
            const input = group.querySelector('input, textarea');
            const label = group.querySelector('.form-label');
            
            if (input && label) {
                const placeholder = label.getAttribute(`data-${this.currentLanguage}`);
                if (placeholder) {
                    input.placeholder = placeholder;
                }
            }
        });
    }

    updateLanguageToggle() {
        const langToggle = document.getElementById('langToggle');
        const langText = langToggle.querySelector('.lang-text');
        
        if (langText) {
            const newText = this.currentLanguage === 'en' ? 'عربي' : 'English';
            langText.textContent = newText;
        }
    }

    loadLanguage() {
        const savedLanguage = localStorage.getItem('aci-language');
        if (savedLanguage && (savedLanguage === 'en' || savedLanguage === 'ar')) {
            this.currentLanguage = savedLanguage;
            this.isRTL = savedLanguage === 'ar';
            
            document.documentElement.lang = this.currentLanguage;
            document.documentElement.dir = this.isRTL ? 'rtl' : 'ltr';
            document.body.classList.toggle('rtl', this.isRTL);
            
            this.updateLanguageContent();
            this.updateLanguageToggle();
        }
    }

    handleFormSubmit(e) {
        e.preventDefault();
        
        const form = e.target;
        const formData = new FormData(form);
        const submitButton = form.querySelector('button[type="submit"]');
        
        // Show loading state
        const originalText = submitButton.textContent;
        submitButton.textContent = this.currentLanguage === 'en' ? 'Sending...' : 'جاري الإرسال...';
        submitButton.disabled = true;
        
        // Simulate form submission (replace with actual form handling)
        setTimeout(() => {
            this.showNotification(
                this.currentLanguage === 'en' 
                    ? 'Message sent successfully!' 
                    : 'تم إرسال الرسالة بنجاح!',
                'success'
            );
            
            form.reset();
            document.querySelectorAll('.form-group').forEach(group => {
                group.classList.remove('focused');
            });
            
            submitButton.textContent = originalText;
            submitButton.disabled = false;
        }, 2000);
    }

    showNotification(message, type = 'info') {
        // Remove existing notifications
        const existingNotification = document.querySelector('.notification');
        if (existingNotification) {
            existingNotification.remove();
        }
        
        // Create notification element
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        // Style the notification
        Object.assign(notification.style, {
            position: 'fixed',
            top: '20px',
            right: '20px',
            padding: '1rem 2rem',
            borderRadius: '8px',
            color: 'white',
            fontWeight: '500',
            zIndex: '10000',
            transform: 'translateX(100%)',
            transition: 'transform 0.3s ease',
            backgroundColor: type === 'success' ? '#2E7D32' : '#1976D2'
        });
        
        document.body.appendChild(notification);
        
        // Animate in
        setTimeout(() => {
            notification.style.transform = 'translateX(0)';
        }, 100);
        
        // Auto remove after 5 seconds
        setTimeout(() => {
            notification.style.transform = 'translateX(100%)';
            setTimeout(() => {
                if (notification.parentNode) {
                    notification.remove();
                }
            }, 300);
        }, 5000);
    }

    handleKeyboardNavigation(e) {
        // ESC key closes mobile menu
        if (e.key === 'Escape') {
            const nav = document.querySelector('.nav');
            const mobileToggle = document.getElementById('mobileMenuToggle');
            
            if (nav && nav.classList.contains('mobile-open')) {
                nav.classList.remove('mobile-open');
                mobileToggle.classList.remove('active');
                document.body.classList.remove('menu-open');
            }
        }
        
        // Enter key on language toggle
        if (e.key === 'Enter' && e.target.id === 'langToggle') {
            this.toggleLanguage();
        }
    }
}

// Utility functions
const utils = {
    // Debounce function for performance optimization
    debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    },

    // Throttle function for scroll events
    throttle(func, limit) {
        let inThrottle;
        return function() {
            const args = arguments;
            const context = this;
            if (!inThrottle) {
                func.apply(context, args);
                inThrottle = true;
                setTimeout(() => inThrottle = false, limit);
            }
        };
    },

    // Check if element is in viewport
    isInViewport(element) {
        const rect = element.getBoundingClientRect();
        return (
            rect.top >= 0 &&
            rect.left >= 0 &&
            rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) &&
            rect.right <= (window.innerWidth || document.documentElement.clientWidth)
        );
    },

    // Format phone number
    formatPhoneNumber(phoneNumber) {
        const cleaned = phoneNumber.replace(/\D/g, '');
        const match = cleaned.match(/^(\d{3})(\d{3})(\d{4})$/);
        if (match) {
            return '(' + match[1] + ') ' + match[2] + '-' + match[3];
        }
        return phoneNumber;
    },

    // Validate email
    validateEmail(email) {
        const re = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        return re.test(email);
    }
};

// Performance optimizations
const performanceOptimizations = {
    // Lazy load images
    lazyLoadImages() {
        const images = document.querySelectorAll('img[data-src]');
        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.classList.remove('lazy');
                    imageObserver.unobserve(img);
                }
            });
        });

        images.forEach(img => imageObserver.observe(img));
    },

    // Preload critical resources
    preloadResources() {
        const criticalImages = [
            'images/ACI.jpg'
        ];

        criticalImages.forEach(src => {
            const link = document.createElement('link');
            link.rel = 'preload';
            link.as = 'image';
            link.href = src;
            document.head.appendChild(link);
        });
    }
};

// Initialize the website when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    // Initialize main website functionality
    window.aciWebsite = new ACIWebsite();
    
    // Initialize performance optimizations
    performanceOptimizations.lazyLoadImages();
    performanceOptimizations.preloadResources();
    
    // Add loading complete class
    document.body.classList.add('loaded');
    
    // Log initialization
    console.log('ACI Institute Website initialized successfully');
});

// Handle page visibility changes
document.addEventListener('visibilitychange', () => {
    if (document.hidden) {
        // Page is hidden, pause animations or reduce activity
        document.body.classList.add('page-hidden');
    } else {
        // Page is visible, resume normal activity
        document.body.classList.remove('page-hidden');
    }
});

// Handle window resize
window.addEventListener('resize', utils.debounce(() => {
    // Recalculate layouts if needed
    const event = new CustomEvent('windowResize');
    document.dispatchEvent(event);
}, 250));

// Export for potential module usage
if (typeof module !== 'undefined' && module.exports) {
    module.exports = { ACIWebsite, utils, performanceOptimizations };
}
