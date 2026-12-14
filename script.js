// ==========================================
const QR_IMAGE_URL = "assets/QR/1794873126096_2292810780861006520_3603335808330399592_a1be3c5a9c944718dac48f9c8d4d3219.jpg";

// ==========================================
// 1. DỮ LIỆU SẢN PHẨM
// ==========================================
const products = [
    // Bàn phím
    { id: 1, name: "Bàn phím cơ AKKO 3087", price: 950000, category: "BanPhim", image: "assets/Bàn Phím/Bàn phím giả cơ.webp", description: "Bàn phím cơ chính hãng Akko, switch Akko V3, layout 87 phím." },
    { id: 2, name: "Bàn phím cơ Custom Hồng", price: 1500000, category: "BanPhim", image: "assets/Bàn Phím/Bàn phím Keycap.jpg", description: "Bàn phím cơ custom, keycap hồng pastel, switch êm ái." },
    { id: 3, name: "Bàn phím cơ Retro", price: 1800000, category: "BanPhim", image: "assets/Bàn Phím/Bàn phím không dây.webp", description: "Thiết kế cổ điển, núm xoay âm lượng, layout 75%." },
    { id: 4, name: "Bàn phím cơ Switch Test", price: 200000, category: "BanPhim", image: "assets/Bàn Phím/Bàn phím switch.jpg", description: "Bảng thử nghiệm các loại switch cơ khác nhau." },
    { id: 5, name: "Bàn phím cơ Face RGB", price: 2500000, category: "BanPhim", image: "assets/Bàn Phím/Ban-phim-GravaStar-Mercury-V75-Pro-Special-Edition-–-Neon-Graffiti-600x600.jpg", description: "Thiết kế mặt trên độc đáo, full LED RGB." },
    { id: 6, name: "Bàn phím Logitech K380", price: 650000, category: "BanPhim", image: "assets/Bàn Phím/images.jpg", description: "Bàn phím Bluetooth đa thiết bị, thiết kế mỏng nhẹ." },
    { id: 7, name: "Bàn phím cơ không dây", price: 800000, category: "BanPhim", image: "assets/Bàn Phím/Keyboard-trend.jpg", description: "Thiết kế nhỏ gọn, kết nối không dây tiện lợi." },
    { id: 8, name: "Bàn phím JBLUE K2", price: 550000, category: "BanPhim", image: "assets/Bàn Phím/vn-11134207-7ras8-m3g7eobfrfss3f.jpg", description: "Bàn phím cơ giá rẻ, LED RGB rực rỡ." },

    // Nguồn
    { id: 9, name: "Nguồn MSI MAG 650W", price: 1500000, category: "BoNguon", image: "assets/Bộ Nguồn/Bộ nguồn máy tính Nguồn 450W.webp", description: "Nguồn 650W chuẩn 80 Plus Bronze, quạt êm." },
    { id: 10, name: "Nguồn Corsair CV550", price: 1200000, category: "BoNguon", image: "assets/Bộ Nguồn/Bộ nguồn máy tính Nguồn 550W.webp", description: "Nguồn 550W chuẩn 80 Plus Bronze." },
    { id: 11, name: "Nguồn RGB 750W", price: 2200000, category: "BoNguon", image: "assets/Bộ Nguồn/Bộ nguồn máy tính Nguồn 650W.webp", description: "Nguồn 750W có đèn LED RGB, dây bọc dù." },
    { id: 12, name: "Nguồn Xigmatek 750W", price: 1800000, category: "BoNguon", image: "assets/Bộ Nguồn/Bộ nguồn máy tính Nguồn 750W.webp", description: "Nguồn 750W chuẩn 80 Plus Gold, quạt 120mm." },
    { id: 13, name: "Nguồn ASUS ROG Strix 850W", price: 3800000, category: "BoNguon", image: "assets/Bộ Nguồn/Bộ nguồn máy tính Nguồn 850W.webp", description: "Nguồn 850W chuẩn 80 Plus Gold, Full Modular." },
    { id: 14, name: "Nguồn 850W Full Modular", price: 3200000, category: "BoNguon", image: "assets/Bộ Nguồn/Bộ nguồn máy tính Nguồn 1000W trở lên.webp", description: "Nguồn 850W, dây rời hoàn toàn." },

    // Cáp & Phụ Kiện
    { id: 15, name: "Cáp SATA 3.0", price: 50000, category: "CapPhuKien", image: "assets/Cáp vs Phụ Kiện/Cáp và phụ kiện lắp ráp Cáp SATA.jpg", description: "Cáp nối ổ cứng SATA, bọc dù siêu bền." },
    { id: 16, name: "Dây nguồn mở rộng (Trắng)", price: 450000, category: "CapPhuKien", image: "assets/Cáp vs Phụ Kiện/Cáp và phụ kiện lắp ráp Dây nối dài nguồn.jpg", description: "Dây nguồn mở rộng màu trắng, tăng thẩm mỹ." },
    { id: 17, name: "Giá đỡ VGA chống cong", price: 150000, category: "CapPhuKien", image: "assets/Cáp vs Phụ Kiện/Cáp và phụ kiện lắp ráp Giá đỡ card màn hình.jpg", description: "Giá đỡ card đồ họa, chống cong vênh." },

    // Card
    { id: 18, name: "Card Capture 4K", price: 1200000, category: "Card", image: "assets/CARD/Card mở rộng Card âm thanh.webp", description: "Card thu âm/ghi hình HDMI, hỗ trợ stream game." },
    { id: 19, name: "Card PCIe USB 3.0", price: 350000, category: "Card", image: "assets/CARD/Card mở rộng Card mở rộng USB.webp", description: "Card mở rộng cổng USB 3.0 ra sau máy tính." },
    { id: 20, name: "Card Wifi PCIe", price: 450000, category: "Card", image: "assets/CARD/Card mở rộng Card Wi-Fi.webp", description: "Card Wifi gắn trong, có 2 ăng ten." },

    // Chuột
    { id: 21, name: "Chuột UGREEN Bluetooth", price: 350000, category: "Chuot", image: "assets/Chuột/Chuột gaming không dây.webp", description: "Chuột không dây 2 chế độ, thiết kế công thái học." },
    { id: 22, name: "Chuột Logitech G502 Hero", price: 1200000, category: "Chuot", image: "assets/Chuột/Chuột Gaming.webp", description: "Chuột gaming huyền thoại, cảm biến HERO 25K." },

    // CPU
    { id: 23, name: "CPU AMD Ryzen 9", price: 3000000, category: "CPU", image: "assets/CPU/CPUAMD.webp", description: "CPU AMD cao cấp, 16 nhân 32 luồng." },
    { id: 24, name: "CPU Intel Core i3 12100F", price: 2000000, category: "CPU", image: "assets/CPU/CPUi3.webp", description: "CPU Intel thế hệ 12, 4 nhân 8 luồng." },
    { id: 25, name: "CPU Intel Core i5 14400F", price: 4500000, category: "CPU", image: "assets/CPU/CPUi5.webp", description: "CPU Intel thế hệ 14, 10 nhân 16 luồng." },
    { id: 26, name: "CPU Intel Core i7 13700K", price: 8500000, category: "CPU", image: "assets/CPU/cpui7.webp", description: "CPU Intel 16 nhân 24 luồng, ép xung mạnh." },
    { id: 27, name: "CPU Intel Core i9 14900KF", price: 14000000, category: "CPU", image: "assets/CPU/CPUi9.webp", description: "CPU Intel 24 nhân 32 luồng." },

    // Mainboard
    { id: 28, name: "Mainboard MSI B760M", price: 3200000, category: "Mainboard", image: "assets/MainBoard/B760.webp", description: "Mainboard MSI, hỗ trợ chip Intel, có Wifi, DDR5." },
    { id: 29, name: "Mainboard Gigabyte H610M", price: 1800000, category: "Mainboard", image: "assets/MainBoard/B860.webp", description: "Mainboard Gigabyte giá rẻ, hỗ trợ chip Intel 12/13." },
    { id: 30, name: "Mainboard ASUS Prime X670", price: 7500000, category: "Mainboard", image: "assets/MainBoard/H610.webp", description: "Mainboard ASUS cao cấp, hỗ trợ chip AMD, DDR5." },
    { id: 31, name: "Mainboard MSI B550M", price: 2500000, category: "Mainboard", image: "assets/MainBoard/MainBoard AMD A520.webp", description: "Mainboard MSI, hỗ trợ chip AMD Ryzen." },

    // Màn hình
    { id: 32, name: "Màn hình ViewSonic 27\" 4K", price: 6500000, category: "ManHinh", image: "assets/Màn Hình/Màn hình 4K.webp", description: "Màn hình 27 inch, 4K, tấm nền IPS." },
    { id: 33, name: "Màn hình Cong 34\"", price: 8500000, category: "ManHinh", image: "assets/Màn Hình/Màn hình cong.webp", description: "Màn hình cong 34 inch, tỉ lệ 21:9." },
    { id: 34, name: "Màn hình ASUS OLED", price: 15000000, category: "ManHinh", image: "assets/Màn Hình/Màn hình OLED.webp", description: "Màn hình ASUS tấm nền OLED." },
    { id: 35, name: "Màn hình ASUS 24\" 144Hz", price: 3200000, category: "ManHinh", image: "assets/Màn Hình/màn hình ultrawide.jpg", description: "Màn hình gaming 24 inch, 144Hz." },

    // Ổ cứng
    { id: 36, name: "Ổ cứng HDD Seagate 8TB", price: 4500000, category: "OCung", image: "assets/Ổ Cứng/Ổ cứng và thiết bị lưu trữ HDD 3.5 inch.webp", description: "Ổ cứng cơ lưu trữ dung lượng lớn." },
    { id: 37, name: "SSD Indilinx M.2 1TB", price: 1600000, category: "OCung", image: "assets/Ổ Cứng/Ổ cứng và thiết bị lưu trữ SSD M.2 NVMe PCIe.webp", description: "SSD NVMe PCIe Gen4, tốc độ 7200MB/s." },
    { id: 38, name: "Box SSD UGREEN", price: 350000, category: "OCung", image: "assets/Ổ Cứng/Ổ cứng và thiết bị lưu trữ SSD M.2 SATA.jpg", description: "Box đựng SSD M.2 NVME, USB 3.2." },
    { id: 39, name: "Box HDD", price: 150000, category: "OCung", image: "assets/Ổ Cứng/Ổ cứng và thiết bị lưu trữ SSD SATA 2.5 inch.webp", description: "Box đựng ổ cứng HDD 2.5 inch." },

    // RAM
    { id: 40, name: "RAM Desktop DDR3", price: 400000, category: "RAM", image: "assets/Ram/RAM DDR3.jpg", description: "RAM DDR3 4GB/8GB, dành cho máy tính cũ." },
    { id: 41, name: "RAM VSP DDR4 8GB", price: 550000, category: "RAM", image: "assets/Ram/RAM DDR4.png", description: "RAM VSP 8GB DDR4 bus 3200MHz." },
    { id: 42, name: "RAM T-Force Delta RGB", price: 1800000, category: "RAM", image: "assets/Ram/RAM DDR5.webp", description: "Kit 2 thanh RAM 16GB DDR5, LED RGB." },

    // Tai nghe
    { id: 43, name: "Tai nghe Gaming Đen", price: 850000, category: "TaiNghe", image: "assets/Tai Nghe/shopping (1).webp", description: "Tai nghe gaming, mic khử ồn, âm thanh vòm 7.1." },
    { id: 44, name: "Tai nghe Sony Trắng", price: 1200000, category: "TaiNghe", image: "assets/Tai Nghe/shopping (2).webp", description: "Tai nghe Sony thiết kế trắng sang trọng." },
    { id: 45, name: "Tai nghe ASUS ROG", price: 2200000, category: "TaiNghe", image: "assets/Tai Nghe/shopping (3).webp", description: "Tai nghe ROG, đệm tai da, LED đỏ." },

    // Tản nhiệt
    { id: 46, name: "Tản nhiệt khí Deepcool", price: 450000, category: "TanNhiet", image: "assets/Tản Nhiệt/Tản nhiệt khí (Air Cooler).webp", description: "Tản nhiệt khí 4 ống đồng, có LED RGB." },
    { id: 47, name: "Tản nhiệt nước AIO 360mm", price: 3200000, category: "TanNhiet", image: "assets/Tản Nhiệt/Tản nhiệt nước AIO 120mm,.webp", description: "Tản nhiệt nước 3 quạt, làm mát cực tốt." },
    { id: 48, name: "Tản nhiệt nước AIO 120mm", price: 1500000, category: "TanNhiet", image: "assets/Tản Nhiệt/Tản nhiệt nước custom.jpg", description: "Tản nhiệt nước 1 quạt, có màn hình nhiệt độ." },

    // Vỏ máy tính
    { id: 49, name: "Vỏ Case Custom Nước", price: 8500000, category: "VoMayTinh", image: "assets/Vỏ máy tính/Vỏ máy tính Case gaming.webp", description: "Vỏ case custom tản nhiệt nước." },
    { id: 50, name: "Vỏ Case Kính Đen", price: 1900000, category: "VoMayTinh", image: "assets/Vỏ máy tính/Vỏ máy tính Case kính cường lực.webp", description: "Vỏ case kính cường lực 2 mặt, 6 quạt LED." },
    { id: 51, name: "Vỏ Case Lưới Đen", price: 1500000, category: "VoMayTinh", image: "assets/Vỏ máy tính/Vỏ máy tính Case Mini-ITX.webp", description: "Vỏ case mặt lưới, tản nhiệt tốt." },
    { id: 52, name: "Vỏ Case Trắng Nhỏ", price: 2200000, category: "VoMayTinh", image: "assets/Vỏ máy tính/Vỏ máy tính full tower.webp", description: "Vỏ case Mini-ITX màu trắng, nhỏ gọn." },

    // Card đồ họa
    { id: 53, name: "Card GIGABYTE RTX 5060", price: 8500000, category: "Card", image: "assets/CARD/RTX 5060.webp", description: "Card đồ họa RTX 5060, hiệu năng cực mạnh." },
    { id: 54, name: "Card GIGABYTE RTX 5080", price: 28500000, category: "Card", image: "assets/CARD/RTX 5080.webp", description: "Card đồ họa RTX 5080, chiến game AAA 4K." },
    { id: 55, name: "Card ASUS ROG Astral RTX 5090", price: 55000000, category: "Card", image: "assets/CARD/RTX 5090.jpg", description: "Siêu phẩm RTX 5090, VRAM khủng." }
];

