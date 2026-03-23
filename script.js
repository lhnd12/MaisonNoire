/**
 * MAISON NOIRE - Global Scripts
 */

// 1. Initialize Icons
lucide.createIcons();

// 2. Page Loader (Works on all pages)
window.onload = () => {
    const loader = document.getElementById('loader');
    if (loader) loader.classList.add('hidden');
};

// 3. Navigation Menu Logic
const openMenu = document.getElementById('openMenu');
const closeMenu = document.getElementById('closeMenu');
const menuOverlay = document.getElementById('menuOverlay');

if (openMenu && closeMenu && menuOverlay) {
    openMenu.addEventListener('click', () => {
        menuOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    });

    closeMenu.addEventListener('click', () => {
        menuOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
}

/**
 * INDEX PAGE LOGIC
 */
if (window.location.pathname.includes('index.html') || window.location.pathname === '/') {
    
    // Parallax on Hero Image
    window.addEventListener('mousemove', (e) => {
        const img = document.querySelector('.hero-image img');
        if (img) {
            const x = (window.innerWidth - e.pageX) / 50;
            const y = (window.innerHeight - e.pageY) / 50;
            img.style.transform = `scale(1.1) translate(${x}px, ${y}px)`;
        }
    });

    // Scroll Observer for Products
    const observerOptions = { threshold: 0.1 };
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = "1";
                entry.target.style.transform = "translateY(0)";
            }
        });
    }, observerOptions);

    document.querySelectorAll('.product-card').forEach(card => {
        card.style.opacity = "0";
        card.style.transform = "translateY(50px)";
        card.style.transition = "all 1s cubic-bezier(0.23, 1, 0.32, 1)";
        observer.observe(card);

        // Product Click Logic
        card.addEventListener('click', () => {
            const productData = {
                name: card.querySelector('h3').innerText,
                price: card.querySelector('.price').innerText,
                img: card.querySelector('img').src,
                category: card.querySelector('span').innerText,
                desc: getDesc(card.querySelector('h3').innerText)
            };
            localStorage.setItem('selectedProduct', JSON.stringify(productData));
            window.location.href = 'product-details.html';
        });
    });

    // Editorial Parallax
    window.addEventListener('scroll', () => {
        const visual = document.querySelector('.floating-img img');
        const section = document.querySelector('.editorial-section');
        if (visual && section) {
            const offsetTop = section.offsetTop;
            if (window.scrollY > offsetTop - window.innerHeight) {
                let value = (window.scrollY - offsetTop) * 0.1;
                visual.style.transform = `translateY(${value}px) scale(1.1)`;
            }
        }
    });

    // Video Scroll Zoom
    const video = document.querySelector('.bg-video');
    const videoSection = document.querySelector('.video-showcase');
    if (video && videoSection) {
        window.addEventListener('scroll', () => {
            const sectionTop = videoSection.offsetTop;
            if (window.scrollY > sectionTop - window.innerHeight && window.scrollY < sectionTop + window.innerHeight) {
                const zoomValue = 1 + (window.scrollY - sectionTop + window.innerHeight) * 0.0001;
                video.style.transform = `scale(${Math.max(1, zoomValue)})`;
            }
        });
    }
}

/**
 * PRODUCT DETAILS PAGE LOGIC
 */
if (window.location.pathname.includes('product-details.html')) {
    document.addEventListener('DOMContentLoaded', () => {
        const data = JSON.parse(localStorage.getItem('selectedProduct'));
        if (data) {
            if (document.getElementById('prodName')) document.getElementById('prodName').innerText = data.name;
            if (document.getElementById('prodPrice')) document.getElementById('prodPrice').innerText = data.price;
            if (document.getElementById('displayImg')) document.getElementById('displayImg').src = data.img;
            if (document.querySelector('.category')) document.querySelector('.category').innerText = `THE ARCHIVE / ${data.category}`;
            if (document.getElementById('prodDesc')) document.getElementById('prodDesc').innerText = data.desc;
            document.title = `${data.name} | MAISON NOIRE`;
        }
    });
}

