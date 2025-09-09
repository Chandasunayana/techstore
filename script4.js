
        // Product Data
        const products = [
            {
                id: 1,
                name: "iPhone 15 Pro",
                category: "smartphone",
                price: 999,
                image: "📱",
                description: "Latest iPhone with advanced camera system",
                badge: "New"
            },
            {
                id: 2,
                name: "MacBook Pro M3",
                category: "laptop",
                price: 1599,
                image: "💻",
                description: "Powerful laptop for professionals",
                badge: "Popular"
            },
            {
                id: 3,
                name: "AirPods Pro",
                category: "headphones",
                price: 249,
                image: "🎧",
                description: "Wireless earbuds with noise cancellation",
                badge: "Sale"
            },
            {
                id: 4,
                name: "iPad Air",
                category: "tablet",
                price: 599,
                image: "📱",
                description: "Versatile tablet for work and play",
                badge: ""
            },
            {
                id: 5,
                name: "Samsung Galaxy S24",
                category: "smartphone",
                price: 899,
                image: "📱",
                description: "Android flagship with AI features",
                badge: "New"
            },
            {
                id: 6,
                name: "Dell XPS 13",
                category: "laptop",
                price: 1299,
                image: "💻",
                description: "Ultra-portable premium laptop",
                badge: ""
            },
            {
                id: 7,
                name: "Sony WH-1000XM5",
                category: "headphones",
                price: 399,
                image: "🎧",
                description: "Industry-leading noise canceling headphones",
                badge: "Popular"
            },
            {
                id: 8,
                name: "Surface Pro 9",
                category: "tablet",
                price: 1099,
                image: "📱",
                description: "2-in-1 laptop and tablet",
                badge: ""
            }
        ];

        // Cart State
        let cart = JSON.parse(localStorage.getItem('cart')) || [];
        let filteredProducts = [...products];

        // Initialize App
        document.addEventListener('DOMContentLoaded', function() {
            renderProducts();
            updateCartUI();
            showSection('home'); // Show home section by default
            
            // Performance optimization: Lazy load images
            if ('IntersectionObserver' in window) {
                const imageObserver = new IntersectionObserver((entries, observer) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            const img = entry.target;
                            img.classList.remove('loading');
                            observer.unobserve(img);
                        }
                    });
                });

                document.querySelectorAll('.product-image').forEach(img => {
                    imageObserver.observe(img);
                });
            }
        });

        // Navigation Functions
        function showSection(sectionName) {
            // Hide all sections
            const sections = ['home', 'products', 'about', 'contact'];
            sections.forEach(section => {
                const element = document.getElementById(section);
                if (element) {
                    element.style.display = 'none';
                }
            });

            // Show selected section
            const targetSection = document.getElementById(sectionName);
            if (targetSection) {
                targetSection.style.display = 'block';
            }

            // Initialize filters when showing products section
            if (sectionName === 'products') {
                setTimeout(initializeFilters, 100);
            }

            // Update active nav link
            document.querySelectorAll('.nav-menu a').forEach(link => {
                link.style.color = '#333';
            });
            
            const activeLink = document.querySelector(`a[href="#${sectionName}"]`);
            if (activeLink) {
                activeLink.style.color = '#667eea';
            }

            // Scroll to top
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Filter by category from home page
        function filterByCategory(category) {
            setTimeout(() => {
                const categoryFilter = document.getElementById('categoryFilter');
                if (categoryFilter) {
                    categoryFilter.value = category;
                    filterProducts();
                }
            }, 200);
        }

        function scrollToSection(sectionName) {
            showSection(sectionName);
        }

        // Contact Form Handler
        function handleContactForm(event) {
            event.preventDefault();
            
            const formData = new FormData(event.target);
            const name = event.target.querySelector('input[type="text"]').value;
            const email = event.target.querySelector('input[type="email"]').value;
            const subject = event.target.querySelector('select').value;
            const message = event.target.querySelector('textarea').value;

            // Simulate form submission
            showNotification('Sending your message...');
            
            setTimeout(() => {
                showNotification(`Thank you ${name}! Your message has been sent. We'll get back to you within 24 hours.`);
                event.target.reset();
            }, 2000);
        }

        // Render Products
        function renderProducts() {
            const grid = document.getElementById('productsGrid');
            grid.innerHTML = '';

            filteredProducts.forEach(product => {
                const productCard = document.createElement('div');
                productCard.className = 'product-card';
                productCard.innerHTML = `
                    <div class="product-image">
                        ${product.image}
                        ${product.badge ? `<div class="product-badge">${product.badge}</div>` : ''}
                    </div>
                    <div class="product-info">
                        <h3>${product.name}</h3>
                        <p>${product.description}</p>
                        <div class="product-price">$${product.price}</div>
                        <div class="product-actions">
                            <button class="btn btn-primary" onclick="addToCart(${product.id})">
                                Add to Cart
                            </button>
                            <button class="btn btn-secondary" onclick="viewProduct(${product.id})">
                                View Details
                            </button>
                        </div>
                    </div>
                `;
                grid.appendChild(productCard);
            });
        }

        // Filter Products
        function filterProducts() {
            const category = document.getElementById('categoryFilter').value;
            const maxPrice = parseInt(document.getElementById('priceFilter').value);
            const searchTerm = document.getElementById('searchFilter').value.toLowerCase();

            document.getElementById('priceValue').textContent = `$${maxPrice}`;

            filteredProducts = products.filter(product => {
                const matchesCategory = !category || product.category === category;
                const matchesPrice = product.price <= maxPrice;
                const matchesSearch = !searchTerm || 
                    product.name.toLowerCase().includes(searchTerm) ||
                    product.description.toLowerCase().includes(searchTerm);

                return matchesCategory && matchesPrice && matchesSearch;
            });

            renderProducts();
        }

        // Add to Cart
        function addToCart(productId) {
            const product = products.find(p => p.id === productId);
            const existingItem = cart.find(item => item.id === productId);

            if (existingItem) {
                existingItem.quantity += 1;
            } else {
                cart.push({
                    ...product,
                    quantity: 1
                });
            }

            saveCart();
            updateCartUI();
            showNotification(`${product.name} added to cart!`);
        }

        // Remove from Cart
        function removeFromCart(productId) {
            cart = cart.filter(item => item.id !== productId);
            saveCart();
            updateCartUI();
            showNotification('Item removed from cart');
        }

        // Update Quantity
        function updateQuantity(productId, change) {
            const item = cart.find(item => item.id === productId);
            if (item) {
                item.quantity += change;
                if (item.quantity <= 0) {
                    removeFromCart(productId);
                } else {
                    saveCart();
                    updateCartUI();
                }
            }
        }

        // Save Cart to LocalStorage
        function saveCart() {
            localStorage.setItem('cart', JSON.stringify(cart));
        }

        // Update Cart UI
        function updateCartUI() {
            const cartCount = document.getElementById('cartCount');
            const cartItems = document.getElementById('cartItems');
            const totalAmount = document.getElementById('totalAmount');

            // Update cart count
            const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
            cartCount.textContent = totalItems;

            // Update cart items
            cartItems.innerHTML = '';
            let total = 0;

            cart.forEach(item => {
                total += item.price * item.quantity;
                
                const cartItem = document.createElement('div');
                cartItem.className = 'cart-item';
                cartItem.innerHTML = `
                    <div class="cart-item-image">${item.image}</div>
                    <div class="cart-item-info">
                        <h4>${item.name}</h4>
                        <div class="cart-item-price">$${item.price}</div>
                        <div class="quantity-controls">
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                            <span>${item.quantity}</span>
                            <button class="quantity-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                            <button class="btn btn-secondary" onclick="removeFromCart(${item.id})" style="margin-left: 1rem; padding: 0.3rem 0.8rem;">Remove</button>
                        </div>
                    </div>
                `;
                cartItems.appendChild(cartItem);
            });

            if (cart.length === 0) {
                cartItems.innerHTML = '<p style="text-align: center; padding: 2rem; color: #666;">Your cart is empty</p>';
            }

            totalAmount.textContent = `$${total.toFixed(2)}`;
        }

        // Toggle Cart
        function toggleCart() {
            const cartSidebar = document.getElementById('cartSidebar');
            const overlay = document.getElementById('overlay');
            
            cartSidebar.classList.toggle('open');
            overlay.classList.toggle('active');
        }

        // View Product Details
        function viewProduct(productId) {
            const product = products.find(p => p.id === productId);
            if (!product) return;

            const modalContent = document.getElementById('modalContent');
            modalContent.innerHTML = `
                <div style="text-align: center; margin-bottom: 2rem;">
                    <div style="font-size: 6rem; margin-bottom: 1rem;">${product.image}</div>
                    ${product.badge ? `<div style="display: inline-block; background: #ff4757; color: white; padding: 0.5rem 1rem; border-radius: 20px; font-size: 0.9rem; font-weight: bold; margin-bottom: 1rem;">${product.badge}</div>` : ''}
                </div>
                
                <h2 style="font-size: 2rem; margin-bottom: 1rem; color: #333; text-align: center;">${product.name}</h2>
                
                <div style="display: grid; grid-template-columns: 1fr 1fr; gap: 2rem; margin-bottom: 2rem;">
                    <div>
                        <h3 style="color: #667eea; margin-bottom: 1rem;">Product Details</h3>
                        <p style="line-height: 1.6; margin-bottom: 1rem;">${product.description}</p>
                        
                        <div style="background: #f8f9fa; padding: 1rem; border-radius: 8px; margin-bottom: 1rem;">
                            <h4 style="margin-bottom: 0.5rem;">Category</h4>
                            <p style="text-transform: capitalize; color: #667eea; font-weight: 500;">${product.category}</p>
                        </div>

                        <div style="background: #f8f9fa; padding: 1rem; border-radius: 8px;">
                            <h4 style="margin-bottom: 0.5rem;">Features</h4>
                            <ul style="margin: 0; padding-left: 1.5rem;">
                                ${getProductFeatures(product.category).map(feature => `<li style="margin-bottom: 0.3rem;">${feature}</li>`).join('')}
                            </ul>
                        </div>
                    </div>
                    
                    <div>
                        <div style="background: linear-gradient(135deg, #667eea, #764ba2); color: white; padding: 2rem; border-radius: 15px; text-align: center; margin-bottom: 1rem;">
                            <div style="font-size: 3rem; font-weight: bold; margin-bottom: 0.5rem;">$${product.price}</div>
                            <div style="opacity: 0.9;">Free shipping included</div>
                        </div>
                        
                        <div style="background: #f8f9fa; padding: 1.5rem; border-radius: 10px; margin-bottom: 1rem;">
                            <h4 style="margin-bottom: 1rem; color: #333;">What's Included</h4>
                            <ul style="margin: 0; padding-left: 1.5rem; color: #666;">
                                <li style="margin-bottom: 0.5rem;">Original product packaging</li>
                                <li style="margin-bottom: 0.5rem;">Manufacturer warranty</li>
                                <li style="margin-bottom: 0.5rem;">User manual & accessories</li>
                                <li style="margin-bottom: 0.5rem;">24/7 customer support</li>
                            </ul>
                        </div>

                        <div style="display: flex; gap: 1rem;">
                            <button class="btn btn-primary" onclick="addToCart(${product.id}); closeProductModal();" style="flex: 1; padding: 1rem; font-size: 1.1rem;">
                                Add to Cart 🛒
                            </button>
                            <button class="btn btn-secondary" onclick="closeProductModal()" style="padding: 1rem;">
                                Close
                            </button>
                        </div>
                    </div>
                </div>
            `;

            document.getElementById('productModal').style.display = 'flex';
        }

        // Get product features based on category
        function getProductFeatures(category) {
            const features = {
                smartphone: [
                    'High-resolution display',
                    'Advanced camera system',
                    'Fast charging capability',
                    'Water resistant design',
                    '5G connectivity'
                ],
                laptop: [
                    'High-performance processor',
                    'Long battery life',
                    'Full HD display',
                    'Fast SSD storage',
                    'Multiple connectivity ports'
                ],
                headphones: [
                    'Active noise cancellation',
                    'Wireless connectivity',
                    'Premium sound quality',
                    'Comfortable fit',
                    'Long battery life'
                ],
                tablet: [
                    'Portable design',
                    'Touch screen interface',
                    'Multi-tasking capabilities',
                    'App ecosystem access',
                    'Stylus support'
                ]
            };
            return features[category] || ['Premium quality', 'Reliable performance', 'Great value'];
        }

        // Close Product Modal
        function closeProductModal() {
            document.getElementById('productModal').style.display = 'none';
        }

        // Checkout
        function checkout() {
            if (cart.length === 0) {
                showNotification('Your cart is empty!');
                return;
            }

            const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
            showNotification(`Processing order for $${total.toFixed(2)}...`);
            
            // Simulate checkout process
            setTimeout(() => {
                cart = [];
                saveCart();
                updateCartUI();
                toggleCart();
                showNotification('Order placed successfully! 🎉');
            }, 2000);
        }

        // Show Notification
        function showNotification(message) {
            const notification = document.getElementById('notification');
            notification.textContent = message;
            notification.classList.add('show');

            setTimeout(() => {
                notification.classList.remove('show');
            }, 3000);
        }

        // Mobile Menu Toggle
        function toggleMobileMenu() {
            showNotification('Mobile menu functionality ready for implementation');
        }

        // Performance Optimization: Debounce search
        let searchTimeout;
        function initializeSearchFilter() {
            const searchInput = document.getElementById('searchFilter');
            if (searchInput) {
                searchInput.addEventListener('input', function() {
                    clearTimeout(searchTimeout);
                    searchTimeout = setTimeout(filterProducts, 300);
                });
            }
        }

        // Initialize search when products section is shown
        function initializeFilters() {
            initializeSearchFilter();
        }

        // Cross-browser compatibility: Handle older browsers
        if (!Array.prototype.find) {
            Array.prototype.find = function(predicate) {
                for (let i = 0; i < this.length; i++) {
                    if (predicate(this[i], i, this)) {
                        return this[i];
                    }
                }
                return undefined;
            };
        }

        // Performance: Optimize scroll events
        let ticking = false;
        function updateScrollPosition() {
            // Scroll-based animations could go here
            ticking = false;
        }

        window.addEventListener('scroll', function() {
            if (!ticking) {
                requestAnimationFrame(updateScrollPosition);
                ticking = true;
            }
        });

        // Error handling for localStorage
        function safeLocalStorage() {
            try {
                return localStorage;
            } catch (e) {
                return {
                    getItem: () => null,
                    setItem: () => {},
                    removeItem: () => {}
                };
            }
        }

        // Service Worker registration for PWA capabilities
        if ('serviceWorker' in navigator) {
            window.addEventListener('load', function() {
                // Service worker would be registered here in production
                console.log('Service Worker support detected');
            });
        }
    