// ==========================================
// 2. DỮ LIỆU ĐỊA CHỈ (Tỉnh/Quận/Phường)
// ==========================================
const addressData = {
    "Hà Nội": {
        "Quận Ba Đình": ["Phường Phúc Xá", "Phường Trúc Bạch", "Phường Cửa Nam"],
        "Quận Hoàn Kiếm": ["Phường Hàng Bạc", "Phường Hàng Đào", "Phường Đồng Xuân"],
        "Quận Cầu Giấy": ["Phường Dịch Vọng", "Phường Nghĩa Tân", "Phường Trung Hòa"]
    },
    "TP. Hồ Chí Minh": {
        "Quận 1": ["Phường Bến Nghé", "Phường Bến Thành", "Phường Tân Định"],
        "Quận 3": ["Phường Võ Thị Sáu", "Phường 1", "Phường 2"],
        "Quận Thủ Đức": ["Phường Linh Chiểu", "Phường Linh Trung", "Phường Hiệp Bình Chánh"]
    },
    "Đà Nẵng": {
        "Quận Hải Châu": ["Phường Hải Châu 1", "Phường Hải Châu 2", "Phường Thạch Thang"],
        "Quận Thanh Khê": ["Phường Tam Thuận", "Phường Tân Chính", "Phường Vĩnh Trung"]
    },
    "Cần Thơ": {
        "Quận Ninh Kiều": ["Phường An Cư", "Phường An Nghiệp", "Phường Cái Khế"],
        "Quận Bình Thủy": ["Phường Bùi Hữu Nghĩa", "Phường Bình Thủy"]
    }
};

