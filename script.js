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

    // Smooth scrolling for navigation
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

    // Add hover effects to interactive elements
    const interactiveElements = document.querySelectorAll('button, .nav-tab, .action-tab, .unit-btn, .duration-btn');
    interactiveElements.forEach(element => {
        element.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-1px)';
            this.style.transition = 'all 0.2s ease';
        });
        
        element.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // Simulate real-time price updates
    function updatePrice() {
        const priceElement = document.querySelector('.price');
        const changeElement = document.querySelector('.price-change');
        
        if (priceElement && changeElement) {
            const currentPrice = parseFloat(priceElement.textContent.replace('$', ''));
            const change = (Math.random() - 0.5) * 0.1; // Random change between -5% and +5%
            const newPrice = currentPrice * (1 + change);
            
            priceElement.textContent = '$' + newPrice.toFixed(2);
            
            if (change > 0) {
                changeElement.textContent = '+' + (change * 100).toFixed(2) + '%';
                changeElement.className = 'price-change positive';
            } else {
                changeElement.textContent = (change * 100).toFixed(2) + '%';
                changeElement.className = 'price-change negative';
            }
        }
    }

    // Update price every 10 seconds
    setInterval(updatePrice, 10000);

    // Add loading states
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

    // Keyboard shortcuts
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
    });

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
    const animatedElements = document.querySelectorAll('.profile-card, .group-chat-card, .buy-section');
    animatedElements.forEach(el => {
        el.style.opacity = '0';
        el.style.transform = 'translateY(20px)';
        el.style.transition = 'all 0.6s ease';
        observer.observe(el);
    });

    console.log('TIME.FUN Sappy Landing Page loaded successfully!');
});
