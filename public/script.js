// Main JavaScript file for TIME Token Showcase Platform
document.addEventListener('DOMContentLoaded', function() {
    // API Base URL
    const API_BASE_URL = 'https://timefun-sappy-6w236mqwx-vlads-projects-ce565d02.vercel.app/api';
    
    // Global variables
    let currentTokens = [];
    let currentReviews = {};

    // Initialization
    initializeApp();

    function initializeApp() {
        loadTokens();
        setupEventListeners();
        setupAnimations();
    }

    // Load tokens from API
    async function loadTokens() {
        try {
            showLoading('tokens-section');
            
            const response = await fetch(`${API_BASE_URL}/tokens`);
            const result = await response.json();
            
            if (result.success) {
                currentTokens = result.data;
                // Load reviews for each token
                await loadReviewsForTokens();
                displayTokens(currentTokens);
                populateTokenSelect(); // Populate token list in review form
            } else {
                console.error('Error loading tokens:', result.error);
                displayTokens([]); // Show empty list
            }
        } catch (error) {
            console.error('Network error:', error);
            displayTokens([]); // Show empty list
        } finally {
            hideLoading('tokens-section');
        }
    }

    // Load reviews for all tokens
    async function loadReviewsForTokens() {
        try {
            for (let token of currentTokens) {
                const response = await fetch(`${API_BASE_URL}/reviews?tokenId=${token._id}`);
                const result = await response.json();
                
                if (result.success) {
                    currentReviews[token._id] = result.data;
                    // Update token rating
                    updateTokenRating(token, result.data);
                }
            }
        } catch (error) {
            console.error('Error loading reviews:', error);
        }
    }

    // Update token rating based on reviews
    function updateTokenRating(token, reviews) {
        if (reviews && reviews.length > 0) {
            const totalRating = reviews.reduce((sum, review) => sum + review.rating, 0);
            token.rating = totalRating / reviews.length;
            token.reviewCount = reviews.length;
        } else {
            token.rating = 0;
            token.reviewCount = 0;
        }
    }

    // Display tokens
    function displayTokens(tokens) {
        const tokensContainer = document.querySelector('.tokens-vertical-grid');
        if (!tokensContainer) return;

        if (tokens.length === 0) {
            tokensContainer.innerHTML = `
                <div class="no-tokens-message">
                    <h3>No tokens yet</h3>
                    <p>Be the first to add your token!</p>
                </div>
            `;
            return;
        }

        tokensContainer.innerHTML = tokens.map(token => `
            <div class="token-profile-card" data-token-id="${token._id || token.id}">
                <div class="token-profile-header">
                    <div class="token-profile-icon ${getTokenIconClass(token.symbol)}"></div>
                    <div class="token-profile-info">
                        <h3 class="token-name">${token.name}</h3>
                        <p class="token-symbol">${token.symbol}</p>
                        <p class="token-network">${token.network || 'Solana'}</p>
                    </div>
                    <div class="token-rating">
                        <div class="stars">
                            ${generateStars(token.rating || 0)}
                        </div>
                        <span class="rating-text">${(token.rating || 0).toFixed(1)} (${token.reviewCount || 0})</span>
                    </div>
                </div>
                
                <div class="token-profile-body">
                    <p class="token-description">${token.description || 'No description available'}</p>
                    
                    <div class="token-contract">
                        <span class="contract-label">Contract:</span>
                        <code class="contract-address">${token.contractAddress || 'Not specified'}</code>
                        <button class="copy-btn" data-contract="${token.contractAddress || ''}" title="Copy address">
                            <i class="fas fa-copy"></i>
                        </button>
                    </div>
                    
                    <div class="token-links">
                        ${token.website ? `<a href="${token.website}" target="_blank" class="token-link website"><i class="fas fa-globe"></i> Website</a>` : ''}
                        ${token.twitter ? `<a href="${token.twitter}" target="_blank" class="token-link twitter"><i class="fab fa-twitter"></i> Twitter</a>` : ''}
                        ${token.telegram ? `<a href="${token.telegram}" target="_blank" class="token-link telegram"><i class="fab fa-telegram"></i> Telegram</a>` : ''}
                        ${token.instagram ? `<a href="${token.instagram}" target="_blank" class="token-link instagram"><i class="fab fa-instagram"></i> Instagram</a>` : ''}
                        ${token.chartLink ? `<a href="${token.chartLink}" target="_blank" class="token-link chart"><i class="fas fa-chart-line"></i> Chart</a>` : ''}
                    </div>
                </div>
                
                <div class="token-profile-footer">
                    <span class="submitted-by">Added by: ${token.submittedBy || 'Unknown'}</span>
                    <span class="submitted-date">${formatDate(token.submittedAt)}</span>
                </div>

                <!-- Reviews for token -->
                <div class="token-reviews">
                    <h4>Reviews (${token.reviewCount || 0})</h4>
                    ${displayTokenReviews(token._id)}
                </div>
            </div>
        `).join('');

        // Add handlers for copy buttons
        setupCopyButtons();
    }

    // Display reviews for specific token
    function displayTokenReviews(tokenId) {
        const reviews = currentReviews[tokenId] || [];
        
        if (reviews.length === 0) {
            return '<p class="no-reviews">No reviews yet. Be the first!</p>';
        }

        return reviews.map(review => `
            <div class="review-item">
                <div class="review-header">
                    <div class="review-rating">
                        ${generateStars(review.rating)}
                    </div>
                    <div class="review-author">
                        <strong>${review.reviewerName || 'Anonymous'}</strong>
                        <span class="review-date">${formatDate(review.createdAt)}</span>
                    </div>
                </div>
                ${review.title ? `<h5 class="review-title">${review.title}</h5>` : ''}
                <p class="review-content">${review.content || ''}</p>
            </div>
        `).join('');
    }

    // Generate stars for rating
    function generateStars(rating) {
        const fullStars = Math.floor(rating);
        const hasHalfStar = rating % 1 >= 0.5;
        const emptyStars = 5 - fullStars - (hasHalfStar ? 1 : 0);
        
        return '★'.repeat(fullStars) + 
               (hasHalfStar ? '☆' : '') + 
               '☆'.repeat(emptyStars);
    }

    // Get icon class for token
    function getTokenIconClass(symbol) {
        const iconMap = {
            'TIME': 'time',
            'DIAMOND': 'diamond',
            'FIRE': 'fire',
            'PEPE': 'pepe',
            'SHIBA': 'shiba',
            'CARDANO': 'cardano'
        };
        return iconMap[symbol?.toUpperCase()] || 'default';
    }

    // Format date
    function formatDate(dateString) {
        if (!dateString) return 'Unknown';
        const date = new Date(dateString);
        return date.toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'long',
            day: 'numeric'
        });
    }

    // Setup copy buttons
    function setupCopyButtons() {
        const copyButtons = document.querySelectorAll('.copy-btn[data-contract]');
        copyButtons.forEach(btn => {
            btn.addEventListener('click', async function() {
                const contractAddress = this.getAttribute('data-contract');
                if (!contractAddress) {
                    showNotification('Contract address not specified', 'error');
                    return;
                }

                try {
                    await navigator.clipboard.writeText(contractAddress);
                    showNotification('Contract address copied!', 'success');
                    
                    // Visual feedback
                    this.innerHTML = '<i class="fas fa-check"></i>';
            setTimeout(() => {
                        this.innerHTML = '<i class="fas fa-copy"></i>';
            }, 2000);
                } catch (err) {
                    showNotification('Copy error', 'error');
                }
            });
        });
    }

    // Setup event listeners
    function setupEventListeners() {
        // Add token form
        const addTokenForm = document.getElementById('add-token-form');
        if (addTokenForm) {
            addTokenForm.addEventListener('submit', handleAddToken);
        }

        // Add review form
        const addReviewForm = document.getElementById('add-review-form');
        if (addReviewForm) {
            addReviewForm.addEventListener('submit', handleAddReview);
        }

        // Token search
        const searchInput = document.getElementById('token-search');
        if (searchInput) {
            searchInput.addEventListener('input', handleSearch);
        }

        // Setup stars for rating
        setupStarRating();
        
        // Populate token list in review form
        populateTokenSelect();
    }

    // Setup stars for rating
    function setupStarRating() {
        const stars = document.querySelectorAll('#starRating i');
        const ratingInput = document.getElementById('rating');
        
        let currentRating = 0;

        stars.forEach((star, index) => {
            star.addEventListener('click', function() {
                const rating = index + 1;
                currentRating = rating;
                
                // Update star display
                stars.forEach((s, i) => {
                    if (i < rating) {
                        s.classList.add('active');
                        s.style.color = '#ffd700';
                    } else {
                        s.classList.remove('active');
                        s.style.color = 'rgba(255, 255, 255, 0.3)';
                    }
                });
                
                // Update hidden field
                if (ratingInput) ratingInput.value = rating;
            });

            star.addEventListener('mouseenter', function() {
                const rating = index + 1;
                stars.forEach((s, i) => {
                    if (i < rating) {
                        s.style.color = '#ffd700';
                    } else {
                        s.style.color = 'rgba(255, 255, 255, 0.3)';
                    }
                });
            });

            star.addEventListener('mouseleave', function() {
                stars.forEach((s, i) => {
                    if (i < currentRating) {
                        s.style.color = '#ffd700';
                    } else {
                        s.style.color = 'rgba(255, 255, 255, 0.3)';
                    }
                });
            });
        });
    }

    // Populate token list in review form
    function populateTokenSelect() {
        const tokenSelect = document.getElementById('tokenSelect');
        if (!tokenSelect) return;
        
        // Clear existing options
        tokenSelect.innerHTML = '<option value="">Select token for review</option>';
        
        // Add options for each token
        currentTokens.forEach(token => {
            const option = document.createElement('option');
            option.value = token._id || token.id;
            option.textContent = `${token.name} (${token.symbol})`;
            tokenSelect.appendChild(option);
        });
    }

    // Handle add token
    async function handleAddToken(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const tokenData = {
            name: formData.get('token-name'),
            symbol: formData.get('token-symbol'),
            description: formData.get('token-description'),
            contractAddress: formData.get('contract-address'),
            network: formData.get('network') || 'Solana',
            website: formData.get('website') || '',
            twitter: formData.get('twitter') || '',
            telegram: formData.get('telegram') || '',
            instagram: formData.get('instagram') || '',
            chartLink: formData.get('chart-link') || '',
            submittedBy: formData.get('submitted-by') || 'Anonymous'
        };

        try {
            showLoading('add-token-section');
            
            const response = await fetch(`${API_BASE_URL}/tokens`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(tokenData)
            });

            const result = await response.json();
            
            if (result.success) {
                showNotification('Token added successfully!', 'success');
                event.target.reset();
                
                // Reload token list
                setTimeout(() => {
                    loadTokens();
                }, 1000);
            } else {
                showNotification(`Error: ${result.error}`, 'error');
            }
        } catch (error) {
            console.error('Error adding token:', error);
            showNotification('Network error when adding token', 'error');
        } finally {
            hideLoading('add-token-section');
        }
    }

    // Handle add review
    async function handleAddReview(event) {
        event.preventDefault();
        
        const formData = new FormData(event.target);
        const reviewData = {
            tokenId: formData.get('tokenId'),
            reviewerName: formData.get('reviewerName'),
            reviewerEmail: formData.get('reviewerEmail'),
            rating: parseInt(formData.get('rating')),
            title: formData.get('title'),
            content: formData.get('content')
        };

        try {
            showLoading('add-review-section');
            
            const response = await fetch(`${API_BASE_URL}/reviews`, {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(reviewData)
            });

            const result = await response.json();
            
            if (result.success) {
                showNotification('Review added successfully!', 'success');
                event.target.reset();
                
                // Reset stars
                resetStarRating();
                
                // Reload tokens and reviews
                setTimeout(() => {
                    loadTokens();
                }, 1000);
            } else {
                showNotification(`Error: ${result.error}`, 'error');
            }
        } catch (error) {
            console.error('Error adding review:', error);
            showNotification('Network error when adding review', 'error');
        } finally {
            hideLoading('add-review-section');
        }
    }

    // Reset stars
    function resetStarRating() {
        const stars = document.querySelectorAll('#starRating i');
        const ratingInput = document.getElementById('rating');
        
        stars.forEach(star => {
            star.classList.remove('active');
            star.style.color = 'rgba(255, 255, 255, 0.3)';
        });
        
        if (ratingInput) ratingInput.value = '0';
    }

    // Handle search
    function handleSearch(event) {
        const searchTerm = event.target.value.toLowerCase();
        
        if (searchTerm.length === 0) {
            displayTokens(currentTokens);
            return;
        }

        const filteredTokens = currentTokens.filter(token => 
            token.name.toLowerCase().includes(searchTerm) ||
            token.symbol.toLowerCase().includes(searchTerm) ||
            token.description.toLowerCase().includes(searchTerm) ||
            token.network.toLowerCase().includes(searchTerm)
        );

        displayTokens(filteredTokens);
    }

    // Show notifications
    function showNotification(message, type = 'info') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.textContent = message;
        
        document.body.appendChild(notification);
        
        // Show animation
        setTimeout(() => notification.classList.add('show'), 100);
        
        // Auto hide
        setTimeout(() => {
            notification.classList.remove('show');
            setTimeout(() => notification.remove(), 300);
        }, 3000);
    }

    // Show loading
    function showLoading(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            const loadingDiv = document.createElement('div');
            loadingDiv.className = 'loading-overlay';
            loadingDiv.innerHTML = '<div class="spinner"></div><p>Loading...</p>';
            section.appendChild(loadingDiv);
        }
    }

    // Hide loading
    function hideLoading(sectionId) {
        const section = document.getElementById(sectionId);
        if (section) {
            const loadingDiv = section.querySelector('.loading-overlay');
            if (loadingDiv) {
                loadingDiv.remove();
            }
        }
    }

    // Setup animations
    function setupAnimations() {
        // Token card appearance animation
        const tokenCards = document.querySelectorAll('.token-profile-card');
        const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                    entry.target.classList.add('fadeInUp');
                    cardObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);

        tokenCards.forEach(card => {
            cardObserver.observe(card);
        });

        // Smooth scrolling for anchor links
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
    }

    // Global functions for compatibility
    window.copyContractAddress = async function(contractAddress) {
        try {
            await navigator.clipboard.writeText(contractAddress);
            showNotification('Contract address copied!', 'success');
        } catch (err) {
            showNotification('Copy error', 'error');
        }
    };

    window.submitToken = function(formData) {
        // Function for external calls
        const tokenData = Object.fromEntries(formData);
        handleAddToken({ preventDefault: () => {}, target: { reset: () => {} } });
    };

    window.submitReview = function(formData) {
        // Function for external calls
        const reviewData = Object.fromEntries(formData);
        handleAddReview({ preventDefault: () => {}, target: { reset: () => {} } });
    };
});