// ==========================================
// 3. BIẾN TOÀN CỤC + LOCALSTORAGE
// ==========================================
let users = JSON.parse(localStorage.getItem('users')) || [
    { username: 'admin', password: '123', role: 'admin', fullname: 'Quản Trị Viên', phone: '', email: '' }
];
let currentUser = JSON.parse(localStorage.getItem('currentUser')) || null;
let cart = JSON.parse(localStorage.getItem('cart')) || [];
let orders = JSON.parse(localStorage.getItem('orders')) || [];
let orderIdCounter = parseInt(localStorage.getItem('orderIdCounter')) || 1001;
let customProducts = JSON.parse(localStorage.getItem('customProducts')) || [];
let editedProducts = JSON.parse(localStorage.getItem('editedProducts')) || {};
let deletedProductIds = JSON.parse(localStorage.getItem('deletedProductIds')) || [];
let isDemoTransferSuccess = false;
let editingProductId = null;
let uploadedProductImageDataUrl = "";

function getAllProducts() {
    const base = products
        .filter(p => !deletedProductIds.includes(p.id))
        .map(p => editedProducts[p.id] ? { ...p, ...editedProducts[p.id] } : p);
    return [...base, ...customProducts];
}

function saveAll() {
    localStorage.setItem('users', JSON.stringify(users));
    localStorage.setItem('currentUser', JSON.stringify(currentUser));
    localStorage.setItem('cart', JSON.stringify(cart));
    localStorage.setItem('orders', JSON.stringify(orders));
    localStorage.setItem('orderIdCounter', orderIdCounter.toString());
    localStorage.setItem('customProducts', JSON.stringify(customProducts));
    localStorage.setItem('editedProducts', JSON.stringify(editedProducts));
    localStorage.setItem('deletedProductIds', JSON.stringify(deletedProductIds));
}

// ==========================================
// 4. TIỆN ÍCH
// ==========================================
function showToast(message, isError = false) {
    const toast = document.getElementById('toast');
    toast.innerHTML = isError ? '⚠️ ' + message : '✅ ' + message;
    toast.className = isError ? 'toast show error' : 'toast show';
    setTimeout(() => { toast.className = 'toast'; }, 3000);
}

window.onload = function() {
    renderProducts(getAllProducts());
    updateCartUI();
    updateUserUI();
    loadProvinces();
};

function scrollToProducts() {
    document.querySelector('.section-header').scrollIntoView({ behavior: 'smooth' });
}

