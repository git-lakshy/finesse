// Product Data (Mock Database)
const products = [
    {
        id: 1,
        name: "Miami Cuban Link",
        category: "chains",
        price: 24999,
        image: "images/products/chains/10mm24_silvermiamicubanlink_1000x_662a874c-13e6-4879-beee-13a9a7922a2d.webp",
        description: "Premium 18k gold plated chain with diamond cut links for maximum shine."
    },
    {
        id: 2,
        name: "Classic Box Chain",
        category: "chains",
        price: 18500,
        image: "images/products/chains/CSCHAINM11_2_1024x1024.webp",
        description: "A timeless classic. Sturdy box links that sit perfectly on the collarbone."
    },
    {
        id: 3,
        name: "Obsidian Signet",
        category: "rings",
        price: 9999,
        image: "images/products/rings/download.jpg",
        description: "Hand-forged sterling silver ring with a genuine black obsidian stone."
    },
    {
        id: 4,
        name: "Lion Crest Ring",
        category: "rings",
        price: 12499,
        image: "images/products/rings/lion-ring-greek-ornament-3d-model-stl-3dm_4.jpg",
        description: "Intricate 3D modeled lion head ring with Greek ornamentation."
    },
    {
        id: 5,
        name: "Cyber Bracelet",
        category: "bracelets",
        price: 6499,
        image: "images/products/bracelets/Screenshot_2022-03-05-21-03-38-56_1c337646f29875672b5a61192b9010f9.webp",
        description: "Futuristic design featuring matte black steel and gold accents."
    },
    {
        id: 6,
        name: "Heavy Duty Link",
        category: "bracelets",
        price: 8999,
        image: "images/products/bracelets/e43fd284-929a-40c3-8059-b9400c8af542.webp",
        description: "Thick, durable links for a bold statement."
    },
    {
        id: 7,
        name: "Minimalist Cuff",
        category: "bracelets",
        price: 4500,
        image: "images/products/cuffs/download.jpg",
        description: "Sleek and simple. The perfect everyday accessory."
    },
    {
        id: 8,
        name: "Hammered Cuff",
        category: "bracelets",
        price: 5500,
        image: "images/products/cuffs/il_570xN.3558251112_hfj4.avif",
        description: "Hand-hammered texture catching the light from every angle."
    },
    {
        id: 9,
        name: "Silver Bar Pendant",
        category: "necklaces",
        price: 7999,
        image: "images/products/pendants/-473Wx593H-700311597-silver-MODEL.avif",
        description: "Vertical bar pendant on a delicate silver chain."
    },
    {
        id: 10,
        name: "Platinum Geo Pendant",
        category: "necklaces",
        price: 15999,
        image: "images/products/pendants/jewelove-men-of-platinum-geometrical-platinum-diamond-pendant-for-men-jl-pt-p-193-24695056498840.jpg",
        description: "Geometric platinum pendant set with a single diamond."
    },
    {
        id: 11,
        name: "Chronograph Noir",
        category: "watches",
        price: 28999,
        image: "images/products/watches/796a2555fe814c3ca198b22fc353fb2f-goods.webp",
        description: "Matte black chronograph with gold indices. Precision movement."
    },
    {
        id: 12,
        name: "Royal Oak Style",
        category: "watches",
        price: 35500,
        image: "images/products/watches/Sa8e35a1164d143f196fc943ae90f9111M.webp",
        description: "Iconic octagonal bezel design in brushed steel."
    },
    {
        id: 13,
        name: "Vintage Leather",
        category: "watches",
        price: 19999,
        image: "images/products/watches/il_fullxfull.6811873648_o0pq.webp",
        description: "Vintage inspired dial with a genuine leather strap."
    },
    {
        id: 14,
        name: "Quirky Studs",
        category: "earrings",
        price: 4999,
        image: "images/products/earrings/f509d1c3-4428-4aaf-b02b-c90dbe4bbbab1712212794406GoldneraQuirkyStudsEarrings3.webp",
        description: "Unique gold plated studs for a subtle flex."
    },
    {
        id: 15,
        name: "Dragon King Cuff",
        category: "earrings",
        price: 3499,
        image: "images/products/earrings/the-men-thing-nose-ear-ring-pair-both-ears-dragon-king-pure-titanium-steel-ear-crawler-hook-pin-cuff-earrings-for-men-boys-2-pcs-1170968486.webp",
        description: "Dragon ear cuff in titanium steel. No piercing required."
    },
    {
        id: 16,
        name: "Classic Hoop",
        category: "earrings",
        price: 2999,
        image: "images/products/earrings/images.jpg",
        description: "Simple, essential silver hoop earring."
    /*
    ========================================
    LAB QUESTION 1 IMPLEMENTATION
    Description: Add a new product/service to the Products page 
    and update the code so it is included.
    Added Product: Diamond Tennis Chain (ID: 17)
    ========================================
    */,
    {
        id: 17,
        name: "Diamond Tennis Chain",
        category: "chains",
        price: 49999,
        image: "images/products/chains/tennis_chain.jpg",
        description: "Exquisite diamond tennis chain, fully iced out."
    },
    /*
    ========================================
    LAB QUESTION 1 IMPLEMENTATION
    Description: Add a new product/service to the Products page 
    and update the code so it is included.
    Added Product: Diamond Tennis Chain (ID: 17)
    ========================================
    */
    {
        id: 17,
        name: "Diamond Tennis Chain",
        category: "chains",
        price: 49999,
        image: "images/products/chains/tennis_chain.jpg",
        description: "Exquisite diamond tennis chain, fully iced out."
    }
];

// Cart State
let cart = JSON.parse(localStorage.getItem('cart')) || [];

// DOM Elements (Queried inside init to support dynamic loading)
let cartCountEl;
let productsGridEl;

// Initialize
// Initialize
// Initialize
function init() {
    // Re-query elements that might be injected dynamically
    cartCountEl = document.getElementById('cart-count');
    productsGridEl = document.getElementById('products-grid');

    updateCartCount();

    // Check which page we are on to render appropriate content
    if (productsGridEl) {
        renderProducts(products); // Render all by default
    }

    // Check for product detail page
    const productDetailEl = document.getElementById('product-detail-container');
    if (productDetailEl) {
        loadProductDetails();
    }

    // Check for cart page
    const cartItemsEl = document.getElementById('cart-items');
    if (cartItemsEl) {
        renderCart();
    }

    setup3DTiltEffect();
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
} else {
    init();
}

// Update Cart Count in Nav
function updateCartCount() {
    if (cartCountEl) {
        const count = cart.reduce((acc, item) => acc + item.quantity, 0);
        cartCountEl.textContent = count;
        // Hide badge if 0
        cartCountEl.style.display = count === 0 ? 'none' : 'block';
    }
}

// Add to Cart
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (!product) return;

    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    saveCart();
    updateCartCount();

    // Simple notification (could be improved)
    alert(`${product.name} added to cart!`);
}

