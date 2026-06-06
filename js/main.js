// Main application logic
let currentFilter = 'all';
let currentSearch = '';
let productsData = [];

// DOM Elements
const productsContainer = document.getElementById('productsContainer');
const searchInput = document.getElementById('searchInput');
const searchBtn = document.getElementById('searchBtn');
const filterBtns = document.querySelectorAll('.filter-btn');
const navLinks = document.querySelectorAll('.nav-cat');
const heroExploreBtn = document.getElementById('heroExploreBtn');
const cartIcon = document.getElementById('cartIcon');
const cartOverlay = document.getElementById('cartOverlay');
const cartSidebar = document.getElementById('cartSidebar');
const closeCart = document.getElementById('closeCart');
const checkoutBtn = document.getElementById('checkoutBtn');
const historyBtn = document.getElementById('historyBtn');

// Load products from JSON
async function loadProducts() {
    try {
        const response = await fetch('data/products.json');
        const data = await response.json();
        productsData = data.products;
        renderProducts();
    } catch (error) {
        console.error('Error loading products:', error);
        if (productsContainer) {
            productsContainer.innerHTML = '<div class="loading">❌ Lỗi tải dữ liệu sản phẩm. Vui lòng thử lại sau!</div>';
        }
    }
}

// Render products based on filter and search
function renderProducts() {
    if (!productsContainer) return;
    
    let filtered = productsData.filter(product => {
        const matchCategory = currentFilter === 'all' || product.category === currentFilter;
        const matchSearch = product.name.toLowerCase().includes(currentSearch.toLowerCase()) || 
                           product.desc.toLowerCase().includes(currentSearch.toLowerCase());
        return matchCategory && matchSearch;
    });
    
    if (filtered.length === 0) {
        productsContainer.innerHTML = `<div class="loading">🔍 Không tìm thấy sản phẩm nào phù hợp với "${currentSearch}"</div>`;
        return;
    }
    
    productsContainer.innerHTML = filtered.map(product => {
    const categoryName = product.category === 'pc' ? 'Gaming PC' : (product.category === 'laptop' ? 'Laptop' : 'Phụ kiện');
    return `
        <div class="product-card" data-id="${product.id}">
            <div class="product-img">
                <img src="${product.imgIcon}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
                <span class="product-category">${categoryName}</span>
            </div>
            <div class="product-info">
                <div class="product-title">${product.name}</div>
                <div class="product-price">${CartManager.formatPrice(product.price)}</div>
                <div class="product-desc">${product.desc}</div>
                ${product.inStock ? 
                    `<button class="add-to-cart" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}">➕ Thêm vào giỏ</button>` :
                    `<button class="add-to-cart" disabled style="background:#ccc; cursor:not-allowed;">📦 Hết hàng</button>`
                }
            </div>
        </div>
    `;
}).join('');

document.querySelectorAll('.product-card').forEach(card => {
        card.addEventListener('click', (e) => {
            if (e.target.classList.contains('add-to-cart')) return;
            const id = parseInt(card.dataset.id);
            const product = productsData.find(p => p.id === id);
            if (product) openProductDetail(product);
        });
    });
    
    // Attach event listeners to add-to-cart buttons
    document.querySelectorAll('.add-to-cart').forEach(btn => {
        if (!btn.disabled) {
            btn.addEventListener('click', (e) => {
                e.stopPropagation();
                const id = parseInt(btn.dataset.id);
                const name = btn.dataset.name;
                const price = parseInt(btn.dataset.price);
                CartManager.addToCart(id, name, price);
            });
        }
    });
}

// Update active filter button
function setActiveFilter(selected) {
    filterBtns.forEach(btn => {
        btn.classList.remove('active');
        if (btn.dataset.filter === selected) {
            btn.classList.add('active');
        }
    });
}

// Cart sidebar functions
function openCartSidebar() {
    cartSidebar.classList.add('open');
    cartOverlay.classList.add('show');
    CartManager.updateCartUI(); // Refresh cart display
}

function closeCartSidebar() {
    cartSidebar.classList.remove('open');
    cartOverlay.classList.remove('show');
}

// Handle filter buttons
filterBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        currentFilter = btn.dataset.filter;
        setActiveFilter(currentFilter);
        renderProducts();
    });
});

// Handle search
function performSearch() {
    currentSearch = searchInput.value.trim();
    renderProducts();
}

searchBtn?.addEventListener('click', performSearch);
searchInput?.addEventListener('keyup', (e) => {
    if (e.key === 'Enter') performSearch();
});

// Handle navigation links
navLinks.forEach(link => {
    link.addEventListener('click', (e) => {
        e.preventDefault();
        const category = link.dataset.category;
        if (category === 'all') {
            currentFilter = 'all';
        } else if (category === 'pc') {
            currentFilter = 'pc';
        } else if (category === 'laptop') {
            currentFilter = 'laptop';
        } else if (category === 'phukien') {
            currentFilter = 'phukien';
        }
        setActiveFilter(currentFilter);
        renderProducts();
        
        // Update active nav link
        navLinks.forEach(nav => nav.classList.remove('active'));
        link.classList.add('active');
    });
});

// Hero explore button
heroExploreBtn?.addEventListener('click', () => {
    productsContainer?.scrollIntoView({ behavior: 'smooth' });
});

// Cart icon click
cartIcon?.addEventListener('click', openCartSidebar);

// Close cart
closeCart?.addEventListener('click', closeCartSidebar);
cartOverlay?.addEventListener('click', closeCartSidebar);

// Checkout button
checkoutBtn?.addEventListener('click', () => {
    const cart = CartManager.getCart();
    if (cart.length === 0) {
        CartManager.showToast('Chưa có sản phẩm trong giỏ hàng!');
        return;
    }
    
    if (!currentUser) {
        CartManager.showToast('⚠️ Vui lòng đăng nhập để đặt hàng!');
        openLoginPopup();
        return;
    }
    
    openAddressPopup();
});

// Handle cart quantity updates (event delegation)
document.addEventListener('click', (e) => {
    if (e.target.classList.contains('cart-qty-minus')) {
        const id = parseInt(e.target.dataset.id);
        CartManager.updateQuantity(id, -1);
    } else if (e.target.classList.contains('cart-qty-plus')) {
        const id = parseInt(e.target.dataset.id);
        CartManager.updateQuantity(id, 1);
    } else if (e.target.classList.contains('cart-remove')) {
        const id = parseInt(e.target.dataset.id);
        CartManager.removeItem(id);
    }
});

// Initialize app
document.addEventListener('DOMContentLoaded', () => {
    loadProducts();
});

// ========== SIÊU HIỆU ỨNG BÁ CHÁY ==========

// Tạo sao băng random
function createStars() {
    const effectDiv = document.getElementById('superEffect');
    for (let i = 0; i < 100; i++) {
        const star = document.createElement('div');
        star.classList.add('star');
        star.style.left = Math.random() * 100 + '%';
        star.style.top = Math.random() * 100 + '%';
        star.style.animationDelay = Math.random() * 2 + 's';
        effectDiv.appendChild(star);
    }
}

// Pháo hoa canvas
class Firework {
    constructor(canvas) {
        this.canvas = canvas;
        this.ctx = canvas.getContext('2d');
        this.particles = [];
        this.resize();
        window.addEventListener('resize', () => this.resize());
    }

    resize() {
        this.canvas.width = window.innerWidth;
        this.canvas.height = window.innerHeight;
    }

    createParticle(x, y) {
        const colors = ['#ff00de', '#00ffff', '#ff00ff', '#00ff00', '#ffff00'];
        for (let i = 0; i < 30; i++) {
            this.particles.push({
                x: x,
                y: y,
                vx: (Math.random() - 0.5) * 8,
                vy: (Math.random() - 0.5) * 8,
                life: 1,
                color: colors[Math.floor(Math.random() * colors.length)],
                size: Math.random() * 3 + 2
            });
        }
    }

    update() {
        this.ctx.fillStyle = 'rgba(0, 0, 0, 0.2)';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);
        
        this.particles = this.particles.filter(p => {
            p.x += p.vx;
            p.y += p.vy;
            p.life -= 0.02;
            p.vy += 0.2;
            
            this.ctx.globalAlpha = p.life;
            this.ctx.fillStyle = p.color;
            this.ctx.fillRect(p.x, p.y, p.size, p.size);
            
            return p.life > 0;
        });
        
        if (Math.random() < 0.05 && this.particles.length < 200) {
            this.createParticle(
                Math.random() * this.canvas.width,
                Math.random() * this.canvas.height * 0.3 + 50
            );
        }
        
        requestAnimationFrame(() => this.update());
    }

    start() {
        this.update();
    }
}

// Hiệu ứng nổ chữ
function textExplode() {
    const texts = document.querySelectorAll('.glitch-text, .neon-text, .laser-text');
    texts.forEach((text, index) => {
        setTimeout(() => {
            text.style.animation = 'none';
            text.offsetHeight;
            text.style.animation = 'containerZoom 0.5s ease';
        }, index * 200);
    });
}

// Khởi tạo hiệu ứng
document.addEventListener('DOMContentLoaded', () => {
    createStars();
    
    const canvas = document.getElementById('fireworkCanvas');
    if (canvas) {
        const firework = new Firework(canvas);
        firework.start();
    }
    
    textExplode();
    
    // Nút ENTER - thoát hiệu ứng
    const enterBtn = document.getElementById('enterBtn');
    const superEffect = document.getElementById('superEffect');
    
    if (enterBtn && superEffect) {
        enterBtn.addEventListener('click', () => {
            superEffect.classList.add('hide');
            
            // Sau khi ẩn hiệu ứng, hiện thêm toast welcome
            setTimeout(() => {
                const toast = document.createElement('div');
                toast.className = 'toast-message';
                toast.innerHTML = '🔥 WELCOME TO KAYYS TRẦN COMPUTER 🔥<br>⚡ CHÚC BRO MUA SẮM VUI VẺ ⚡';
                toast.style.background = 'linear-gradient(135deg, #ff00de, #00ffff)';
                toast.style.color = 'white';
                toast.style.fontWeight = 'bold';
                toast.style.textAlign = 'center';
                toast.style.fontSize = '1rem';
                toast.style.padding = '1rem 2rem';
                toast.style.bottom = '20px';
                toast.style.left = '50%';
                toast.style.transform = 'translateX(-50%)';
                document.body.appendChild(toast);
                
                setTimeout(() => toast.remove(), 4000);
            }, 800);
        });
    }
});

// ========== NHẠC NỀN TỪ FILE MP3 (ĐÃ TEST) ==========
document.addEventListener('DOMContentLoaded', function() {
    console.log('🔊 Đang khởi tạo nhạc nền...');

    const musicFileName = 'nhac-nen.mp3';
    const audioPath = `audio/(154) 2,000 Subscribers Mashup Mix Of NoCopyrightSounds Nostalgia Songs - YouTube.mp3`;
  

    // Tạo audio object
    const audio = new Audio(audioPath);
    audio.loop = true;  // Tự động phát lại
    audio.volume = 0.5; // Âm lượng 50%

    // Tạo nút điều khiển
    const musicBtn = document.createElement('button');
    musicBtn.id = 'music-control';
    musicBtn.innerHTML = '🔇 BẬT NHẠC';
    musicBtn.style.cssText = `
        position: fixed;
        bottom: 20px;
        right: 20px;
        background: linear-gradient(45deg, #ff5500, #ff3300);
        color: white;
        padding: 12px 20px;
        border-radius: 50px;
        font-weight: bold;
        cursor: pointer;
        z-index: 9999;
        font-family: Arial, sans-serif;
        font-size: 14px;
        border: none;
        box-shadow: 0 2px 10px rgba(0,0,0,0.2);
        transition: 0.2s;
    `;
    musicBtn.onmouseover = () => musicBtn.style.transform = 'scale(1.05)';
    musicBtn.onmouseout = () => musicBtn.style.transform = 'scale(1)';
    document.body.appendChild(musicBtn);

    let isPlaying = false;

    musicBtn.onclick = function() {
        if (!isPlaying) {
            audio.play().then(() => {
                musicBtn.innerHTML = '🔊 TẮT NHẠC';
                musicBtn.style.background = 'linear-gradient(45deg, #00b894, #00e6b8)';
                isPlaying = true;
                console.log('✅ Nhạc đang phát!');
            }).catch(error => {
                console.error('❌ Lỗi phát nhạc:', error);
                alert(`Không thể phát nhạc. Kiểm tra lại đường dẫn file: ${audioPath}`);
            });
        } else {
            audio.pause();
            musicBtn.innerHTML = '🔇 BẬT NHẠC';
            musicBtn.style.background = 'linear-gradient(45deg, #ff5500, #ff3300)';
            isPlaying = false;
            console.log('🔇 Đã tắt nhạc');
        }
    };

    console.log('✅ Nút điều khiển nhạc đã sẵn sàng!');
});

// ========== POPUP CHI TIẾT SẢN PHẨM ==========
const productPopup = document.getElementById('productPopup');
const closePopupBtn = document.getElementById('closePopupBtn');
const popupBody = document.getElementById('popupBody');

// Hàm mở popup chi tiết sản phẩm
function openProductDetail(product) {
    if (!product) return;
    
    // Xác định loại ảnh hiển thị
    const isImage = product.imgIcon && (product.imgIcon.includes('.jpg') || product.imgIcon.includes('.png') || product.imgIcon.includes('.jpeg') || product.imgIcon.includes('.webp'));
    
    popupBody.innerHTML = `
        <div class="popup-product-img">
            ${isImage ? 
                `<img src="${product.imgIcon}" alt="${product.name}" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">` :
                `<div class="img-placeholder">${product.imgIcon || '🖥️'}</div>`
            }
        </div>
        <div class="popup-product-title">${product.name}</div>
        <div class="popup-product-price">${CartManager.formatPrice(product.price)}</div>
        <div class="popup-product-desc">
            <i class="fas fa-info-circle"></i> ${product.desc}
        </div>
        ${product.inStock ? 
            `<button class="popup-add-to-cart" data-id="${product.id}" data-name="${product.name}" data-price="${product.price}">🛒 Thêm vào giỏ hàng</button>` :
            `<button class="popup-add-to-cart" disabled style="background:#ccc; cursor:not-allowed;">📦 Hết hàng</button>`
        }
    `;
    
    // Gắn sự kiện cho nút thêm vào giỏ trong popup
    const addBtn = document.querySelector('.popup-add-to-cart');
    if (addBtn && !addBtn.disabled) {
        addBtn.addEventListener('click', (e) => {
            e.stopPropagation();
            const id = parseInt(addBtn.dataset.id);
            const name = addBtn.dataset.name;
            const price = parseInt(addBtn.dataset.price);
            CartManager.addToCart(id, name, price);
            // Không đóng popup, chỉ thông báo
            const toast = document.createElement('div');
            toast.className = 'toast-message';
            toast.innerHTML = `✅ Đã thêm ${name} vào giỏ hàng!`;
            document.body.appendChild(toast);
            setTimeout(() => toast.remove(), 2000);
        });
    }
    
    productPopup.classList.add('show');
}

// Hàm đóng popup
function closeProductPopup() {
    productPopup.classList.remove('show');
}

// Sự kiện đóng popup
closePopupBtn?.addEventListener('click', closeProductPopup);
productPopup?.addEventListener('click', (e) => {
    if (e.target === productPopup) closeProductPopup();
});

// Đóng popup bằng phím ESC
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && productPopup.classList.contains('show')) {
        closeProductPopup();
    }
});

// ========== ĐĂNG NHẬP / ĐĂNG KÝ ==========
const loginPopup = document.getElementById('loginPopup');
const closeLoginBtn = document.getElementById('closeLoginBtn');
const userIcon = document.getElementById('userIcon');
const userNameDisplay = document.getElementById('userNameDisplay');
const logoutBtn = document.getElementById('logoutBtn');

let currentUser = localStorage.getItem('currentUser') ? JSON.parse(localStorage.getItem('currentUser')) : null;

// ========== PHÂN QUYỀN ADMIN (THÊM MỚI) ==========

// Kiểm tra có phải admin không
function isAdmin() {
    return currentUser && currentUser.role === 'admin';
}

// Khởi tạo tài khoản admin mặc định
function initDefaultAdmin() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const adminExists = users.find(u => u.username === 'admin');
    
    if (!adminExists) {
        users.push({
            id: Date.now(),
            fullname: 'Administrator',
            username: 'admin',
            password: 'admin123',
            role: 'admin',
            createdAt: new Date().toISOString()
        });
        localStorage.setItem('users', JSON.stringify(users));
        console.log('✅ Đã tạo tài khoản admin: admin / admin123');
    }
}

// Thêm menu admin vào header
function addAdminMenu() {
    if (document.querySelector('.admin-menu')) return;
    
    const navLinksDiv = document.querySelector('.nav-links');
    if (!navLinksDiv) return;
    
    const adminMenu = document.createElement('div');
    adminMenu.className = 'admin-menu';
    adminMenu.style.display = isAdmin() ? 'flex' : 'none';
    adminMenu.innerHTML = `
        <a href="#" id="adminDashboardBtn" class="admin-link" style="color:#ff00de;">
            <i class="fas fa-tachometer-alt"></i> Dashboard
        </a>
        <a href="#" id="adminProductsBtn" class="admin-link">
            <i class="fas fa-box"></i> QL Sản phẩm
        </a>
        <a href="#" id="adminOrdersBtn" class="admin-link">
            <i class="fas fa-truck"></i> QL Đơn hàng
        </a>
        <a href="#" id="adminUsersBtn" class="admin-link">
            <i class="fas fa-users"></i> QL Users
        </a>
    `;
    navLinksDiv.appendChild(adminMenu);
    
    // Gắn sự kiện cho menu admin
    document.getElementById('adminDashboardBtn')?.addEventListener('click', (e) => {
        e.preventDefault();
        if (isAdmin()) showAdminDashboard();
    });
    document.getElementById('adminProductsBtn')?.addEventListener('click', (e) => {
        e.preventDefault();
        if (isAdmin()) showAdminProductManager();
    });
    document.getElementById('adminOrdersBtn')?.addEventListener('click', (e) => {
        e.preventDefault();
        if (isAdmin()) showAdminAllOrders();
    });
    document.getElementById('adminUsersBtn')?.addEventListener('click', (e) => {
        e.preventDefault();
        if (isAdmin()) showAdminUsers();
    });
}

function toggleAdminMenu() {
    const adminMenu = document.querySelector('.admin-menu');
    if (adminMenu) {
        adminMenu.style.display = isAdmin() ? 'flex' : 'none';
    }
}

// ========== CÁC HÀM QUẢN TRỊ ADMIN ==========

let adminPopup = null;

function showAdminPopup(content, title) {
    if (adminPopup) adminPopup.remove();
    
    adminPopup = document.createElement('div');
    adminPopup.style.cssText = `position:fixed; top:0; left:0; width:100%; height:100%; background:rgba(0,0,0,0.9); z-index:20000; display:flex; align-items:center; justify-content:center; overflow-y:auto;`;
    
    const popupInner = document.createElement('div');
    popupInner.style.cssText = `background:white; border-radius:24px; max-width:1000px; width:90%; max-height:85vh; overflow-y:auto; position:relative; margin:2rem auto;`;
    
    const closeBtn = document.createElement('span');
    closeBtn.innerHTML = '&times;';
    closeBtn.style.cssText = `position:sticky; top:10px; right:20px; float:right; font-size:2rem; cursor:pointer; background:white; width:40px; height:40px; display:flex; align-items:center; justify-content:center; border-radius:50%; margin:10px; z-index:10;`;
    closeBtn.onclick = () => adminPopup.remove();
    
    popupInner.appendChild(closeBtn);
    const contentDiv = document.createElement('div');
    contentDiv.innerHTML = content;
    popupInner.appendChild(contentDiv);
    adminPopup.appendChild(popupInner);
    document.body.appendChild(adminPopup);
}

function showAdminDashboard() {
    const allOrders = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const totalRevenue = allOrders.reduce((sum, order) => sum + order.total, 0);
    const totalOrders = allOrders.length;
    const totalUsers = users.filter(u => u.role !== 'admin').length;
    const totalProducts = productsData.length;
    
    const dashboardHTML = `
        <div style="padding:1rem;">
            <h2 style="color:#0b2b26;"><i class="fas fa-chart-line"></i> Tổng quan Dashboard</h2>
            <div style="display:grid; grid-template-columns:repeat(auto-fit,minmax(200px,1fr)); gap:1rem; margin:1rem 0;">
                <div style="background:linear-gradient(135deg,#0b2b26,#0f3b34); color:white; padding:1rem; border-radius:16px; text-align:center;">
                    <i class="fas fa-dollar-sign" style="font-size:2rem;"></i>
                    <h3>Doanh thu</h3>
                    <p style="font-size:1.5rem;">${CartManager.formatPrice(totalRevenue)}</p>
                </div>
                <div style="background:linear-gradient(135deg,#1e5a4c,#0f3b34); color:white; padding:1rem; border-radius:16px; text-align:center;">
                    <i class="fas fa-shopping-cart" style="font-size:2rem;"></i>
                    <h3>Đơn hàng</h3>
                    <p style="font-size:1.5rem;">${totalOrders}</p>
                </div>
                <div style="background:linear-gradient(135deg,#00b894,#019874); color:white; padding:1rem; border-radius:16px; text-align:center;">
                    <i class="fas fa-users" style="font-size:2rem;"></i>
                    <h3>Khách hàng</h3>
                    <p style="font-size:1.5rem;">${totalUsers}</p>
                </div>
                <div style="background:linear-gradient(135deg,#ff6b6b,#ee5a24); color:white; padding:1rem; border-radius:16px; text-align:center;">
                    <i class="fas fa-box" style="font-size:2rem;"></i>
                    <h3>Sản phẩm</h3>
                    <p style="font-size:1.5rem;">${totalProducts}</p>
                </div>
            </div>
            <p style="color:#666; text-align:center;">👑 Chào mừng Admin đến với hệ thống quản trị!</p>
        </div>
    `;
    
    showAdminPopup(dashboardHTML, 'Admin Dashboard');
}

function showAdminProductManager() {
    const productRows = productsData.map((product, idx) => `
        <tr style="border-bottom:1px solid #eee;">
            <td style="padding:8px;">${idx+1}</td>
            <td style="padding:8px;"><img src="${product.imgIcon}" style="width:40px;height:40px;object-fit:cover;border-radius:8px;" onerror="this.src='https://via.placeholder.com/40'"></td>
            <td style="padding:8px;">${product.name}</td>
            <td style="padding:8px;">${CartManager.formatPrice(product.price)}</td>
            <td style="padding:8px;">${product.category}</td>
            <td style="padding:8px;">
                <span style="color:${product.inStock ? 'green' : 'red'}">${product.inStock ? 'Còn hàng' : 'Hết hàng'}</span>
            </td>
        </tr>
    `).join('');
    
    const html = `
        <div style="padding:1rem;">
            <h2><i class="fas fa-boxes"></i> Quản lý sản phẩm</h2>
            <div style="overflow-x:auto;">
                <table style="width:100%; border-collapse:collapse;">
                    <thead style="background:#0b2b26; color:white;">
                        <tr><th style="padding:12px;">#</th><th>Ảnh</th><th>Tên</th><th>Giá</th><th>DM</th><th>Trạng thái</th></tr>
                    </thead>
                    <tbody>${productRows}</tbody>
                </table>
            </div>
            <p style="margin-top:1rem; color:#666;">📌 Admin có thể thêm/sửa/xóa sản phẩm trong phần mở rộng sau</p>
        </div>
    `;
    
    showAdminPopup(html, 'Quản lý sản phẩm');
}

function showAdminAllOrders() {
    const allOrders = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    const orderItems = allOrders.sort((a,b) => b.id - a.id).map(order => `
        <div class="history-item" style="margin-bottom:1rem;">
            <div class="history-header">
                <span class="history-order-id">#${order.id}</span>
                <span class="history-date">${order.date}</span>
                <span class="history-total">${CartManager.formatPrice(order.total)}</span>
                <span class="history-status">${order.status}</span>
            </div>
            <div><strong>👤 Khách hàng:</strong> ${order.fullname} (${order.username})</div>
            <div><strong>📞 SĐT:</strong> ${order.phone}</div>
            <div><strong>📍 Địa chỉ:</strong> ${order.address}, ${order.city}</div>
            <div class="history-products" style="margin-top:8px;">
                <strong>Sản phẩm:</strong>
                ${order.products.map(item => `<div>• ${item.name} x ${item.quantity} = ${CartManager.formatPrice(item.price * item.quantity)}</div>`).join('')}
            </div>
        </div>
    `).join('');
    
    showAdminPopup(`<div style="padding:1rem;"><h2>📦 Tất cả đơn hàng (${allOrders.length})</h2>${orderItems || '<p>Chưa có đơn hàng nào</p>'}</div>`, 'Quản lý đơn hàng');
}

function showAdminUsers() {
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const userRows = users.map(user => `
        <tr style="border-bottom:1px solid #eee;">
            <td style="padding:8px;">${user.id}</td>
            <td style="padding:8px;">${user.fullname || ''}</td>
            <td style="padding:8px;">${user.username}</td>
            <td style="padding:8px;">
                <span style="background:${user.role === 'admin' ? '#ff6b6b' : '#00b894'}; color:white; padding:2px 8px; border-radius:20px;">
                    ${user.role === 'admin' ? 'Admin' : 'User'}
                </span>
            </td>
        </tr>
    `).join('');
    
    showAdminPopup(`<div style="padding:1rem;"><h2>👥 Danh sách người dùng</h2><div style="overflow-x:auto;"><table style="width:100%; border-collapse:collapse;"><thead style="background:#0b2b26; color:white;"><tr><th style="padding:12px;">ID</th><th>Họ tên</th><th>Username</th><th>Vai trò</th></tr></thead><tbody>${userRows}</tbody></table></div></div>`, 'Quản lý người dùng');
}

// Cập nhật hàm updateLoginUI để thêm toggle admin menu
const originalUpdateLoginUI = updateLoginUI;
updateLoginUI = function() {
    originalUpdateLoginUI();
    toggleAdminMenu();
};

// Cập nhật phần đăng ký để thêm role 'user'
// Giữ nguyên code cũ, chỉ sửa dòng users.push
// ========== KẾT THÚC PHÂN QUYỀN ADMIN ==========

function updateLoginUI() {
    if (currentUser) {
        userNameDisplay.textContent = currentUser.fullname || currentUser.username;
        userIcon.style.display = 'flex';
        logoutBtn.style.display = 'flex';
        if (historyBtn) historyBtn.style.display = 'flex';  
    } else {
        userNameDisplay.textContent = 'Tài khoản';
        userIcon.style.display = 'flex';
        logoutBtn.style.display = 'none';
        if (historyBtn) historyBtn.style.display = 'none';  
    }
    toggleAdminMenu(); // THÊM DÒNG NÀY
}

function openLoginPopup() {
    if (loginPopup) loginPopup.classList.add('show');
}

function closeLoginPopup() {
    if (loginPopup) loginPopup.classList.remove('show');
}

// Tab đăng nhập/đăng ký
document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        document.querySelectorAll('.login-form').forEach(form => form.classList.remove('active'));
        document.getElementById(btn.dataset.tab === 'login' ? 'loginForm' : 'registerForm').classList.add('active');
    });
});

// Đăng nhập
document.getElementById('doLoginBtn')?.addEventListener('click', () => {
    const username = document.getElementById('loginUsername').value;
    const password = document.getElementById('loginPassword').value;
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    const user = users.find(u => u.username === username && u.password === password);
    
    if (user) {
        currentUser = user;
        localStorage.setItem('currentUser', JSON.stringify(currentUser));
        updateLoginUI();
        closeLoginPopup();
        CartManager.showToast(`👋 Chào mừng ${user.fullname || user.username}!`);
        document.getElementById('loginUsername').value = '';
        document.getElementById('loginPassword').value = '';
    } else {
        CartManager.showToast('❌ Sai tên đăng nhập hoặc mật khẩu!');
    }
});

// Đăng ký (đã sửa thêm role 'user')
document.getElementById('doRegisterBtn')?.addEventListener('click', () => {
    const fullname = document.getElementById('regFullname').value;
    const username = document.getElementById('regUsername').value;
    const password = document.getElementById('regPassword').value;
    const confirm = document.getElementById('regConfirmPassword').value;
    
    if (!fullname || !username || !password) {
        CartManager.showToast('⚠️ Vui lòng điền đầy đủ thông tin!');
        return;
    }
    if (password !== confirm) {
        CartManager.showToast('❌ Mật khẩu xác nhận không khớp!');
        return;
    }
    
    const users = JSON.parse(localStorage.getItem('users') || '[]');
    if (users.find(u => u.username === username)) {
        CartManager.showToast('❌ Tên đăng nhập đã tồn tại!');
        return;
    }
    
    // THÊM role: 'user' vào đây
    users.push({ fullname, username, password, role: 'user' });
    localStorage.setItem('users', JSON.stringify(users));
    CartManager.showToast('✅ Đăng ký thành công! Vui lòng đăng nhập.');
    
    document.querySelector('.tab-btn[data-tab="login"]').click();
    document.getElementById('regFullname').value = '';
    document.getElementById('regUsername').value = '';
    document.getElementById('regPassword').value = '';
    document.getElementById('regConfirmPassword').value = '';
});

// Đăng xuất
logoutBtn?.addEventListener('click', () => {
    currentUser = null;
    localStorage.removeItem('currentUser');
    updateLoginUI();
    CartManager.showToast('🔓 Bạn đã đăng xuất!');
});

userIcon?.addEventListener('click', () => {
    if (!currentUser) {
        openLoginPopup();
    }
});
closeLoginBtn?.addEventListener('click', closeLoginPopup);
loginPopup?.addEventListener('click', (e) => {
    if (e.target === loginPopup) closeLoginPopup();
});

updateLoginUI();

// ========== FORM ĐỊA CHỈ GIAO HÀNG ==========
const addressPopup = document.getElementById('addressPopup');
const closeAddressBtn = document.getElementById('closeAddressBtn');

function openAddressPopup() {
    if (addressPopup) addressPopup.classList.add('show');
}

function closeAddressPopup() {
    if (addressPopup) addressPopup.classList.remove('show');
}

document.getElementById('confirmAddressBtn')?.addEventListener('click', () => {
    const fullName = document.getElementById('fullName').value;
    const phone = document.getElementById('phoneNumber').value;
    const address = document.getElementById('address').value;
    const city = document.getElementById('city').value;
    const note = document.getElementById('note').value;
    
    if (!fullName || !phone || !address || !city) {
        CartManager.showToast('⚠️ Vui lòng điền đầy đủ thông tin giao hàng!');
        return;
    }
    
    const cart = CartManager.getCart();
    const total = CartManager.getTotal();
    
    // Lưu đơn hàng vào lịch sử
    const orderData = {
        fullname: fullName,
        phone: phone,
        address: address,
        city: city,
        note: note,
        products: cart.map(item => ({
            name: item.name,
            quantity: item.quantity,
            price: item.price
        })),
        total: total
    };
    
    saveOrder(orderData);
    
    let orderMsg = '📦 THÔNG TIN ĐƠN HÀNG\n━━━━━━━━━━━━━━━━━━━━\n';
    orderMsg += `👤 Người nhận: ${fullName}\n`;
    orderMsg += `📞 SĐT: ${phone}\n`;
    orderMsg += `📍 Địa chỉ: ${address}, ${city}\n`;
    orderMsg += `📝 Ghi chú: ${note || 'Không có'}\n\n`;
    orderMsg += `🛒 Sản phẩm:\n`;
    cart.forEach(item => {
        orderMsg += `  • ${item.name} x ${item.quantity} = ${CartManager.formatPrice(item.price * item.quantity)}\n`;
    });
    orderMsg += `━━━━━━━━━━━━━━━━━━━━\n`;
    orderMsg += `💰 Tổng tiền: ${CartManager.formatPrice(total)}\n\n`;
    orderMsg += `✅ Đơn hàng đã được ghi nhận!\nChúng tôi sẽ liên hệ xác nhận trong ít phút.`;
    
    alert(orderMsg);
    
    CartManager.clearCart();
    closeAddressPopup();
    closeCartSidebar();
    
    // Reset form
    document.getElementById('fullName').value = '';
    document.getElementById('phoneNumber').value = '';
    document.getElementById('address').value = '';
    document.getElementById('city').value = '';
    document.getElementById('note').value = '';
    
    // Cập nhật lại lịch sử nếu popup đang mở
    if (historyPopup && historyPopup.classList.contains('show')) {
        displayOrderHistory();
    }
});

document.getElementById('cancelAddressBtn')?.addEventListener('click', closeAddressPopup);
closeAddressBtn?.addEventListener('click', closeAddressPopup);
addressPopup?.addEventListener('click', (e) => {
    if (e.target === addressPopup) closeAddressPopup();
});

// ========== LỊCH SỬ MUA HÀNG ==========
const historyPopup = document.getElementById('historyPopup');
const closeHistoryBtn = document.getElementById('closeHistoryBtn');
const historyList = document.getElementById('historyList');

// Lấy danh sách đơn hàng của user hiện tại
function getUserOrders() {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) return [];
    
    const user = JSON.parse(currentUser);
    const allOrders = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    return allOrders.filter(order => order.username === user.username);
}

// Lưu đơn hàng mới
function saveOrder(orderData) {
    const currentUser = localStorage.getItem('currentUser');
    if (!currentUser) return false;
    
    const user = JSON.parse(currentUser);
    const allOrders = JSON.parse(localStorage.getItem('orderHistory') || '[]');
    
    const newOrder = {
        id: Date.now(),
        username: user.username,
        fullname: orderData.fullname,
        phone: orderData.phone,
        address: orderData.address,
        city: orderData.city,
        note: orderData.note || '',
        products: orderData.products,
        total: orderData.total,
        date: new Date().toLocaleString('vi-VN'),
        status: 'Đã xác nhận'
    };
    
    allOrders.push(newOrder);
    localStorage.setItem('orderHistory', JSON.stringify(allOrders));
    return true;
}

// Hiển thị lịch sử mua hàng
function displayOrderHistory() {
    const orders = getUserOrders();
    
    if (!historyList) return;
    
    if (orders.length === 0) {
        historyList.innerHTML = '<p class="empty-history">📭 Chưa có đơn hàng nào. Hãy mua sắm ngay!</p>';
        return;
    }
    
    historyList.innerHTML = orders.map(order => `
        <div class="history-item">
            <div class="history-header">
                <span class="history-order-id">#${order.id}</span>
                <span class="history-date">📅 ${order.date}</span>
                <span class="history-total">💰 ${CartManager.formatPrice(order.total)}</span>
            </div>
            <div class="history-products">
                ${order.products.map(item => `
                    <div class="history-product-item">
                        <span class="history-product-name">${item.name}</span>
                        <span class="history-product-quantity">x ${item.quantity}</span>
                        <span class="history-product-price">${CartManager.formatPrice(item.price * item.quantity)}</span>
                    </div>
                `).join('')}
            </div>
            <div class="history-address">
                📍 <strong>Giao đến:</strong> ${order.fullname} - ${order.phone}<br>
                🏠 ${order.address}, ${order.city}
                ${order.note ? `<br>📝 <strong>Ghi chú:</strong> ${order.note}` : ''}
            </div>
            <div class="history-status">
                ✅ <strong>Trạng thái:</strong> ${order.status}
            </div>
        </div>
    `).join('');
}

function openHistoryPopup() {
    displayOrderHistory();
    if (historyPopup) historyPopup.classList.add('show');
}

function closeHistoryPopup() {
    if (historyPopup) historyPopup.classList.remove('show');
}

if (historyBtn) {
    historyBtn.addEventListener('click', openHistoryPopup);
}
if (closeHistoryBtn) {
    closeHistoryBtn.addEventListener('click', closeHistoryPopup);
}
if (historyPopup) {
    historyPopup.addEventListener('click', (e) => {
        if (e.target === historyPopup) closeHistoryPopup();
    });
}

// ========== KHỞI TẠO ADMIN KHI LOAD TRANG ==========

const originalDOMLoaded = document.addEventListener('DOMContentLoaded', () => {});
// Chèn thêm vào cuối file
setTimeout(() => {
    initDefaultAdmin();
    addAdminMenu();
}, 100);