// ==========================================
// 5. ĐIỀU HƯỚNG
// ==========================================
function showPage(pageName) {
    document.querySelectorAll('.page-section').forEach(page => page.style.display = 'none');
    document.getElementById('banner-section').style.display = (pageName === 'home') ? 'flex' : 'none';

    const map = {
        home: 'page-home',
        login: 'page-login',
        register: 'page-register',
        checkout: 'page-checkout',
        history: 'page-history',
        admin: 'page-admin'
    };
    const el = document.getElementById(map[pageName]);
    if (el) el.style.display = (pageName === 'login' || pageName === 'register') ? 'flex' : 'block';

    if (pageName === 'history') renderHistory();
    if (pageName === 'admin') {
        renderAdminOrders();
        renderAdminCustomers();
        renderAdminHistoryLog();
    }
    if (pageName === 'checkout') renderCheckout();

    window.scrollTo(0, 0);
}

function handleUserClick() {
    if (!currentUser) return;
    if (currentUser.role === 'admin') showPage('admin');
    else showPage('history');
}

// ==========================================
// 6. SẢN PHẨM
// ==========================================
function filterProducts(category, btnElement) {
    document.querySelectorAll('.cat-btn').forEach(btn => btn.classList.remove('active'));
    btnElement.classList.add('active');
    document.getElementById('page-title').innerText = btnElement.innerText === 'Tất cả' ? 'Sản phẩm nổi bật' : btnElement.innerText;
    const all = getAllProducts();
    renderProducts(category === 'all' ? all : all.filter(p => p.category === category));
    showPage('home');
    scrollToProducts();
}

function searchProduct() {
    const keyword = document.getElementById('searchInput').value.trim().toLowerCase();
    document.getElementById('page-title').innerText = `Tìm kiếm: "${keyword}"`;
    const all = getAllProducts();
    renderProducts(all.filter(p =>
        p.name.toLowerCase().includes(keyword) ||
        (p.description && p.description.toLowerCase().includes(keyword))
    ));
    showPage('home');
}

function renderProducts(list) {
    const grid = document.getElementById('product-list');
    grid.innerHTML = '';
    if (list.length === 0) {
        grid.innerHTML = '<p style="grid-column: 1/-1; text-align:center; padding: 40px; color: #94a3b8;">Không tìm thấy sản phẩm nào.</p>';
        return;
    }
    list.forEach(p => {
        grid.innerHTML += `
            <div class="product-card">
                <img src="${p.image}" alt="${p.name}" onerror="this.src='https://via.placeholder.com/300x200?text=No+Image'">
                <h3>${p.name}</h3>
                <p class="price">${p.price.toLocaleString('vi-VN')} VND</p>
                <p class="desc">${p.description}</p>
                <button class="add-to-cart-btn" onclick="addToCart(${p.id})">Thêm vào giỏ</button>
            </div>
        `;
    });
}

// ==========================================
// 7. ĐĂNG NHẬP / ĐĂNG KÝ / ĐĂNG XUẤT
// ==========================================
function login() {
    const user = document.getElementById('username').value.trim();
    const pass = document.getElementById('password').value;
    const found = users.find(u => u.username === user && u.password === pass);

    if (found) {
        currentUser = { username: found.username, role: found.role, fullname: found.fullname };
        saveAll();
        showToast("Đăng nhập thành công!");
        updateUserUI();
        showPage(found.role === 'admin' ? 'admin' : 'home');
    } else {
        showToast("Sai tài khoản hoặc mật khẩu!", true);
    }
    document.getElementById('username').value = '';
    document.getElementById('password').value = '';
}

function register() {
    const username = document.getElementById('reg-username').value.trim();
    const password = document.getElementById('reg-password').value;
    const fullname = document.getElementById('reg-fullname').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const email = document.getElementById('reg-email').value.trim();

    if (!username || !password || !fullname || !phone) {
        return showToast("Vui lòng nhập đầy đủ thông tin bắt buộc!", true);
    }
    if (users.find(u => u.username === username)) {
        return showToast("Tên đăng nhập đã tồn tại!", true);
    }

    users.push({ username, password, role: 'customer', fullname, phone, email });
    saveAll();
    showToast("Đăng ký thành công! Vui lòng đăng nhập.");
    showPage('login');
}

function updateUserUI() {
    const loginBtn = document.getElementById('login-btn');
    const userLoggedIn = document.getElementById('user-logged-in');
    const userName = document.getElementById('user-name');
    const userIcon = document.getElementById('user-icon');

    if (currentUser) {
        loginBtn.style.display = 'none';
        userLoggedIn.style.display = 'flex';
        if (currentUser.role === 'admin') {
            userName.innerText = "Quản trị viên";
            userIcon.innerText = "👑";
        } else {
            userName.innerText = currentUser.fullname || "Khách hàng";
            userIcon.innerText = "👤";
        }
    } else {
        loginBtn.style.display = 'flex';
        userLoggedIn.style.display = 'none';
    }
}

function logout() {
    if (confirm("Bạn có chắc chắn muốn đăng xuất không?")) {
        currentUser = null;
        cart = [];
        saveAll();
        updateCartUI();
        updateUserUI();
        showToast("Đã đăng xuất tài khoản!");
        showPage('home');
    }
}

// ==========================================
// 8. GIỎ HÀNG
// ==========================================
function addToCart(productId) {
    if (!currentUser) {
        showToast("Vui lòng đăng nhập để mua hàng!", true);
        showPage('login');
        return;
    }
    const product = getAllProducts().find(p => p.id === productId);
    if (!product) return showToast("Không tìm thấy sản phẩm!", true);

    const cartItem = cart.find(item => item.id === productId);
    if (cartItem) cartItem.quantity += 1;
    else cart.push({ ...product, quantity: 1 });

    saveAll();
    showToast("Đã thêm vào giỏ hàng!");
    updateCartUI();
}

function updateQuantity(productId, change) {
    const item = cart.find(i => i.id === productId);
    if (item) {
        item.quantity += change;
        if (item.quantity <= 0) cart = cart.filter(i => i.id !== productId);
        saveAll();
        updateCartUI();
    }
}

function removeFromCart(productId) {
    cart = cart.filter(i => i.id !== productId);
    saveAll();
    updateCartUI();
    showToast("Đã xóa khỏi giỏ hàng");
}

