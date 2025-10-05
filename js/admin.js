// JavaScript for Admin Dashboard

// Sample data for admin dashboard
const adminData = {
    products: [
        { id: 1, name: "Maasai Beaded Evening Bag", category: "beadwork", price: 89.99, stock: 8, status: "Active" },
        { id: 2, name: "African Crochet Summer Top", category: "crochet", price: 45.99, stock: 12, status: "Active" },
        { id: 3, name: "Samburu Beaded Statement Necklace", category: "beadwork", price: 65.99, stock: 5, status: "Active" },
        { id: 4, name: "Kenyan Wool Crochet Scarf", category: "crochet", price: 35.99, stock: 15, status: "Active" },
        // ... match with your products array
    ],
    // ... rest of admin data
};

// Initialize admin dashboard
document.addEventListener('DOMContentLoaded', function() {
    // Set up sidebar toggle
    setupSidebar();
    
    // Load dashboard data
    if (document.getElementById('recentOrdersTable')) {
        loadDashboardData();
    }
    
    // Load products if on products page
    if (document.getElementById('productsTable')) {
        loadProducts();
        setupProductForm();
    }
    
    // Load orders if on orders page
    if (document.getElementById('ordersTable')) {
        loadOrders();
    }
    
    // Load messages if on messages page
    if (document.getElementById('messagesTable')) {
        loadMessages();
    }
    
    // Load profile if on profile page
    if (document.getElementById('profileForm')) {
        loadProfile();
        setupProfileForm();
    }
});

// Set up sidebar toggle functionality
function setupSidebar() {
    const sidebarCollapse = document.getElementById('sidebarCollapse');
    const sidebar = document.getElementById('sidebar');
    const content = document.querySelector('.admin-content');
    
    if (sidebarCollapse) {
        sidebarCollapse.addEventListener('click', function() {
            sidebar.classList.toggle('active');
            content.classList.toggle('active');
        });
    }
}

// Load dashboard overview data
function loadDashboardData() {
    // Update stats cards
    document.getElementById('totalProducts').textContent = adminData.products.length;
    document.getElementById('pendingOrders').textContent = adminData.orders.filter(order => order.status === 'Pending').length;
    document.getElementById('newMessages').textContent = adminData.messages.filter(msg => !msg.read).length;
    
    // Update badge counts in sidebar
    document.getElementById('pendingOrdersCount').textContent = adminData.orders.filter(order => order.status === 'Pending').length;
    document.getElementById('newMessagesCount').textContent = adminData.messages.filter(msg => !msg.read).length;
    
    // Load recent orders
    const ordersTable = document.getElementById('recentOrdersTable').getElementsByTagName('tbody')[0];
    const recentOrders = adminData.orders.slice(0, 3); // Get first 3 orders
    
    recentOrders.forEach(order => {
        const row = ordersTable.insertRow();
        row.innerHTML = `
            <td>#${order.id}</td>
            <td>${order.customer}</td>
            <td>$${order.amount}</td>
            <td><span class="badge ${getStatusBadgeClass(order.status)}">${order.status}</span></td>
        `;
    });
    
    // Load recent messages
    const messagesList = document.getElementById('recentMessagesList');
    const recentMessages = adminData.messages.slice(0, 3); // Get first 3 messages
    
    recentMessages.forEach(message => {
        const messageItem = document.createElement('a');
        messageItem.href = '#';
        messageItem.className = `list-group-item list-group-item-action ${!message.read ? 'font-weight-bold' : ''}`;
        messageItem.innerHTML = `
            <div class="d-flex w-100 justify-content-between">
                <h6 class="mb-1">${message.subject}</h6>
                <small>${message.date}</small>
            </div>
            <p class="mb-1">${message.name} - ${message.message.substring(0, 50)}...</p>
        `;
        messagesList.appendChild(messageItem);
    });
}