// Global Footer Effects
window.addEventListener('scroll', () => {
    const footer = document.querySelector('.underground-footer');
    const giantLogo = document.querySelector('.giant-logo');
    if (footer && giantLogo) {
        const scrollPosition = window.innerHeight + window.scrollY;
        if (scrollPosition > footer.offsetTop) {
            const opacity = (scrollPosition - footer.offsetTop) / 500;
            giantLogo.style.opacity = Math.min(opacity, 1);
        }
    }
});

// Utility: Descriptions
function getDesc(name) {
    const descriptions = {
        'DRAPED SILK GOWN': 'Hand-draped in our Paris atelier, this piece explores the fluidity of shadows. A silhouette that challenges structure through the medium of ultra-fine silk.',
        'SCULPTED BLAZER': 'An architectural masterpiece. Sharp shoulders meeting a cinched waist, crafted from heavy Italian wool.',
        'VOID ANKLE BOOTS': 'Carved from a single piece of matte leather. The hidden zipper and square toe provide a seamless transition.'
    };
    return descriptions[name.toUpperCase()] || "Underground luxury piece.";
}

// Collection Parallax Effect
window.addEventListener('scroll', () => {
    const items = document.querySelectorAll('.capsule-item');
    items.forEach(item => {
        const speed = item.getAttribute('data-speed') || 2;
        const yPos = -(window.scrollY * speed / 100);
        item.style.transform = `translateY(${yPos}px)`;
    });
});

// Zid had l-logic f getDesc dial script.js
function getDesc(name) {
    const descriptions = {
        'DRAPED SILK GOWN': 'Hand-draped in our Paris atelier, this piece explores the fluidity of shadows. A silhouette that challenges structure through the medium of ultra-fine silk.',
        'SCULPTED BLAZER': 'An architectural masterpiece. Sharp shoulders meeting a cinched waist, crafted from heavy Italian wool.',
        'VOID ANKLE BOOTS': 'Carved from a single piece of matte leather. The hidden zipper and square toe provide a seamless transition.',
        // New Collection items
        'THE VOID COAT': 'A heavy-weight wool masterpiece designed to envelop the wearer in a protective shadow. Features internal harness straps and raw-edge finishing.',
        'ASYMMETRIC BLAZER': 'Deconstructed tailoring at its finest. This blazer challenges traditional symmetry with a multi-layered lapel and architectural venting.'
    };
    // Standardize to uppercase to match h3 text
    return descriptions[name.toUpperCase()] || "Underground luxury piece from the 2026 Collection.";
}

// Logic dyal l-klik (General for both Archive and Collection)
document.querySelectorAll('.product-card').forEach(card => {
    card.addEventListener('click', () => {
        const productData = {
            name: card.querySelector('h3:not(.price)').innerText,
            price: card.querySelector('.price').innerText,
            img: card.querySelector('img').src,
            category: card.querySelector('span').innerText,
            desc: getDesc(card.querySelector('h3:not(.price)').innerText)
        };
        localStorage.setItem('selectedProduct', JSON.stringify(productData));
        window.location.href = 'product-details.html';
    });
});

// Sustainability Stats Animation
const statItems = document.querySelectorAll('.stat-item span');
const statObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateX(0)";
            // Tqder t-zid hna logic dial count-up animation ila bghiti
        }
    });
}, { threshold: 0.5 });

document.querySelectorAll('.stat-item').forEach(item => {
    item.style.opacity = "0";
    item.style.transform = "translateX(-20px)";
    item.style.transition = "all 1s cubic-bezier(0.23, 1, 0.32, 1)";
    statObserver.observe(item);
});

// Cart Elements
const cartOverlay = document.getElementById('cartOverlay');
const closeCart = document.getElementById('closeCart');
const cartIcon = document.querySelector('[data-lucide="shopping-bag"]');
let cart = JSON.parse(localStorage.getItem('maison_cart')) || [];