function updateCartUI() {
    document.getElementById('cart-count').innerText = cart.reduce((sum, item) => sum + item.quantity, 0);
    const cartItemsList = document.getElementById('cart-items');
    let totalPrice = 0;
    cartItemsList.innerHTML = '';

    if (cart.length === 0) {
        cartItemsList.innerHTML = '<li style="justify-content:center; color:#94a3b8; padding: 30px 0;">Giỏ hàng đang trống</li>';
    }

    cart.forEach(item => {
        totalPrice += item.price * item.quantity;
        cartItemsList.innerHTML += `
            <li>
                <div style="display:flex; align-items:center; gap:12px;">
                    <img src="${item.image}" style="width:50px; height:50px; object-fit:contain; border-radius:8px; background:#f1f5f9;" onerror="this.src='https://via.placeholder.com/50'">
                    <div>
                        <div style="font-weight:600; font-size:14px; max-width:180px; line-height:1.3;">${item.name}</div>
                        <div style="font-size:12px; color:#64748b; margin-top:4px;">${item.price.toLocaleString('vi-VN')} đ</div>
                    </div>
                </div>
                <div style="display:flex; align-items:center; gap:8px;">
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)">-</button>
                    <span style="font-weight:600; min-width:20px; text-align:center;">${item.quantity}</span>
                    <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)">+</button>
                    <button onclick="removeFromCart(${item.id})" style="background:none; border:none; cursor:pointer; font-size:16px; margin-left:5px;">🗑️</button>
                </div>
            </li>
        `;
    });
    document.getElementById('cart-total').innerText = totalPrice.toLocaleString('vi-VN') + ' VND';
}

function toggleCart() {
    const modal = document.getElementById('cart-modal');
    modal.style.display = modal.style.display === 'block' ? 'none' : 'block';
}

window.addEventListener('click', function(e) {
    const modal = document.getElementById('cart-modal');
    if (e.target === modal) {
        modal.style.display = 'none';
    }
});

// ==========================================
// 9. ĐẶT HÀNG (CHECKOUT)
// ==========================================
function resetDemoTransferUI() {
    isDemoTransferSuccess = false;
    const btn = document.getElementById('demo-transfer-btn');
    const msg = document.getElementById('transfer-status-msg');
    if (btn) {
        btn.disabled = false;
        btn.style.opacity = '1';
        btn.innerText = '💸 Xác nhận đã chuyển khoản (Demo)';
    }
    if (msg) {
        msg.style.display = 'none';
    }
}

function confirmDemoTransfer() {
    isDemoTransferSuccess = true;
    const btn = document.getElementById('demo-transfer-btn');
    const msg = document.getElementById('transfer-status-msg');
    if (btn) {
        btn.disabled = true;
        btn.style.opacity = '0.75';
        btn.innerText = '✔ Đã ghi nhận chuyển khoản (Demo)';
    }
    if (msg) {
        msg.style.display = 'block';
    }
    showToast("Chuyển khoản thành công! (Giao dịch demo)");
}

function goToCheckout() {
    if (!currentUser) { showToast("Vui lòng đăng nhập!", true); showPage('login'); return; }
    if (currentUser.role === 'admin') { showToast("Admin không thể đặt hàng!", true); return; }
    if (cart.length === 0) { showToast("Giỏ hàng đang trống!", true); return; }

    toggleCart();
    const u = users.find(x => x.username === currentUser.username);
    document.getElementById('co-fullname').value = u?.fullname || '';
    document.getElementById('co-phone').value = u?.phone || '';
    document.getElementById('co-email').value = u?.email || '';
    showPage('checkout');
}

function loadProvinces() {
    const sel = document.getElementById('co-province');
    if (!sel) return;
    sel.innerHTML = '<option value="">-- Chọn Tỉnh/Thành phố --</option>';
    Object.keys(addressData).forEach(p => {
        sel.innerHTML += `<option value="${p}">${p}</option>`;
    });
}

function loadDistricts() {
    const province = document.getElementById('co-province').value;
    const districtSel = document.getElementById('co-district');
    const wardSel = document.getElementById('co-ward');
    districtSel.innerHTML = '<option value="">-- Chọn Quận/Huyện --</option>';
    wardSel.innerHTML = '<option value="">-- Chọn Phường/Xã --</option>';

    if (province && addressData[province]) {
        Object.keys(addressData[province]).forEach(d => {
            districtSel.innerHTML += `<option value="${d}">${d}</option>`;
        });
    }
}

function loadWards() {
    const province = document.getElementById('co-province').value;
    const district = document.getElementById('co-district').value;
    const wardSel = document.getElementById('co-ward');
    wardSel.innerHTML = '<option value="">-- Chọn Phường/Xã --</option>';

    if (province && district && addressData[province]?.[district]) {
        addressData[province][district].forEach(w => {
            wardSel.innerHTML += `<option value="${w}">${w}</option>`;
        });
    }
}

function renderCheckout() {
    const itemsDiv = document.getElementById('checkout-items');
    if (!itemsDiv) return;

    const codRadio = document.querySelector('input[name="payment"][value="COD"]');
    if (codRadio) codRadio.checked = true;
    const bankInfo = document.getElementById('bank-info');
    if (bankInfo) bankInfo.style.display = 'none';
    resetDemoTransferUI();

    let total = 0;
    itemsDiv.innerHTML = '';
    cart.forEach(item => {
        total += item.price * item.quantity;
        itemsDiv.innerHTML += `
            <div class="checkout-item">
                <img src="${item.image}" onerror="this.src='https://via.placeholder.com/50'">
                <div>
                    <div style="font-weight:600;">${item.name}</div>
                    <div style="font-size:13px; color:#64748b;">${item.quantity} x ${item.price.toLocaleString('vi-VN')} đ</div>
                </div>
                <div style="font-weight:700; color:#dc2626;">${(item.price * item.quantity).toLocaleString('vi-VN')} đ</div>
            </div>
        `;
    });

    const formattedTotal = total.toLocaleString('vi-VN') + ' VND';
    document.getElementById('checkout-total-price').innerText = formattedTotal;

    const qrAmount = document.getElementById('qr-amount');
    if (qrAmount) qrAmount.innerText = formattedTotal;

    const qrContent = document.getElementById('qr-content');
    if (qrContent) qrContent.innerText = `LKPC DH${orderIdCounter} ${currentUser?.username || ''}`;
}

