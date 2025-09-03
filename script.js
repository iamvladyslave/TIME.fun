// DOM Content Loaded
document.addEventListener('DOMContentLoaded', function() {
    // Navigation tabs functionality
    const navTabs = document.querySelectorAll('.nav-tab');
    navTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all tabs
            navTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
        });
    });

    // Action tabs functionality (Buy/Sell)
    const actionTabs = document.querySelectorAll('.action-tab');
    actionTabs.forEach(tab => {
        tab.addEventListener('click', function() {
            // Remove active class from all action tabs
            actionTabs.forEach(t => t.classList.remove('active'));
            // Add active class to clicked tab
            this.classList.add('active');
        });
    });

    // Unit selector buttons
    const unitBtns = document.querySelectorAll('.unit-btn');
    unitBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all unit buttons
            unitBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
        });
    });

    // Duration buttons
    const durationBtns = document.querySelectorAll('.duration-btn');
    durationBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            // Remove active class from all duration buttons
            durationBtns.forEach(b => b.classList.remove('active'));
            // Add active class to clicked button
            this.classList.add('active');
        });
    });

    // Chat action buttons
    const chatActionBtns = document.querySelectorAll('.chat-action-btn');
    chatActionBtns.forEach(btn => {
        btn.addEventListener('click', function() {
            const action = this.textContent.toLowerCase();
            console.log(`${action} action clicked`);
            
            // Add loading state
            const originalText = this.innerHTML;
            this.innerHTML = 'Processing...';
            this.style.opacity = '0.7';
            
            // Simulate processing
            setTimeout(() => {
                this.innerHTML = originalText;
                this.style.opacity = '1';
                
                if (action === 'buy') {
                    this.style.background = '#00b894';
                    setTimeout(() => {
                        this.style.background = '#00d4aa';
                    }, 1000);
                } else if (action === 'sell') {
                    this.style.background = '#ff3742';
                    setTimeout(() => {
                        this.style.background = '#ff4757';
                    }, 1000);
                }
            }, 1500);
        });
    });

    // Quantity input validation
    const quantityInput = document.querySelector('.quantity-input');
    if (quantityInput) {
        quantityInput.addEventListener('input', function() {
            let value = parseFloat(this.value);
            if (value < 0) {
                this.value = 0;
            }
            if (value > 1000) {
                this.value = 1000;
            }
        });
    }

    // Add to watchlist button
    const addBtn = document.querySelector('.add-btn');
    if (addBtn) {
        addBtn.addEventListener('click', function() {
            this.innerHTML = '<i class="fas fa-check"></i> Added to watchlist';
            this.style.background = '#00d4aa';
            this.style.color = 'white';
            
            // Reset after 3 seconds
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-plus"></i> Add to watchlist';
                this.style.background = 'white';
                this.style.color = 'black';
            }, 3000);
        });
    }

    // Close button
    const closeBtn = document.querySelector('.close-btn');
    if (closeBtn) {
        closeBtn.addEventListener('click', function() {
            // Add some animation or functionality here
            this.style.transform = 'rotate(90deg)';
            setTimeout(() => {
                this.style.transform = 'rotate(0deg)';
            }, 200);
        });
    }

    // Login button
    const loginBtn = document.querySelector('.login-btn');
    if (loginBtn) {
        loginBtn.addEventListener('click', function() {
            // Simulate login process
            this.innerHTML = 'Connecting...';
            this.style.background = '#666';
            
            setTimeout(() => {
                this.innerHTML = 'Login';
                this.style.background = '#ff69b4';
            }, 2000);
        });
    }

    // Search functionality
    const searchInput = document.querySelector('.search-input');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(e) {
            if (e.key === 'Enter') {
                // Handle search
                console.log('Searching for:', this.value);
                this.value = '';
            }
        });
    }

    // Get started button
    const getStartedBtn = document.querySelector('.get-started-btn');
    if (getStartedBtn) {
        getStartedBtn.addEventListener('click', function() {
            // Simulate action
            this.innerHTML = 'Redirecting...';
            this.style.background = '#666';
            
            setTimeout(() => {
                this.innerHTML = 'Get started';
                this.style.background = '#ff69b4';
            }, 2000);
        });
    }

    // Chart interaction
    const chartLink = document.querySelector('.chart-link');
    if (chartLink) {
        chartLink.addEventListener('click', function(e) {
            e.preventDefault();
            // Simulate chart expansion
            const chart = document.querySelector('.chart');
            if (chart) {
                chart.style.height = chart.style.height === '120px' ? '60px' : '120px';
                this.innerHTML = chart.style.height === '120px' ? 'See full chart' : 'Collapse chart';
            }
        });
    }

    // Add some subtle animations
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);

    // Observe elements for animation
    const animatedElements = document.querySelectorAll('.profile-card, .group-chat-card, .buy-section, .portfolio-item, .review-item, .contact-item');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });

    // Star Rating System
    const starRating = document.querySelector('.star-rating');
    if (starRating) {
        const stars = starRating.querySelectorAll('i');
        let currentRating = 0;

        stars.forEach((star, index) => {
            star.addEventListener('click', function() {
                const rating = index + 1;
                currentRating = rating;
                
                // Update star display
                stars.forEach((s, i) => {
                    if (i < rating) {
                        s.classList.add('active');
                    } else {
                        s.classList.remove('active');
                    }
                });
                
                console.log('Rating selected:', rating);
            });

            star.addEventListener('mouseenter', function() {
                const rating = index + 1;
                stars.forEach((s, i) => {
                    if (i < rating) {
                        s.style.color = '#ffd700';
                    } else {
                        s.style.color = '#666';
                    }
                });
            });

            star.addEventListener('mouseleave', function() {
                stars.forEach((s, i) => {
                    if (i < currentRating) {
                        s.style.color = '#ffd700';
                    } else {
                        s.style.color = '#666';
                    }
                });
            });
        });
    }

    // Submit Review Functionality
    const submitReviewBtn = document.querySelector('.submit-review-btn');
    if (submitReviewBtn) {
        submitReviewBtn.addEventListener('click', function() {
            const rating = document.querySelectorAll('.star-rating i.active').length;
            const reviewText = document.querySelector('.review-textarea').value;
            
            if (rating === 0) {
                alert('Please select a rating');
                return;
            }
            
            if (!reviewText.trim()) {
                alert('Please write a review');
                return;
            }
            
            // Simulate review submission
            this.innerHTML = 'Submitting...';
            this.style.background = '#666';
            
            setTimeout(() => {
                this.innerHTML = 'Review Submitted!';
                this.style.background = '#00d4aa';
                
                // Reset form
                setTimeout(() => {
                    this.innerHTML = 'Submit Review';
                    this.style.background = '#ff69b4';
                    document.querySelector('.review-textarea').value = '';
                    document.querySelectorAll('.star-rating i').forEach(star => {
                        star.classList.remove('active');
                        star.style.color = '#666';
                    });
                    currentRating = 0;
                }, 2000);
            }, 1500);
            
            console.log('Review submitted:', { rating, reviewText });
        });
    }

    // Add Token Form Functionality
    const addTokenForm = document.querySelector('.add-token-form');
    if (addTokenForm) {
        addTokenForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const tokenName = this.querySelector('input[placeholder*="MoonToken"]').value;
            const tokenSymbol = this.querySelector('input[placeholder*="MOON"]').value;
            const description = this.querySelector('textarea').value;
            const contract = this.querySelector('input[placeholder*="0x"]').value;
            const network = this.querySelector('select').value;
            
            // Simulate form submission
            const submitBtn = this.querySelector('.add-token-btn');
            const originalText = submitBtn.innerHTML;
            
            submitBtn.innerHTML = 'Submitting...';
            submitBtn.style.background = '#666';
            
            setTimeout(() => {
                submitBtn.innerHTML = 'Token Submitted!';
                submitBtn.style.background = '#00d4aa';
                
                // Reset form
                setTimeout(() => {
                    submitBtn.innerHTML = originalText;
                    submitBtn.style.background = 'linear-gradient(135deg, #00d4aa, #00b894)';
                    this.reset();
                }, 2000);
            }, 1500);
            
            console.log('Token submitted:', { tokenName, tokenSymbol, description, contract, network });
        });
    }

    // Token Profile Card Interactions with Scroll Locking
    const tokenProfileCards = document.querySelectorAll('.token-profile-card');
    const mainContainer = document.querySelector('.main-container');
    
    // Intersection Observer for smooth animations
    const cardObserverOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, cardObserverOptions);
    
    tokenProfileCards.forEach((card, index) => {
        // Initialize cards for animation
        card.style.opacity = '0';
        card.style.transform = 'translateY(30px)';
        card.style.transition = `opacity 0.6s ease ${index * 0.1}s, transform 0.6s ease ${index * 0.1}s`;
        
        // Observe for scroll animations
        cardObserver.observe(card);
        
        // Click interactions
        card.addEventListener('click', function() {
            const tokenName = this.querySelector('.token-profile-name').textContent;
            console.log('Token profile clicked:', tokenName);
            
            // Add click animation
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });
    
    // Smooth scroll to specific token
    function scrollToToken(tokenName) {
        const tokenCard = Array.from(tokenProfileCards).find(card => 
            card.querySelector('.token-profile-name').textContent === tokenName
        );
        
        if (tokenCard) {
            tokenCard.scrollIntoView({
                behavior: 'smooth',
                block: 'center'
            });
        }
    }
    
    // Horizontal scroll navigation
    const scrollLeftBtn = document.querySelector('.scroll-left');
    const scrollRightBtn = document.querySelector('.scroll-right');
    const tokensScrollContainer = document.querySelector('.tokens-scroll-container');
    
    if (scrollLeftBtn && scrollRightBtn && tokensScrollContainer) {
        const scrollAmount = 400; // Width of one token card + gap
        
        scrollLeftBtn.addEventListener('click', () => {
            tokensScrollContainer.scrollBy({
                left: -scrollAmount,
                behavior: 'smooth'
            });
        });
        
        scrollRightBtn.addEventListener('click', () => {
            tokensScrollContainer.scrollBy({
                left: scrollAmount,
                behavior: 'smooth'
            });
        });
        
        // Show/hide navigation buttons based on scroll position
        tokensScrollContainer.addEventListener('scroll', () => {
            const isAtStart = tokensScrollContainer.scrollLeft === 0;
            const isAtEnd = tokensScrollContainer.scrollLeft + tokensScrollContainer.clientWidth >= tokensScrollContainer.scrollWidth;
            
            scrollLeftBtn.style.opacity = isAtStart ? '0.5' : '1';
            scrollRightBtn.style.opacity = isAtEnd ? '0.5' : '1';
        });
    }
    
    // Add scroll indicators
    const scrollIndicator = document.createElement('div');
    scrollIndicator.className = 'scroll-indicator';
    scrollIndicator.innerHTML = `
        <div class="scroll-arrow">
            <i class="fas fa-chevron-right"></i>
            <span>Swipe left/right to explore more tokens</span>
        </div>
    `;
    document.querySelector('.tokens-section').appendChild(scrollIndicator);

    // Copy Contract Address
    const copyBtns = document.querySelectorAll('.token-copy-btn[data-contract]');
    copyBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const contract = this.getAttribute('data-contract');
            
            // Copy to clipboard
            navigator.clipboard.writeText(contract).then(() => {
                const originalText = this.innerHTML;
                this.innerHTML = '<i class="fas fa-check"></i>';
                this.style.background = '#00d4aa';
                this.style.color = 'white';
                
                setTimeout(() => {
                    this.innerHTML = originalText;
                    this.style.background = 'white';
                    this.style.color = 'black';
                }, 2000);
            });
            
            console.log('Contract copied:', contract);
        });
    });

    // Token Add to Watchlist
    const addToWatchlistBtns = document.querySelectorAll('.token-add-btn');
    addToWatchlistBtns.forEach(btn => {
        btn.addEventListener('click', function(e) {
            e.stopPropagation();
            const tokenCard = this.closest('.token-profile-card');
            const tokenName = tokenCard.querySelector('.token-profile-name').textContent;
            
            console.log('Added to watchlist:', tokenName);
            
            // Simulate add to watchlist
            this.innerHTML = '<i class="fas fa-check"></i> Added to watchlist';
            this.style.background = '#00d4aa';
            this.style.color = 'white';
            
            setTimeout(() => {
                this.innerHTML = '<i class="fas fa-plus"></i> Add to watchlist';
                this.style.background = 'white';
                this.style.color = 'black';
            }, 3000);
        });
    });

    // Smooth scrolling for all internal links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });

    // Add loading states for all buttons
    function addLoadingState(element, text) {
        const originalText = element.innerHTML;
        element.innerHTML = text;
        element.style.opacity = '0.7';
        element.style.pointerEvents = 'none';
        
        return function() {
            element.innerHTML = originalText;
            element.style.opacity = '1';
            element.style.pointerEvents = 'auto';
        };
    }

    // Enhanced hover effects for interactive elements
    const enhancedElements = document.querySelectorAll('.portfolio-item, .review-item, .contact-item, .portfolio-tag');
    enhancedElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-2px)';
            this.style.transition = 'all 0.2s ease';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Portfolio tag interactions
    const portfolioTags = document.querySelectorAll('.portfolio-tag');
    portfolioTags.forEach(tag => {
        tag.addEventListener('click', function() {
            const tagText = this.textContent;
            console.log('Portfolio tag clicked:', tagText);
            
            // Add click effect
            this.style.background = '#ff69b4';
            this.style.color = 'white';
            
            setTimeout(() => {
                this.style.background = '#333';
                this.style.color = '#ff69b4';
            }, 300);
        });
    });

    // Contact info interactions
    const contactItems = document.querySelectorAll('.contact-item');
    contactItems.forEach(item => {
        item.addEventListener('click', function() {
            const type = this.querySelector('h4').textContent;
            const value = this.querySelector('p').textContent;
            
            console.log('Contact info clicked:', { type, value });
            
            // Add click animation
            this.style.transform = 'scale(0.98)';
            setTimeout(() => {
                this.style.transform = 'scale(1)';
            }, 150);
        });
    });

    // Enhanced keyboard navigation
    document.addEventListener('keydown', function(e) {
        // Cmd/Ctrl + K for search
        if ((e.metaKey || e.ctrlKey) && e.key === 'k') {
            e.preventDefault();
            const searchInput = document.querySelector('.search-input');
            if (searchInput) {
                searchInput.focus();
            }
        }
        
        // Escape to clear search
        if (e.key === 'Escape') {
            const searchInput = document.querySelector('.search-input');
            if (searchInput) {
                searchInput.blur();
                searchInput.value = '';
            }
        }
        
        // Tab navigation for portfolio items
        if (e.key === 'Tab') {
            const portfolioItems = document.querySelectorAll('.portfolio-item');
            portfolioItems.forEach(item => {
                item.style.outline = 'none';
            });
        }
    });

    // Add some fun interactions
    let clickCount = 0;
    const logo = document.querySelector('.logo');
    if (logo) {
        logo.addEventListener('click', function() {
            clickCount++;
            if (clickCount >= 5) {
                this.style.transform = 'rotate(360deg)';
                this.style.transition = 'transform 1s ease';
                setTimeout(() => {
                    this.style.transform = 'rotate(0deg)';
                    clickCount = 0;
                }, 1000);
            }
        });
    }

    console.log('TIME.FUN Sappy Enhanced Landing Page loaded successfully!');
    console.log('Features: Portfolio, Reviews, Contact Form, Interactive Elements');
});
