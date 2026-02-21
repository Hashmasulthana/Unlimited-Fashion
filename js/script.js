// Product Data
const products = [
    // Men
    { id: 1, name: "Classic White Tee", category: "men", price: 25, img: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?auto=format&fit=crop&w=500&q=60" },
    { id: 2, name: "Casual Linen Shirt", category: "men", price: 45, img: "https://images.unsplash.com/photo-1596755094514-f87e34085b2c?auto=format&fit=crop&w=500&q=60" },
    { id: 3, name: "Slim Fit Jeans", category: "men", price: 60, img: "https://images.unsplash.com/photo-1542272604-787c3835535d?auto=format&fit=crop&w=500&q=60" },
    { id: 4, name: "Urban Hoodie", category: "men", price: 55, img: "https://images.unsplash.com/photo-1556821840-3a63f95609a7?auto=format&fit=crop&w=500&q=60" },
    
    // Women
    { id: 5, name: "Ethnic Kurti", category: "women", price: 50, img: "https://images.unsplash.com/photo-1583391726247-1d5839f76d9e?auto=format&fit=crop&w=500&q=60" },
    { id: 6, name: "Silk Saree", category: "women", price: 85, img: "https://images.unsplash.com/photo-1610030469983-98e550d6193c?auto=format&fit=crop&w=500&q=60" },
    { id: 7, name: "Summer Top", category: "women", price: 30, img: "https://images.unsplash.com/photo-1564257631407-4deb1f99d992?auto=format&fit=crop&w=500&q=60" },
    { id: 8, name: "Floral Dress", category: "women", price: 65, img: "https://images.unsplash.com/photo-1595777457583-95e059d581b8?auto=format&fit=crop&w=500&q=60" },

    // Kids
    { id: 9, name: "Boys Casual Set", category: "kids", price: 35, img: "https://images.unsplash.com/photo-1519340241574-2cec6aef0c01?auto=format&fit=crop&w=500&q=60" },
    { id: 10, name: "Girls Party Dress", category: "kids", price: 40, img: "https://images.unsplash.com/photo-1622290291468-a28f7a7dc6a8?auto=format&fit=crop&w=500&q=60" }
];

let cartCount = 0;

// --- Navigation Logic ---
function showPage(pageId) {
    // Hide all sections
    document.querySelectorAll('.page-section').forEach(section => {
        section.classList.remove('active-section');
    });

    // Show selected section
    document.getElementById(pageId).classList.add('active-section');

    // Update active nav link
    document.querySelectorAll('.nav-links a').forEach(link => {
        link.classList.remove('active');
    });
    
    // Find the link that calls this function and add active class (simple approximation)
    // For a real app, we'd match href or ID. Here we just scroll to top.
    window.scrollTo(0, 0);

    // Close mobile menu if open
    document.querySelector('.nav-links').classList.remove('active');
}

function toggleMenu() {
    document.querySelector('.nav-links').classList.toggle('active');
}

// --- Product Logic ---
function renderProducts(filter = 'all') {
    const grid = document.getElementById('product-grid');
    grid.innerHTML = ''; // Clear current

    const filteredProducts = filter === 'all' 
        ? products 
        : products.filter(p => p.category === filter);

    filteredProducts.forEach(product => {
        const card = document.createElement('div');
        card.className = 'product-card';
        card.innerHTML = `
            <img src="${product.img}" alt="${product.name}" class="product-img">
            <div class="product-info">
                <h3 class="product-name">${product.name}</h3>
                <span class="product-price">$${product.price}</span>
                <button class="add-to-cart-btn" onclick="addToCart('${product.name}')">Add to Cart</button>
            </div>
        `;
        grid.appendChild(card);
    });

    // Update filter button styles
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.classList.remove('active');
        if(btn.textContent.toLowerCase() === filter || (filter === 'all' && btn.textContent === 'All')) {
            btn.classList.add('active');
        }
    });
}

function filterProducts(category) {
    showPage('products'); // Switch to products page
    renderProducts(category); // Render specific category
}

// --- Cart Logic ---
function addToCart(productName) {
    cartCount++;
    document.getElementById('cart-count').innerText = cartCount;
    
    // Simple feedback
    // In a real app, you'd open a modal or update a cart drawer
    alert(`${productName} added to cart!`);
}

// --- Form Handling ---
function handleFormSubmit(event) {
    event.preventDefault();
    alert("Thank you for your message! We will get back to you shortly.");
    event.target.reset();
}

// --- Initialization ---
document.addEventListener('DOMContentLoaded', () => {
    renderProducts('all'); // Load all products on start
});