document.addEventListener('change', function(e) {
    if (e.target.name === 'payment') {
        const bankInfo = document.getElementById('bank-info');
        if (e.target.value === 'BANK') {
            bankInfo.style.display = 'block';
            const qrImg = document.getElementById('qr-image');
            if (qrImg) qrImg.src = QR_IMAGE_URL;
        } else {
            bankInfo.style.display = 'none';
            resetDemoTransferUI();
        }
    }
});

function placeOrder() {
    const fullname = document.getElementById('co-fullname').value.trim();
    const phone = document.getElementById('co-phone').value.trim();
    const email = document.getElementById('co-email').value.trim();
    const province = document.getElementById('co-province').value;
    const district = document.getElementById('co-district').value;
    const ward = document.getElementById('co-ward').value;
    const address = document.getElementById('co-address').value.trim();
    const payment = document.querySelector('input[name="payment"]:checked').value;

    if (!fullname || !phone || !province || !district || !ward || !address) {
        return showToast("Vui lòng nhập đầy đủ thông tin giao hàng!", true);
    }

    if (payment === 'BANK' && !isDemoTransferSuccess) {
        return showToast("Vui lòng bấm 'Xác nhận đã chuyển khoản (Demo)' trước khi đặt hàng!", true);
    }

    const total = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    const newOrder = {
        id: orderIdCounter++,
        customer: currentUser.username,
        customerName: fullname,
        phone, email,
        address: `${address}, ${ward}, ${district}, ${province}`,
        payment: payment === 'COD' ? 'Tiền mặt (COD)' : 'Chuyển khoản (Đã CK - Demo)',
        date: new Date().toLocaleString('vi-VN'),
        items: [...cart],
        total,
        status: 'DAT_HANG_THANH_CONG'
    };

    orders.push(newOrder);
    cart = [];
    resetDemoTransferUI();
    saveAll();
    updateCartUI();
    showToast(`Đặt hàng thành công! Mã đơn: #${newOrder.id}`);
    showPage('history');
}

// ==========================================
// 10. LỊCH SỬ MUA HÀNG (KHÁCH)
// ==========================================
function renderHistory() {
    const historyList = document.getElementById('history-list');
    if (!currentUser) return;
    const myOrders = orders.filter(o => o.customer === currentUser.username);

    if (myOrders.length === 0) {
        historyList.innerHTML = '<div style="text-align:center; padding: 50px; background: white; border-radius: 15px; color:#94a3b8;">Bạn chưa có đơn hàng nào.</div>';
        return;
    }

    let html = '<table><thead><tr><th>Mã Đơn</th><th>Ngày Đặt</th><th>Sản Phẩm</th><th>Tổng Tiền</th><th>Thanh Toán</th><th>Trạng Thái</th></tr></thead><tbody>';
    myOrders.forEach(order => {
        html += `
            <tr>
                <td><b style="color:#166534;">#${order.id}</b></td>
                <td>${order.date}</td>
                <td>${order.items.reduce((sum, i) => sum + i.quantity, 0)} món</td>
                <td style="color:#dc2626; font-weight:700;">${order.total.toLocaleString('vi-VN')} VND</td>
                <td>${order.payment || 'COD'}</td>
                <td><span class="status-badge status-${order.status}">${statusText(order.status)}</span></td>
            </tr>
        `;
    });
    historyList.innerHTML = html + '</tbody></table>';
}

function statusText(s) {
    if (s === 'DAT_HANG_THANH_CONG') return 'Đặt hàng thành công';
    if (s === 'DA_XAC_NHAN') return 'Đã xác nhận';
    if (s === 'HOAN_THANH') return 'Hoàn thành';
    return 'Đặt hàng thành công';
}

// ==========================================
// 11. ADMIN
// ==========================================
function switchAdminTab(tab, btn) {
    document.querySelectorAll('.admin-tab').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');

    document.getElementById('admin-tab-orders').style.display = (tab === 'orders') ? 'block' : 'none';
    document.getElementById('admin-tab-add-product').style.display = (tab === 'add-product') ? 'block' : 'none';
    document.getElementById('admin-tab-customers').style.display = (tab === 'customers') ? 'block' : 'none';
    document.getElementById('admin-tab-history-log').style.display = (tab === 'history-log') ? 'block' : 'none';
    document.getElementById('admin-customer-history').style.display = 'none';

    if (tab === 'orders') renderAdminOrders();
    if (tab === 'add-product') {
        cancelEditProduct();
        renderAdminProducts();
    }
    if (tab === 'customers') renderAdminCustomers();
    if (tab === 'history-log') renderAdminHistoryLog();
}

function resetNewProductImageUI(keepPreviewSrc = "") {
    uploadedProductImageDataUrl = "";
    const fileInput = document.getElementById('new-prod-image-file');
    const previewWrap = document.getElementById('new-prod-preview-wrap');
    const previewImg = document.getElementById('new-prod-image-preview');
    if (fileInput) fileInput.value = '';

    if (keepPreviewSrc) {
        if (previewImg) previewImg.src = keepPreviewSrc;
        if (previewWrap) previewWrap.style.display = 'block';
    } else {
        if (previewWrap) previewWrap.style.display = 'none';
        if (previewImg) previewImg.src = '';
    }
}

function handleNewProductImageFile(inputElement) {
    const file = inputElement?.files?.[0];
    const currentEditProd = editingProductId !== null
        ? getAllProducts().find(p => p.id === editingProductId)
        : null;
    const fallbackPreview = currentEditProd ? currentEditProd.image : "";

    if (!file) {
        resetNewProductImageUI(fallbackPreview);
        return;
    }

    if (!file.type.startsWith('image/')) {
        resetNewProductImageUI(fallbackPreview);
        return showToast("Vui lòng chọn đúng file hình ảnh!", true);
    }

    // Giới hạn ~2MB để tránh tràn localStorage
    if (file.size > 2 * 1024 * 1024) {
        resetNewProductImageUI(fallbackPreview);
        return showToast("Ảnh quá lớn (> 2MB), vui lòng chọn ảnh nhẹ hơn!", true);
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        uploadedProductImageDataUrl = e.target.result;
        const previewWrap = document.getElementById('new-prod-preview-wrap');
        const previewImg = document.getElementById('new-prod-image-preview');
        if (previewImg) previewImg.src = uploadedProductImageDataUrl;
        if (previewWrap) previewWrap.style.display = 'block';
    };
    reader.readAsDataURL(file);
}

