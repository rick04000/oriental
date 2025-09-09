// New Oriental Food City - Interactive Features
// Vanilla JavaScript for enhanced user experience

(function() {
    'use strict';

    // DOM Elements
    const navToggle = document.querySelector('.nav__toggle');
    const navMenu = document.querySelector('.nav__menu');
    const tabs = document.querySelectorAll('.tab');
    const tabPanels = document.querySelectorAll('.tab-panel');
    const galleryItems = document.querySelectorAll('.gallery-item');
    const lightbox = document.getElementById('lightbox');
    const lightboxImage = document.getElementById('lightbox-image');
    const lightboxClose = document.querySelector('.lightbox__close');
    const copyAddressBtn = document.getElementById('copy-address');
    const toast = document.getElementById('toast');
    const reviewTrack = document.querySelector('.review-track');
    const reviewBtns = document.querySelectorAll('.review-btn');

    // Initialize all features when DOM is loaded
    document.addEventListener('DOMContentLoaded', function() {
        initMobileMenu();
        initTabs();
        initLightbox();
        initCopyAddress();
        initHoursHighlight();
        initSmoothScroll();
        initReviewCarousel();
        initReducedMotion();
    });

    // Mobile Menu Toggle
    function initMobileMenu() {
        if (!navToggle || !navMenu) return;

        navToggle.addEventListener('click', function() {
            const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
            
            navToggle.setAttribute('aria-expanded', !isExpanded);
            navMenu.classList.toggle('active');
            
            // Animate hamburger lines
            const lines = navToggle.querySelectorAll('.nav__toggle-line');
            lines.forEach((line, index) => {
                if (!isExpanded) {
                    if (index === 0) line.style.transform = 'rotate(45deg) translate(5px, 5px)';
                    if (index === 1) line.style.opacity = '0';
                    if (index === 2) line.style.transform = 'rotate(-45deg) translate(7px, -6px)';
                } else {
                    line.style.transform = '';
                    line.style.opacity = '';
                }
            });
        });

        // Close menu when clicking on links
        const navLinks = navMenu.querySelectorAll('.nav__link');
        navLinks.forEach(link => {
            link.addEventListener('click', () => {
                navMenu.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                
                // Reset hamburger lines
                const lines = navToggle.querySelectorAll('.nav__toggle-line');
                lines.forEach(line => {
                    line.style.transform = '';
                    line.style.opacity = '';
                });
            });
        });

        // Close menu on escape key
        document.addEventListener('keydown', function(e) {
            if (e.key === 'Escape' && navMenu.classList.contains('active')) {
                navMenu.classList.remove('active');
                navToggle.setAttribute('aria-expanded', 'false');
                navToggle.focus();
            }
        });
    }

    // Accessible Tabs
    function initTabs() {
        if (!tabs.length) return;

        tabs.forEach((tab, index) => {
            tab.addEventListener('click', () => switchTab(index));
            
            // Keyboard navigation
            tab.addEventListener('keydown', (e) => {
                let newIndex = index;
                
                if (e.key === 'ArrowRight') {
                    newIndex = (index + 1) % tabs.length;
                } else if (e.key === 'ArrowLeft') {
                    newIndex = (index - 1 + tabs.length) % tabs.length;
                } else if (e.key === 'Home') {
                    newIndex = 0;
                } else if (e.key === 'End') {
                    newIndex = tabs.length - 1;
                }
                
                if (newIndex !== index) {
                    e.preventDefault();
                    switchTab(newIndex);
                    tabs[newIndex].focus();
                }
            });
        });
    }

    function switchTab(activeIndex) {
        tabs.forEach((tab, index) => {
            const isActive = index === activeIndex;
            tab.setAttribute('aria-selected', isActive);
            
            if (tabPanels[index]) {
                tabPanels[index].hidden = !isActive;
            }
        });
    }

    // Lightbox Gallery
    function initLightbox() {
        if (!galleryItems.length || !lightbox) return;

        galleryItems.forEach(item => {
            item.addEventListener('click', () => openLightbox(item));
            
            // Keyboard support
            item.addEventListener('keydown', (e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                    e.preventDefault();
                    openLightbox(item);
                }
            });
            
            // Make focusable
            item.setAttribute('tabindex', '0');
            item.setAttribute('role', 'button');
            item.setAttribute('aria-label', `View larger image: ${item.alt}`);
        });

        // Close lightbox
        if (lightboxClose) {
            lightboxClose.addEventListener('click', closeLightbox);
        }

        lightbox.addEventListener('click', (e) => {
            if (e.target === lightbox) closeLightbox();
        });

        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && lightbox.open) {
                closeLightbox();
            }
        });
    }

    function openLightbox(item) {
        if (!lightboxImage) return;
        
        lightboxImage.src = item.src;
        lightboxImage.alt = item.alt;
        
        // Use dialog if supported, fallback to manual display
        if (lightbox.showModal) {
            lightbox.showModal();
        } else {
            lightbox.style.display = 'flex';
            lightbox.open = true;
        }
        
        // Focus management
        lightboxClose?.focus();
        
        // Prevent body scroll
        document.body.style.overflow = 'hidden';
    }

    function closeLightbox() {
        if (lightbox.close) {
            lightbox.close();
        } else {
            lightbox.style.display = 'none';
            lightbox.open = false;
        }
        
        // Restore body scroll
        document.body.style.overflow = '';
        
        // Return focus to the gallery item that opened the lightbox
        const activeGalleryItem = document.querySelector('.gallery-item:focus');
        if (activeGalleryItem) {
            activeGalleryItem.focus();
        }
    }

    // Copy Address to Clipboard
    function initCopyAddress() {
        if (!copyAddressBtn) return;

        copyAddressBtn.addEventListener('click', async () => {
            const address = 'Heuvel Galerie, 5611 DK Eindhoven, Netherlands';
            
            try {
                if (navigator.clipboard && window.isSecureContext) {
                    await navigator.clipboard.writeText(address);
                } else {
                    // Fallback for older browsers
                    const textArea = document.createElement('textarea');
                    textArea.value = address;
                    textArea.style.position = 'fixed';
                    textArea.style.left = '-999999px';
                    textArea.style.top = '-999999px';
                    document.body.appendChild(textArea);
                    textArea.focus();
                    textArea.select();
                    document.execCommand('copy');
                    textArea.remove();
                }
                
                showToast('Address copied to clipboard!');
            } catch (err) {
                console.error('Failed to copy address:', err);
                showToast('Failed to copy address');
            }
        });
    }

    // Toast Notification
    function showToast(message) {
        if (!toast) return;
        
        toast.textContent = message;
        toast.classList.add('show');
        
        setTimeout(() => {
            toast.classList.remove('show');
        }, 3000);
    }

    // Highlight Current Day in Hours
    function initHoursHighlight() {
        const days = ['sunday', 'monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday'];
        const today = days[new Date().getDay()];
        const todayRow = document.querySelector(`[data-day="${today}"]`);
        
        if (todayRow) {
            todayRow.classList.add('today');
        }
    }

    // Smooth Scroll for Anchor Links
    function initSmoothScroll() {
        const anchorLinks = document.querySelectorAll('a[href^="#"]');
        
        anchorLinks.forEach(link => {
            link.addEventListener('click', (e) => {
                const targetId = link.getAttribute('href').substring(1);
                const targetElement = document.getElementById(targetId);
                
                if (targetElement) {
                    e.preventDefault();
                    
                    const headerHeight = document.querySelector('.header')?.offsetHeight || 0;
                    const targetPosition = targetElement.offsetTop - headerHeight - 20;
                    
                    // Check for reduced motion preference
                    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
                    
                    if (prefersReducedMotion) {
                        window.scrollTo(0, targetPosition);
                    } else {
                        window.scrollTo({
                            top: targetPosition,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    }

    // Review Carousel
    function initReviewCarousel() {
        if (!reviewTrack || !reviewBtns.length) return;

        let currentIndex = 0;
        const reviewCards = reviewTrack.querySelectorAll('.review-card');
        const totalReviews = reviewCards.length;

        reviewBtns.forEach(btn => {
            btn.addEventListener('click', () => {
                if (btn.classList.contains('review-btn--next')) {
                    currentIndex = (currentIndex + 1) % totalReviews;
                } else {
                    currentIndex = (currentIndex - 1 + totalReviews) % totalReviews;
                }
                
                updateCarousel();
            });
        });

        // Touch/swipe support
        let startX = 0;
        let currentX = 0;
        let isDragging = false;

        reviewTrack.addEventListener('touchstart', (e) => {
            startX = e.touches[0].clientX;
            isDragging = true;
        });

        reviewTrack.addEventListener('touchmove', (e) => {
            if (!isDragging) return;
            currentX = e.touches[0].clientX;
        });

        reviewTrack.addEventListener('touchend', () => {
            if (!isDragging) return;
            
            const diff = startX - currentX;
            const threshold = 50;
            
            if (Math.abs(diff) > threshold) {
                if (diff > 0) {
                    currentIndex = (currentIndex + 1) % totalReviews;
                } else {
                    currentIndex = (currentIndex - 1 + totalReviews) % totalReviews;
                }
                updateCarousel();
            }
            
            isDragging = false;
        });

        function updateCarousel() {
            const scrollAmount = currentIndex * reviewTrack.clientWidth;
            reviewTrack.scrollTo({
                left: scrollAmount,
                behavior: 'smooth'
            });
        }

        // Auto-scroll (pause on hover/focus)
        let autoScrollInterval;
        
        function startAutoScroll() {
            autoScrollInterval = setInterval(() => {
                currentIndex = (currentIndex + 1) % totalReviews;
                updateCarousel();
            }, 5000);
        }

        function stopAutoScroll() {
            clearInterval(autoScrollInterval);
        }

        // Start auto-scroll if user doesn't prefer reduced motion
        if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
            startAutoScroll();
            
            reviewTrack.addEventListener('mouseenter', stopAutoScroll);
            reviewTrack.addEventListener('mouseleave', startAutoScroll);
            reviewTrack.addEventListener('focusin', stopAutoScroll);
            reviewTrack.addEventListener('focusout', startAutoScroll);
        }
    }

    // Reduced Motion Support
    function initReducedMotion() {
        const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
        
        function handleReducedMotion(e) {
            if (e.matches) {
                // Disable animations
                document.documentElement.style.setProperty('--animation-duration', '0.01ms');
                document.documentElement.style.setProperty('--transition-duration', '0.01ms');
                
                // Stop marquee animation
                const marqueeTrack = document.querySelector('.marquee__track');
                if (marqueeTrack) {
                    marqueeTrack.style.animationPlayState = 'paused';
                }
                
                // Stop hero particles animation
                const heroParticles = document.querySelector('.hero__particles');
                if (heroParticles) {
                    heroParticles.style.animationPlayState = 'paused';
                }
            }
        }
        
        // Check on load and when preference changes
        handleReducedMotion(prefersReducedMotion);
        prefersReducedMotion.addEventListener('change', handleReducedMotion);
    }

    // Intersection Observer for scroll animations (if motion is allowed)
    function initScrollAnimations() {
        if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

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

        // Observe elements for scroll animations
        const animatedElements = document.querySelectorAll('.dish-card, .value-card, .review-card');
        animatedElements.forEach(el => {
            el.style.opacity = '0';
            el.style.transform = 'translateY(20px)';
            el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
            observer.observe(el);
        });
    }

    // Initialize scroll animations after DOM load
    document.addEventListener('DOMContentLoaded', initScrollAnimations);

    // Error handling for missing elements
    function handleMissingElements() {
        const requiredElements = [
            { element: navToggle, name: 'Navigation toggle' },
            { element: lightbox, name: 'Lightbox modal' },
            { element: toast, name: 'Toast notification' }
        ];

        requiredElements.forEach(({ element, name }) => {
            if (!element) {
                console.warn(`${name} element not found. Some functionality may be limited.`);
            }
        });
    }

    // Call error handling on load
    document.addEventListener('DOMContentLoaded', handleMissingElements);

    // Performance optimization: Debounce resize events
    function debounce(func, wait) {
        let timeout;
        return function executedFunction(...args) {
            const later = () => {
                clearTimeout(timeout);
                func(...args);
            };
            clearTimeout(timeout);
            timeout = setTimeout(later, wait);
        };
    }

    // Handle window resize
    const handleResize = debounce(() => {
        // Update carousel on resize
        if (reviewTrack) {
            const currentIndex = Math.round(reviewTrack.scrollLeft / reviewTrack.clientWidth);
            reviewTrack.scrollTo({
                left: currentIndex * reviewTrack.clientWidth,
                behavior: 'smooth'
            });
        }
    }, 250);

    window.addEventListener('resize', handleResize);

})();