// Open/Close Cart
if (cartIcon) cartIcon.addEventListener('click', () => cartOverlay.classList.add('active'));
if (closeCart) closeCart.addEventListener('click', () => cartOverlay.classList.remove('active'));

// Update Cart Display
function updateCartUI() {
    const cartItemsContainer = document.getElementById('cartItems');
    const cartCount = document.getElementById('cart-count');
    const cartTotal = document.getElementById('cart-total');
    
    cartItemsContainer.innerHTML = '';
    let total = 0;

    if (cart.length === 0) {
        cartItemsContainer.innerHTML = '<div class="empty-msg">THE VOID IS EMPTY.</div>';
    } else {
        cart.forEach((item, index) => {
            total += parseFloat(item.price.replace('$', '').replace(',', ''));
            cartItemsContainer.innerHTML += `
                <div class="cart-item">
                    <img src="${item.img}" alt="${item.name}">
                    <div class="item-details">
                        <h4>${item.name}</h4>
                        <p>${item.price}</p>
                        <div class="remove-item" onclick="removeFromCart(${index})">Remove</div>
                    </div>
                </div>
            `;
        });
    }

    cartCount.innerText = cart.length;
    cartTotal.innerText = `$${total.toLocaleString()}`;
    localStorage.setItem('maison_cart', JSON.stringify(cart));
}

// Add to Cart Logic (For product-details.html)
const addToBagBtn = document.querySelector('.add-to-cart');
if (addToBagBtn) {
    addToBagBtn.addEventListener('click', () => {
        const productData = JSON.parse(localStorage.getItem('selectedProduct'));
        cart.push(productData);
        updateCartUI();
        cartOverlay.classList.add('active'); // Open cart after adding
    });
}

// Remove from Cart
window.removeFromCart = (index) => {
    cart.splice(index, 1);
    updateCartUI();
};

// Initial Load
updateCartUI();

// Search Elements
const searchOverlay = document.getElementById('searchOverlay');
const openSearch = document.querySelector('[data-lucide="search"]');
const closeSearch = document.getElementById('closeSearch');
const searchInput = document.getElementById('searchInput');

// Open/Close Search
if (openSearch) {
    openSearch.addEventListener('click', () => {
        searchOverlay.classList.add('active');
        setTimeout(() => searchInput.focus(), 500); // Auto-focus input
        document.body.style.overflow = 'hidden';
    });
}

if (closeSearch) {
    closeSearch.addEventListener('click', () => {
        searchOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    });
}

// Close on ESC key
window.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
        searchOverlay.classList.remove('active');
        document.body.style.overflow = 'auto';
    }
});

// Simple Search Logic (Filtering Archive)
if (searchInput) {
    searchInput.addEventListener('input', (e) => {
        const term = e.target.value.toUpperCase();
        const resultsContainer = document.getElementById('searchResults');
        
        // Items to search through (Archive + Collection)
        const items = [
            { name: 'DRAPED SILK GOWN', price: '$1,200' },
            { name: 'SCULPTED BLAZER', price: '$850' },
            { name: 'VOID ANKLE BOOTS', price: '$640' },
            { name: 'THE VOID COAT', price: '$2,400' },
            { name: 'ASYMMETRIC BLAZER', price: '$1,850' }
        ];

        if (term.length > 1) {
            const filtered = items.filter(item => item.name.includes(term));
            resultsContainer.innerHTML = filtered.map(item => `
                <div class="search-result-item" style="cursor:pointer; padding: 10px 0; border-bottom: 1px solid #111;">
                    <h4 style="font-size: 0.8rem; letter-spacing: 1px;">${item.name}</h4>
                    <span style="font-size: 0.7rem; color: #555;">${item.price}</span>
                </div>
            `).join('');
        } else {
            resultsContainer.innerHTML = '';
        }
    });
}