function startEditProduct(productId) {
    const prod = getAllProducts().find(p => p.id === productId);
    if (!prod) return showToast("Không tìm thấy sản phẩm!", true);

    editingProductId = productId;
    document.getElementById('prod-form-title').innerText = `✏️ Chỉnh Sửa Sản Phẩm #${prod.id}`;
    document.getElementById('new-prod-name').value = prod.name;
    document.getElementById('new-prod-price').value = prod.price;
    document.getElementById('new-prod-category').value = prod.category;
    document.getElementById('new-prod-desc').value = prod.description || '';
    document.getElementById('prod-img-required').innerText = "(để trống nếu giữ ảnh cũ)";
    document.getElementById('prod-submit-btn').innerText = "💾 Cập Nhật Sản Phẩm";
    document.getElementById('prod-cancel-edit-btn').style.display = 'inline-block';

    resetNewProductImageUI(prod.image);
    document.getElementById('prod-form-title').scrollIntoView({ behavior: 'smooth' });
}

function cancelEditProduct() {
    editingProductId = null;
    document.getElementById('prod-form-title').innerText = "🛠️ Thêm Sản Phẩm Mới & Nội Dung Chi Tiết";
    document.getElementById('new-prod-name').value = '';
    document.getElementById('new-prod-price').value = '';
    document.getElementById('new-prod-category').value = '';
    document.getElementById('new-prod-desc').value = '';
    document.getElementById('prod-img-required').innerText = "*";
    document.getElementById('prod-submit-btn').innerText = "➕ Lưu Sản Phẩm Mới";
    document.getElementById('prod-cancel-edit-btn').style.display = 'none';
    resetNewProductImageUI();
}

function saveProductByAdmin() {
    if (!currentUser || currentUser.role !== 'admin') {
        return showToast("Chỉ Admin mới có quyền quản lý sản phẩm!", true);
    }

    const name = document.getElementById('new-prod-name').value.trim();
    const price = parseInt(document.getElementById('new-prod-price').value, 10);
    const category = document.getElementById('new-prod-category').value;
    const description = document.getElementById('new-prod-desc').value.trim();

    if (!name || isNaN(price) || price <= 0 || !category || !description) {
        return showToast("Vui lòng nhập đầy đủ Tên, Giá hợp lệ, Danh mục và Nội dung sản phẩm!", true);
    }

    // Trường hợp SỬA sản phẩm
    if (editingProductId !== null) {
        const currentProd = getAllProducts().find(p => p.id === editingProductId);
        if (!currentProd) return showToast("Không tìm thấy sản phẩm cần sửa!", true);

        const finalImage = uploadedProductImageDataUrl || currentProd.image;
        const customIdx = customProducts.findIndex(p => p.id === editingProductId);

        const prevCustom = customIdx !== -1 ? { ...customProducts[customIdx] } : null;
        const prevEdited = editedProducts[editingProductId] ? { ...editedProducts[editingProductId] } : null;

        try {
            if (customIdx !== -1) {
                customProducts[customIdx] = {
                    ...customProducts[customIdx],
                    name,
                    price,
                    category,
                    image: finalImage,
                    description
                };
            } else {
                editedProducts[editingProductId] = {
                    name,
                    price,
                    category,
                    image: finalImage,
                    description
                };
            }
            saveAll();
        } catch (err) {
            if (customIdx !== -1 && prevCustom) customProducts[customIdx] = prevCustom;
            else if (prevEdited) editedProducts[editingProductId] = prevEdited;
            else delete editedProducts[editingProductId];
            return showToast("Bộ nhớ trình duyệt đầy, hãy dùng ảnh dung lượng nhỏ hơn!", true);
        }

        renderProducts(getAllProducts());
        renderAdminProducts();
        cancelEditProduct();
        return showToast(`Đã cập nhật sản phẩm "${name}"!`);
    }

    // Trường hợp THÊM sản phẩm mới
    if (!uploadedProductImageDataUrl) {
        return showToast("Vui lòng chọn ảnh sản phẩm từ máy!", true);
    }

    const allProds = getAllProducts();
    const maxId = allProds.reduce((max, p) => Math.max(max, p.id), 0);

    const newProduct = {
        id: maxId + 1,
        name,
        price,
        category,
        image: uploadedProductImageDataUrl,
        description
    };

    try {
        customProducts.push(newProduct);
        saveAll();
    } catch (err) {
        customProducts.pop();
        return showToast("Bộ nhớ trình duyệt đầy, hãy dùng ảnh dung lượng nhỏ hơn!", true);
    }

    renderProducts(getAllProducts());
    renderAdminProducts();
    cancelEditProduct();
    showToast(`Đã thêm sản phẩm "${name}" thành công!`);
}

function deleteProductByAdmin(productId) {
    if (!currentUser || currentUser.role !== 'admin') {
        return showToast("Chỉ Admin mới có quyền xóa sản phẩm!", true);
    }

    const prod = getAllProducts().find(p => p.id === productId);
    if (!prod) return;

    if (!confirm(`Bạn có chắc chắn muốn xóa sản phẩm "${prod.name}" không?`)) return;

    const customIdx = customProducts.findIndex(p => p.id === productId);
    if (customIdx !== -1) {
        customProducts.splice(customIdx, 1);
    } else if (!deletedProductIds.includes(productId)) {
        deletedProductIds.push(productId);
        delete editedProducts[productId];
    }

    if (editingProductId === productId) {
        cancelEditProduct();
    }

    saveAll();
    renderProducts(getAllProducts());
    renderAdminProducts();
    showToast(`Đã xóa sản phẩm "${prod.name}"!`);
}

function renderAdminProducts() {
    const tbody = document.getElementById('admin-products-body');
    if (!tbody) return;

    const keyword = (document.getElementById('admin-prod-search')?.value || '').trim().toLowerCase();
    const list = getAllProducts().filter(p =>
        p.name.toLowerCase().includes(keyword) ||
        p.category.toLowerCase().includes(keyword)
    );

    tbody.innerHTML = '';
    if (list.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 30px; color:#94a3b8;">Không có sản phẩm nào phù hợp.</td></tr>';
        return;
    }

    list.forEach(p => {
        tbody.innerHTML += `
            <tr>
                <td><b>#${p.id}</b></td>
                <td>
                    <img src="${p.image}" alt="${p.name}"
                         style="width:48px; height:48px; object-fit:contain; border-radius:8px; background:#f1f5f9;"
                         onerror="this.src='https://via.placeholder.com/48'">
                </td>
                <td><b>${p.name}</b></td>
                <td>${p.category}</td>
                <td style="color:#dc2626; font-weight:700;">${p.price.toLocaleString('vi-VN')} VND</td>
                <td>
                    <button type="button" class="action-btn" onclick="startEditProduct(${p.id})">Sửa</button>
                    <button type="button" class="action-btn" style="background:#ef4444;" onclick="deleteProductByAdmin(${p.id})">Xóa</button>
                </td>
            </tr>
        `;
    });
}