// Remove from Cart
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    saveCart();
    updateCartCount();
    renderCart(); // Re-render cart if on cart page
}

// Update Quantity
function updateQuantity(productId, change) {
    const item = cart.find(item => item.id === productId);
    if (!item) return;

    item.quantity += change;
    if (item.quantity <= 0) {
        removeFromCart(productId);
    } else {
        saveCart();
        updateCartCount();
        renderCart();
    }
}

// Save Cart to LocalStorage
function saveCart() {
    localStorage.setItem('cart', JSON.stringify(cart));
}

// Render Products Grid
function renderProducts(items) {
    productsGridEl.innerHTML = items.map(product => `
        <div class="product-card" onclick="window.location.href='product.html?id=${product.id}'">
            <div class="product-img-container">
                <img src="${product.image}" alt="${product.name}" class="product-img">
            </div>
            <div class="product-info">
                <h3 class="product-title">${product.name}</h3>
                <p class="product-price">₹${product.price.toLocaleString()}</p>
                <button class="btn-3d product-card-btn" onclick="event.stopPropagation(); addToCart(${product.id})">
                    <span>ADD</span>
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                </button>
            </div>
        </div>
    `).join('');
}

// Load Product Details
function loadProductDetails() {
    const params = new URLSearchParams(window.location.search);
    const id = parseInt(params.get('id'));
    const product = products.find(p => p.id === id);

    const container = document.getElementById('product-detail-container');

    if (!product) {
        container.innerHTML = '<h2>Product not found</h2>';
        return;
    }

    container.innerHTML = `
        <div class="detail-grid">
            <div class="detail-img-wrapper">
                <img src="${product.image}" alt="${product.name}" class="detail-img">
            </div>
            <div class="detail-info">
                <h1 class="detail-title">${product.name}</h1>
                <p class="detail-price">₹${product.price.toLocaleString()}</p>
                <p class="detail-desc">${product.description}</p>
                 <button class="btn-3d detail-btn" onclick="addToCart(${product.id})">
                    <span>ADD TO CART</span>
                    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="21" r="1"></circle><circle cx="20" cy="21" r="1"></circle><path d="M1 1h4l2.68 13.39a2 2 0 0 0 2 1.61h9.72a2 2 0 0 0 2-1.61L23 6H6"></path></svg>
                </button>
            </div>
        </div>
    `;

    // Add simple mouse movement effect for the detail image
    const imgWrapper = container.querySelector('.detail-img-wrapper');
    if (imgWrapper) {
        container.addEventListener('mousemove', (e) => {
            const rect = container.getBoundingClientRect();
            const x = (e.clientX - rect.left) / rect.width - 0.5;
            const y = (e.clientY - rect.top) / rect.height - 0.5;
            imgWrapper.style.transform = `perspective(1000px) rotateY(${x * 20}deg) rotateX(${-y * 20}deg)`;
        });
        container.addEventListener('mouseleave', () => {
            imgWrapper.style.transform = `perspective(1000px) rotateY(0deg) rotateX(0deg)`;
        });
    }
}

