// JavaScript for Creative Threads Client Pages

// Sample product data
const products = [
  {
    id: 1,
    name: "Maasai Beaded Evening Bag",
    category: "beadwork",
    price: 89.99,
    image: "https://ronnygdesigns.com/products/masaai-leather-beaded-bag",  
    description: "Traditional Maasai-inspired beaded evening bag with vibrant red, blue, and orange patterns.",
    featured: true,
    stock: 8
  },
  {
    id: 2,
    name: "African Crochet Summer Top",
    category: "crochet",
    price: 45.99,
    image: "https://images.unsplash.com/photo-1618354691373-d851c5c3a990?auto=format&fit=crop&w=800&q=80",
    description: "Lightweight crochet top with Kente cloth-inspired patterns, perfect for warm weather.",
    featured: true,
    stock: 12
  },
  {
    id: 3,
    name: "Samburu Beaded Statement Necklace",
    category: "beadwork",
    price: 65.99,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    description: "Bold beaded necklace featuring traditional Samburu colors and geometric patterns.",
    featured: true,
    stock: 5
  },
  {
    id: 4,
    name: "Kenyan Wool Crochet Scarf",
    category: "crochet",
    price: 35.99,
    image: "https://images.unsplash.com/photo-1547059471-38e43ee0ae92?auto=format&fit=crop&w=800&q=80",
    description: "Warm and cozy crochet scarf made from Kenyan wool with earthy tones.",
    featured: false,
    stock: 15
  },
  {
    id: 5,
    name: "Kikuyu Beaded Leather Bracelet",
    category: "beadwork",
    price: 24.99,
    image: "https://www.worldwomenworkshop.org/shop/one-of-a-kind-black-leather-maasai-beaded-bag",  
    description: "Handcrafted leather bracelet with intricate Kikuyu beadwork patterns.",
    featured: true,
    stock: 20
  },
  {
    id: 6,
    name: "African Print Crochet Market Bag",
    category: "crochet",
    price: 42.99,
    image: "https://images.unsplash.com/photo-1586023492120-958b2fc0e095?auto=format&fit=crop&w=800&q=80",
    description: "Sturdy crochet market bag featuring vibrant African print cotton yarn.",
    featured: false,
    stock: 10
  },
  {
    id: 7,
    name: "Maasai Warrior Beaded Cuff",
    category: "beadwork",
    price: 38.99,
    image: "https://www.worldwomenworkshop.org/shop/one-of-a-kind-black-leather-maasai-beaded-bag",  
    description: "Traditional Maasai warrior-style beaded cuff with symbolic patterns.",
    featured: true,
    stock: 7
  },
  {
    id: 8,
    name: "Ethiopian Cross Crochet Wall Hanging",
    category: "crochet",
    price: 55.99,
    image: "https://images.unsplash.com/photo-1585487000126-0a5bcdbcd0c8?auto=format&fit=crop&w=800&q=80",
    description: "Intricate crochet wall hanging featuring Ethiopian cross motifs.",
    featured: false,
    stock: 4
  },
  {
    id: 9,
    name: "Swahili Coast Beaded Earrings",
    category: "beadwork",
    price: 28.99,
    image: "https://images.unsplash.com/photo-1599643478518-a784e5dc4c8f?auto=format&fit=crop&w=800&q=80",
    description: "Elegant beaded earrings inspired by the colors of the Swahili coastline.",
    featured: true,
    stock: 18
  },
  {
    id: 10,
    name: "Nairobi Nights Crochet Shawl",
    category: "crochet",
    price: 67.99,
    image: "https://images.unsplash.com/photo-1547059471-38e43ee0ae92?auto=format&fit=crop&w=800&q=80",
    description: "Luxurious crochet shawl with patterns inspired by Nairobi's city lights.",
    featured: false,
    stock: 6
  }
];

// Initialize the client pages
document.addEventListener('DOMContentLoaded', function() {
    // Load featured products on home page
    if (document.getElementById('featuredProducts')) {
        loadFeaturedProducts();
    }
    
    // Load all products on shop page
    if (document.getElementById('allProducts')) {
        loadAllProducts();
    }
    
    // Set up contact form
    if (document.getElementById('contactForm')) {
        setupContactForm();
    }
    
    // Set up navbar scroll effect
    setupNavbarScroll();
});

// Load featured products on home page
function loadFeaturedProducts() {
    const featuredContainer = document.getElementById('featuredProducts');
    const featuredProducts = products.filter(product => product.featured);
    
    featuredProducts.forEach(product => {
        const productCard = createProductCard(product);
        featuredContainer.appendChild(productCard);
    });
}

// Load all products on shop page
function loadAllProducts() {
    const productsContainer = document.getElementById('allProducts');
    
    products.forEach(product => {
        const productCard = createProductCard(product);
        productsContainer.appendChild(productCard);
    });
}

// Create product card element
function createProductCard(product) {
    const col = document.createElement('div');
    col.className = 'col-md-6 col-lg-3';
    
    col.innerHTML = `
        <div class="card product-card h-100">
            <img src="${product.image}" class="card-img-top" alt="${product.name}">
            <div class="card-body d-flex flex-column">
                <span class="product-category">${product.category}</span>
                <h5 class="card-title mt-2">${product.name}</h5>
                <p class="card-text flex-grow-1">${product.description}</p>
                <div class="d-flex justify-content-between align-items-center mt-auto">
                    <span class="product-price">$${product.price}</span>
                    <button class="btn btn-primary btn-sm" onclick="addToCart(${product.id})">
                        <i class="fas fa-shopping-cart"></i> Add to Cart
                    </button>
                </div>
            </div>
        </div>
    `;
    
    return col;
}

// Add to cart functionality
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        // In a real app, you would add to localStorage or send to backend
        alert(`Added ${product.name} to cart!`);
        
        // Update cart count in navbar if it exists
        updateCartCount();
    }
}

// Update cart count in navbar
function updateCartCount() {
    const cartCount = document.getElementById('cartCount');
    if (cartCount) {
        const currentCount = parseInt(cartCount.textContent) || 0;
        cartCount.textContent = currentCount + 1;
    }
}

// Set up contact form submission
function setupContactForm() {
    const contactForm = document.getElementById('contactForm');
    
    contactForm.addEventListener('submit', function(e) {
        e.preventDefault();
        
        // Get form data
        const formData = new FormData(contactForm);
        const name = formData.get('name');
        const email = formData.get('email');
        const subject = formData.get('subject');
        const message = formData.get('message');
        
        // In a real application, you would send this data to your backend
        alert(`Thank you for your message, ${name}! I'll get back to you soon.`);
        contactForm.reset();
    });
}

// Set up navbar scroll effect
function setupNavbarScroll() {
    const navbar = document.querySelector('.navbar');
    
    window.addEventListener('scroll', function() {
        if (window.scrollY > 100) {
            navbar.classList.add('navbar-scrolled');
        } else {
            navbar.classList.remove('navbar-scrolled');
        }
    });
}

// Add CSS for navbar scroll effect
const style = document.createElement('style');
style.textContent = `
    .navbar-scrolled {
        padding-top: 0.5rem;
        padding-bottom: 0.5rem;
        background-color: rgba(255, 255, 255, 0.98) !important;
        box-shadow: 0 5px 15px rgba(0, 0, 0, 0.1);
    }
    
    .cart-count {
        background-color: #8B5A2B;
        color: white;
        border-radius: 50%;
        width: 20px;
        height: 20px;
        font-size: 0.75rem;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        margin-left: 5px;
    }
`;
document.head.appendChild(style);