function updateOrderStatus(orderId, nextStatus) {
    const order = orders.find(o => o.id === orderId);
    if (!order) return;
    order.status = nextStatus;
    saveAll();
    renderAdminOrders();
    renderAdminHistoryLog();
    showToast(`Đã cập nhật đơn #${orderId} sang: ${statusText(nextStatus)}`);
}

function renderAdminOrders() {
    const tbody = document.getElementById('admin-orders-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding: 30px; color:#94a3b8;">Chưa có đơn hàng nào.</td></tr>';
        return;
    }
    orders.forEach(order => {
        let actionBtn = '';
        if (order.status === 'DAT_HANG_THANH_CONG' || order.status === 'CHO_XAC_NHAN') {
            actionBtn = `<button class="action-btn" style="background:#22c55e;" onclick="updateOrderStatus(${order.id}, 'DA_XAC_NHAN')">Giao hàng</button>`;
        } else if (order.status === 'DA_XAC_NHAN') {
            actionBtn = `<button class="action-btn" style="background:#22c55e;" onclick="updateOrderStatus(${order.id}, 'HOAN_THANH')">Hoàn thành</button>`;
        } else {
            actionBtn = `<span style="color:#22c55e; font-weight:700;">✔ Đã xong</span>`;
        }
        tbody.innerHTML += `
            <tr>
                <td><b style="color:#166534;">#${order.id}</b></td>
                <td>${order.customerName || order.customer}</td>
                <td>${order.phone || '-'}</td>
                <td style="color:#dc2626; font-weight:700;">${order.total.toLocaleString('vi-VN')} VND</td>
                <td>${order.payment || 'COD'}</td>
                <td><span class="status-badge status-${order.status}">${statusText(order.status)}</span></td>
                <td>${actionBtn}</td>
            </tr>
        `;
    });
}

function renderAdminCustomers() {
    const tbody = document.getElementById('admin-customers-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    const customers = users.filter(u => u.role === 'customer');
    if (customers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" style="text-align:center; padding: 30px; color:#94a3b8;">Chưa có khách hàng nào.</td></tr>';
        return;
    }
    customers.forEach(c => {
        const orderCount = orders.filter(o => o.customer === c.username).length;
        tbody.innerHTML += `
            <tr>
                <td><b>${c.username}</b></td>
                <td>${c.fullname || '-'}</td>
                <td>${c.phone || '-'}</td>
                <td>${c.email || '-'}</td>
                <td>${orderCount}</td>
                <td><button class="action-btn" onclick="viewCustomerHistory('${c.username}', '${(c.fullname || c.username).replace(/'/g, "\\'")}')">Xem lịch sử</button></td>
            </tr>
        `;
    });
}

function renderAdminHistoryLog() {
    const tbody = document.getElementById('admin-history-log-body');
    if (!tbody) return;
    tbody.innerHTML = '';

    if (orders.length === 0) {
        tbody.innerHTML = '<tr><td colspan="7" style="text-align:center; padding: 30px; color:#94a3b8;">Chưa có lịch sử giao dịch nào.</td></tr>';
        return;
    }

    [...orders].reverse().forEach(order => {
        const itemsSummary = (order.items || [])
            .map(i => `${i.name} (x${i.quantity})`)
            .join('<br>');

        tbody.innerHTML += `
            <tr>
                <td><b style="color:#166534;">#${order.id}</b></td>
                <td>${order.date || '-'}</td>
                <td>
                    <b>${order.customerName || order.customer}</b><br>
                    <span style="font-size:12px; color:#64748b;">@${order.customer} • ${order.phone || ''}</span>
                </td>
                <td style="font-size:13px; line-height:1.5;">${itemsSummary || '-'}</td>
                <td style="color:#dc2626; font-weight:700;">${order.total.toLocaleString('vi-VN')} VND</td>
                <td>${order.payment || 'COD'}</td>
                <td><span class="status-badge status-${order.status}">${statusText(order.status)}</span></td>
            </tr>
        `;
    });
}

function viewCustomerHistory(username, fullname) {
    const box = document.getElementById('admin-customer-history');
    const title = document.getElementById('customer-history-title');
    const list = document.getElementById('customer-history-list');
    const custOrders = orders.filter(o => o.customer === username);

    title.innerText = `Lịch Sử Mua Hàng - ${fullname} (${username})`;
    box.style.display = 'block';

    if (custOrders.length === 0) {
        list.innerHTML = '<div style="background:white; padding:25px; border-radius:12px; color:#94a3b8; text-align:center;">Khách hàng này chưa có đơn hàng nào.</div>';
        return;
    }

    let html = '<table><thead><tr><th>Mã Đơn</th><th>Ngày Đặt</th><th>Sản Phẩm</th><th>Địa Chỉ</th><th>Tổng Tiền</th><th>Thanh Toán</th><th>Trạng Thái</th></tr></thead><tbody>';
    custOrders.forEach(o => {
        const itemText = (o.items || []).map(i => `${i.name} (x${i.quantity})`).join(', ');
        html += `
            <tr>
                <td><b style="color:#166534;">#${o.id}</b></td>
                <td>${o.date}</td>
                <td style="font-size:13px;">${itemText}</td>
                <td>${o.address || '-'}</td>
                <td style="color:#dc2626; font-weight:700;">${o.total.toLocaleString('vi-VN')} VND</td>
                <td>${o.payment || 'COD'}</td>
                <td><span class="status-badge status-${o.status}">${statusText(o.status)}</span></td>
            </tr>
        `;
    });
    list.innerHTML = html + '</tbody></table>';
}

function closeCustomerHistory() {
    document.getElementById('admin-customer-history').style.display = 'none';
}