// Load products management page
function loadProducts() {
    const productsTable = document.getElementById('productsTable').getElementsByTagName('tbody')[0];
    
    adminData.products.forEach(product => {
        const row = productsTable.insertRow();
        row.innerHTML = `
            <td>${product.id}</td>
            <td>${product.name}</td>
            <td><span class="badge bg-secondary">${product.category}</span></td>
            <td>$${product.price}</td>
            <td>${product.stock}</td>
            <td><span class="badge ${getStatusBadgeClass(product.status)}">${product.status}</span></td>
            <td>
                <button class="btn btn-sm btn-warning me-1" onclick="editProduct(${product.id})">
                    <i class="fas fa-edit"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteProduct(${product.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
    });
}

// Load orders management page
function loadOrders() {
    const ordersTable = document.getElementById('ordersTable').getElementsByTagName('tbody')[0];
    
    adminData.orders.forEach(order => {
        const row = ordersTable.insertRow();
        row.innerHTML = `
            <td>#${order.id}</td>
            <td>${order.customer}</td>
            <td>$${order.amount}</td>
            <td>${order.date}</td>
            <td>
                <select class="form-select form-select-sm" onchange="updateOrderStatus(${order.id}, this.value)">
                    <option value="Pending" ${order.status === 'Pending' ? 'selected' : ''}>Pending</option>
                    <option value="Processing" ${order.status === 'Processing' ? 'selected' : ''}>Processing</option>
                    <option value="Shipped" ${order.status === 'Shipped' ? 'selected' : ''}>Shipped</option>
                    <option value="Completed" ${order.status === 'Completed' ? 'selected' : ''}>Completed</option>
                    <option value="Cancelled" ${order.status === 'Cancelled' ? 'selected' : ''}>Cancelled</option>
                </select>
            </td>
            <td>
                <button class="btn btn-sm btn-info" onclick="viewOrder(${order.id})">
                    <i class="fas fa-eye"></i>
                </button>
            </td>
        `;
    });
}

// Load messages management page
function loadMessages() {
    const messagesTable = document.getElementById('messagesTable').getElementsByTagName('tbody')[0];
    
    adminData.messages.forEach(message => {
        const row = messagesTable.insertRow();
        row.className = message.read ? '' : 'table-active';
        row.innerHTML = `
            <td>${message.name}</td>
            <td>${message.email}</td>
            <td>${message.subject}</td>
            <td>${message.date}</td>
            <td>
                <span class="badge ${message.read ? 'bg-secondary' : 'bg-success'}">
                    ${message.read ? 'Read' : 'New'}
                </span>
            </td>
            <td>
                <button class="btn btn-sm btn-primary me-1" onclick="viewMessage(${message.id})">
                    <i class="fas fa-eye"></i>
                </button>
                <button class="btn btn-sm btn-danger" onclick="deleteMessage(${message.id})">
                    <i class="fas fa-trash"></i>
                </button>
            </td>
        `;
    });
}

// Load profile settings
function loadProfile() {
    // In a real app, this would load from backend
    const profileData = {
        name: "Admin User",
        email: "admin@creativethreads.com",
        storeName: "CreativeThreads",
        description: "Handcrafted beadwork and crochet designs",
        address: "San Francisco, CA",
        phone: "+1 (555) 123-4567"
    };
    
    document.getElementById('name').value = profileData.name;
    document.getElementById('email').value = profileData.email;
    document.getElementById('storeName').value = profileData.storeName;
    document.getElementById('description').value = profileData.description;
    document.getElementById('address').value = profileData.address;
    document.getElementById('phone').value = profileData.phone;
}

// Set up product form
function setupProductForm() {
    const productForm = document.getElementById('productForm');
    
    if (productForm) {
        productForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const formData = new FormData(productForm);
            const product = {
                id: adminData.products.length + 1,
                name: formData.get('name'),
                category: formData.get('category'),
                price: parseFloat(formData.get('price')),
                stock: parseInt(formData.get('stock')),
                status: formData.get('status'),
                description: formData.get('description')
            };
            
            // In a real app, you would send to backend
            adminData.products.push(product);
            alert('Product added successfully!');
            productForm.reset();
            
            // Refresh products table
            if (document.getElementById('productsTable')) {
                const tbody = document.getElementById('productsTable').getElementsByTagName('tbody')[0];
                tbody.innerHTML = '';
                loadProducts();
            }
        });
    }
}

// Set up profile form
function setupProfileForm() {
    const profileForm = document.getElementById('profileForm');
    
    if (profileForm) {
        profileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            // In a real app, you would send to backend
            alert('Profile updated successfully!');
        });
    }
}

// Helper function to get badge class based on status
function getStatusBadgeClass(status) {
    switch(status.toLowerCase()) {
        case 'active':
        case 'completed':
            return 'bg-success';
        case 'pending':
            return 'bg-warning';
        case 'processing':
            return 'bg-info';
        case 'out of stock':
            return 'bg-danger';
        default:
            return 'bg-secondary';
    }
}

// Product management functions
function editProduct(productId) {
    const product = adminData.products.find(p => p.id === productId);
    if (product) {
        alert(`Editing product: ${product.name}`);
        // In a real app, you would open a modal or redirect to edit page
    }
}

function deleteProduct(productId) {
    if (confirm('Are you sure you want to delete this product?')) {
        const index = adminData.products.findIndex(p => p.id === productId);
        if (index !== -1) {
            adminData.products.splice(index, 1);
            alert('Product deleted successfully!');
            
            // Refresh table
            const tbody = document.getElementById('productsTable').getElementsByTagName('tbody')[0];
            tbody.innerHTML = '';
            loadProducts();
        }
    }
}

// Order management functions
function updateOrderStatus(orderId, newStatus) {
    const order = adminData.orders.find(o => o.id === orderId);
    if (order) {
        order.status = newStatus;
        alert(`Order #${orderId} status updated to ${newStatus}`);
    }
}

function viewOrder(orderId) {
    const order = adminData.orders.find(o => o.id === orderId);
    if (order) {
        alert(`Viewing order #${orderId}\nCustomer: ${order.customer}\nAmount: $${order.amount}\nStatus: ${order.status}`);
    }
}

// Message management functions
function viewMessage(messageId) {
    const message = adminData.messages.find(m => m.id === messageId);
    if (message) {
        // Mark as read
        message.read = true;
        
        alert(`Message from: ${message.name}\nEmail: ${message.email}\nSubject: ${message.subject}\n\nMessage: ${message.message}`);
        
        // Refresh messages table if on messages page
        if (document.getElementById('messagesTable')) {
            const tbody = document.getElementById('messagesTable').getElementsByTagName('tbody')[0];
            tbody.innerHTML = '';
            loadMessages();
        }
    }
}

function deleteMessage(messageId) {
    if (confirm('Are you sure you want to delete this message?')) {
        const index = adminData.messages.findIndex(m => m.id === messageId);
        if (index !== -1) {
            adminData.messages.splice(index, 1);
            alert('Message deleted successfully!');
            
            // Refresh table
            const tbody = document.getElementById('messagesTable').getElementsByTagName('tbody')[0];
            tbody.innerHTML = '';
            loadMessages();
        }
    }
}