// Render Cart Page
function renderCart() {
    const container = document.getElementById('cart-items');
    const totalEl = document.getElementById('cart-total');

    if (cart.length === 0) {
        container.innerHTML = '<p style="text-align: center; color: #777;">Your cart is empty.</p>';
        totalEl.textContent = '0.00';
        return;
    }

    let total = 0;

    container.innerHTML = cart.map(item => {
        const itemTotal = item.price * item.quantity;
        total += itemTotal;
        return `
            <div class="cart-item-styled">
                <img src="${item.image}" class="cart-img">
                <div style="flex-grow: 1;" class="cart-item-info">
                    <h3>${item.name}</h3>
                    <p>₹${item.price.toLocaleString()}</p>
                </div>
                <div class="qty-controls">
                    <button onclick="updateQuantity(${item.id}, -1)" class="qty-btn">-</button>
                    <span>${item.quantity}</span>
                    <button onclick="updateQuantity(${item.id}, 1)" class="qty-btn">+</button>
                </div>
                <button onclick="removeFromCart(${item.id})" class="remove-btn">&times;</button>
            </div>
        `;
    }).join('');

    totalEl.textContent = total.toLocaleString('en-IN', { minimumFractionDigits: 2 });
}

// Filter Function
function filterProducts(category) {
    const buttons = document.querySelectorAll('.filter-btn');
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    if (category === 'all') {
        renderProducts(products);
    } else {
        const filtered = products.filter(p => p.category === category);
        renderProducts(filtered);
    }
}

// 3D Tilt Effect
function setup3DTiltEffect() {
    // ... existing tilt logic ...
}

// Feedback Form Submission with Validation
// Feedback Form Submission with Validation
function submitFeedback() {
    const nameInput = document.getElementById('fullname');
    const emailInput = document.getElementById('email');
    const mobileInput = document.getElementById('mobile');
    const commentsInput = document.getElementById('comments');

    const name = nameInput.value;
    const email = emailInput.value;
    const mobile = mobileInput.value;
    const comments = commentsInput.value;

    // Reset styles
    [nameInput, emailInput, mobileInput, commentsInput].forEach(inp => inp.classList.remove('invalid'));

    // Strict Validation
    const mobilePattern = /^[6-9]\d{9}$/;
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    let isValid = true;

    if (!name.trim()) {
        nameInput.classList.add('invalid');
        isValid = false;
    }

    if (!mobilePattern.test(mobile)) {
        mobileInput.classList.add('invalid');
        isValid = false;
    }

    if (!emailPattern.test(email)) {
        emailInput.classList.add('invalid');
        isValid = false;
    }

    if (!comments.trim()) {
        commentsInput.classList.add('invalid');
        isValid = false;
    }

    if (!isValid) {
        // wiggle animation or simple return
        return;
    }

    // Success styling with Modal
    const modal = document.getElementById('success-modal');
    const successText = document.getElementById('success-text');

    successText.textContent = `Thanks ${name}! Response recorded for ${email}. We will contact you at +91 ${mobile} if needed.`;

    modal.style.display = 'block';
    // Small delay to allow display block to apply before adding class for animation
    setTimeout(() => modal.classList.add('show'), 10);

    document.getElementById('feedback-form').reset();
}

function closeSuccessModal() {
    const modal = document.getElementById('success-modal');
    modal.classList.remove('show');
    setTimeout(() => {
        modal.style.display = 'none';
    }, 400); // Wait for transition
}
