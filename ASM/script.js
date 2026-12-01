// ==========================================
// 1. KHO DỮ LIỆU SẢN PHẨM (MOCK DATA)
// ==========================================
const allProducts = [
    // --- ÁO THUN (5) ---
    { id: 101, name: 'Áo Thun Basic Trắng', price: 250000, image: 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', gender: 'nam', category: 'ao-thun' },
    { id: 102, name: 'Áo Thun Đen Form Rộng', price: 280000, image: 'https://images.unsplash.com/photo-1503341504253-dff4815485f1?ixlib=rb-4.0.3&auto=format&fit=crop&w=500&q=80', gender: 'nam', category: 'ao-thun' },
    { id: 103, name: 'Áo Thun Croptop', price: 190000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTA4Uyu31UOQTrkYudlYybi5rfKmeNjxk54Cj7Bc6UiLg&s', gender: 'nu', category: 'ao-thun' },
    { id: 104, name: 'Áo Thun Trơn', price: 220000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTNcQfpQhSbUBMMuKQoHPjSWLNiffUNWUrmWwI2Ms6dHCMW1s4J8EFKSf0S&s=10', gender: 'nu', category: 'ao-thun' },
    { id: 105, name: 'Áo Thun Polo Nam', price: 350000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR_6Qi3wXMRD3O-4y2pLLADKJRHSAd5edL1OdktWTlnrA&s', gender: 'nam', category: 'ao-thun' },
    { id: 104, name: 'Áo Thun Cổ V', price: 320000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSSOErDgc7Zszs_iteO-8JcwOyunW4a4uj0B-Ze0phQFA&s=10', gender: 'nu', category: 'ao-thun' },
    { id: 105, name: 'Áo Thun Henley', price: 560000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcR8yl3dNU9Caek3paGMw3Gexvi2KL0QJb_vEidNppQLBw&s=10', gender: 'nam', category: 'ao-thun' },
    { id: 104, name: 'Áo Thun Lạnh', price: 300000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSjSO6wKjTQOkpttxtpU6GLqnoi7sFgtF4DIfnFej9asg&s=10', gender: 'nu', category: 'ao-thun' },

    // --- QUẦN JEANS (4) ---
    { id: 201, name: 'Quần Jeans Ống Suông', price: 450000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQETAK1aLBQrbESBpVLfy-26CpFnxKfNWNmTIEeQ2HBPg&s=10', gender: 'nam', category: 'quan-jeans' },
    { id: 202, name: 'Quần Jeans Rách Gối', price: 520000, image: 'https://img.lazcdn.com/g/p/85a4c8be5754cf4920d8fa896ec33f7c.jpg_720x720q80.jpg', gender: 'nam', category: 'quan-jeans' },
    { id: 203, name: 'Quần Jeans Lưng Cao', price: 480000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSeFvTS6DpNTt-ASqSQoTN5VYC_l285FHtE9IGE3sM36A&s=10', gender: 'nu', category: 'quan-jeans' },
    { id: 204, name: 'Quần Jeans Ống Rộng', price: 490000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQvnVVHzFZEnLCCkDiRD0w_ZGxsBeD7Muqa8Fwn8sTCOQ&s=10', gender: 'nu', category: 'quan-jeans' },
    { id: 202, name: 'Quần Jeans Skinny Fit', price: 410000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTklJyW9O6f7fMt1uEdqEB1t6k2tSCyLx79Xyyc6LPOtg&s=10', gender: 'nam', category: 'quan-jeans' },
    { id: 203, name: 'Quần Baggy ', price: 500000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ39Z16WtGzjYRABZuJkyqrV8vXHmVD7qnn0WgG_tztcQ&s=10', gender: 'nu', category: 'quan-jeans' },
    { id: 202, name: 'Quần Âu Cropped', price: 520000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSJucuiTs-y_TXwCt9HqF2Qut8nv0BlnzyEZA6mTRbt9g&s=10', gender: 'nam', category: 'quan-jeans' },
    { id: 203, name: 'Quần Jeans Ống Cong ', price: 590000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTrt9C2L7ZtfmA6AKYoZPg_tvoizw4fF-k7R1MMN46D1g&s=10', gender: 'nu', category: 'quan-jeans' },

    // --- VÁY ĐẦM (4) ---
    { id: 301, name: 'Váy Đầm Hoa Nhí', price: 650000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQKe1pRdbBuzNRxfE6CjJgKOFpTmkl2-WslvgP7AIjJNQ&s=10', gender: 'nu', category: 'vay-dam' },
    { id: 302, name: 'Đầm Đen Dự Tiệc', price: 1200000, image: 'https://file.hstatic.net/200000503583/file/dam-den-du-tiec-cardina-31.jpg_636b81fae2284d42aab1b314f910d6e8.jpg', gender: 'nu', category: 'vay-dam' },
    { id: 303, name: 'Đầm Trắng Công Sở', price: 750000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS_VcwO5cVwIsgX5sYNyavMt4Ys2wKKWUbjjtO6VJ-3sQ&s=10', gender: 'nu', category: 'vay-dam' },
    { id: 304, name: 'Váy Body Xẻ Tà', price: 890000, image: 'https://img.alicdn.com/img/ibank/O1CN01sJARVE1c9c9QCEdo0_!!2563093558-0-cib.jpg', gender: 'nu', category: 'vay-dam' },

    // --- ÁO KHOÁC (3) ---
    { id: 401, name: 'Áo Khoác Bomber', price: 550000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcROrgjTw1V53NbHrOB1-1kvCz15YGLEcM5lbOXu-uclDA&s=10', gender: 'nu', category: 'ao-khoac' },
    { id: 402, name: 'Áo Khoác Denim', price: 680000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcS2LU8ctq3Uv9YREMYIlJQ50xHOb1jMh0WcIUq3wDLW8g&s=10', gender: 'nam', category: 'ao-khoac' },
    { id: 403, name: 'Blazer Hàn Quốc', price: 850000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTUqUanm9aHo01F0hJ4uiHiJXuE7PDQCmtZa_YMuWj45w&s=10', gender: 'nu', category: 'ao-khoac' },
    { id: 402, name: 'Áo Khoác Bomber', price: 300000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSep8rwIss1ps_svGfoF702EI4n5HdLY3NWoOFatAijHg&s=10', gender: 'nam', category: 'ao-khoac' },

    // --- PHỤ KIỆN / TÚI XÁCH (3) ---
    { id: 501, name: 'Túi Xách Da Cao Cấp', price: 800000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQfV_xp4ltBicX0Y2A5RhrWRyHFeMXQLnXTaJsx3jQ4sw&s=10', gender: 'nu', category: 'tui-xach' },
    { id: 502, name: 'Túi Đeo Chéo', price: 350000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTgCu_ZrUQ_ce4pS6K68O7z5jrAR6SYoNxDcWwKpRYXMg&s=10', gender: 'nam', category: 'tui-xach' },
    { id: 503, name: 'Túi Tote', price: 290000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSQPWX6yBrZ97D6kKiZDtCpCcyvFJvswdRzkaK3n5d6FQ&s=10', gender: 'nu', category: 'tui-xach' },
    { id: 503, name: 'Cặp Doanh Nhân', price: 2690000, image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ-eo_wfKVIBjgUFNNJgqwD3bIvhmieIP3OH8LCdquPqg&s=10', gender: 'nam', category: 'tui-xach' },
];


// ==========================================
// 2. CHỨC NĂNG TÌM KIẾM MỚI
// ==========================================
function handleSearch(event) {
    if (event.key === 'Enter') {
        searchProducts();
    }
}

function searchProducts() {
    const keyword = document.getElementById('search-input').value.trim();
    if (keyword) {
        window.location.href = `tim-kiem.html?search=${encodeURIComponent(keyword)}`;
    }
}

// ==========================================
// 3. QUẢN LÝ GIỎ HÀNG
// ==========================================
let cart = JSON.parse(localStorage.getItem('minhngxn_cart')) || [];

function updateCartIcon() {
    const totalQty = cart.reduce((sum, item) => sum + parseInt(item.qty), 0);
    document.querySelectorAll('.cart-count').forEach(el => { el.innerText = totalQty; });
}

function addToCart(id, name, price, image, qty = 1, size = null) {
    qty = parseInt(qty);
    if (isNaN(qty) || qty < 1) qty = 1;

    const cartItemId = size ? `${id}-${size}` : id.toString();
    const existingItem = cart.find(item => item.cartItemId === cartItemId);
    if (existingItem) { existingItem.qty += qty; } 
    else { cart.push({ cartItemId, id, name, price, image, qty: qty, size: size }); }
    
    localStorage.setItem('minhngxn_cart', JSON.stringify(cart));
    updateCartIcon();
    
    let msg = `Đã thêm ${qty} sản phẩm vào giỏ hàng!`;
    if(size) msg = `Đã thêm ${qty} sản phẩm (Size ${size}) vào giỏ hàng!`;
    alert(msg);
}

function addToCartFromDetail() {
    const qty = document.getElementById('qty').value;
    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = allProducts.find(p => p.id === productId);
    const activeSizeBtn = document.querySelector('.size-btn.active');
    const selectedSize = activeSizeBtn ? activeSizeBtn.innerText : 'M'; 

    if (product) { addToCart(product.id, product.name, product.price, product.image, qty, selectedSize); }
}

function renderCart() {
    const tbody = document.getElementById('cart-body');
    if (!tbody) return;
    tbody.innerHTML = '';
    let subtotal = 0;

    if (cart.length === 0) {
        tbody.innerHTML = '<tr><td colspan="5" style="text-align:center; padding: 30px;">Giỏ hàng của bạn đang trống.</td></tr>';
        const subEl = document.getElementById('cart-subtotal'); if(subEl) subEl.innerText = '0đ';
        const totEl = document.getElementById('cart-total'); if(totEl) totEl.innerText = '0đ';
        return;
    }

    cart.forEach((item, index) => {
        const itemTotal = parseInt(item.price) * parseInt(item.qty);
        subtotal += itemTotal;
        const formattedPrice = new Intl.NumberFormat('vi-VN').format(item.price) + 'đ';
        const formattedTotal = new Intl.NumberFormat('vi-VN').format(itemTotal) + 'đ';
        const sizeHtml = item.size ? `<br><small style="color: #888;">Phân loại: Size ${item.size}</small>` : '';

        tbody.innerHTML += `
            <tr>
                <td class="cart-product"><img src="${item.image}"><div><span>${item.name}</span>${sizeHtml}</div></td>
                <td>${formattedPrice}</td>
                <td><div class="cart-qty"><input type="number" value="${item.qty}" min="1" onchange="updateQty(${index}, this.value)"></div></td>
                <td>${formattedTotal}</td>
                <td><i class="fas fa-trash-alt" style="color: #e53935; cursor: pointer;" onclick="removeItem(${index})"></i></td>
            </tr>
        `;
    });

    const subEl = document.getElementById('cart-subtotal'); if(subEl) subEl.innerText = new Intl.NumberFormat('vi-VN').format(subtotal) + 'đ';
    const totEl = document.getElementById('cart-total'); if(totEl) totEl.innerText = new Intl.NumberFormat('vi-VN').format(subtotal) + 'đ';
}

function removeItem(index) {
    if(confirm('Bạn có chắc muốn xóa sản phẩm này?')) {
        cart.splice(index, 1);
        localStorage.setItem('minhngxn_cart', JSON.stringify(cart));
        updateCartIcon(); renderCart();
    }
}

function updateQty(index, newQty) {
    if (newQty < 1) newQty = 1;
    cart[index].qty = parseInt(newQty);
    localStorage.setItem('minhngxn_cart', JSON.stringify(cart));
    updateCartIcon(); renderCart();
}

// ==========================================
// 4. HÀM CHỌN SIZE
// ==========================================
function selectSize(element) {
    const sizeBtns = document.querySelectorAll('.size-btn');
    sizeBtns.forEach(btn => btn.classList.remove('active'));
    element.classList.add('active');
}

// ==========================================
// 5. RENDER TRANG DANH SÁCH (NAM/NỮ/TÌM KIẾM)
// ==========================================
function renderProductPage() {
    const productList = document.getElementById('product-list');
    if (!productList) return;

    const urlParams = new URLSearchParams(window.location.search);
    const categoryFilter = urlParams.get('category');
    const searchKeyword = urlParams.get('search'); // Lấy từ khóa tìm kiếm
    
    const currentPath = window.location.pathname;
    let pageTitle = "Tất Cả Sản Phẩm";
    let filteredProducts = allProducts;

    // NẾU CÓ TỪ KHÓA TÌM KIẾM
    if (searchKeyword) {
        filteredProducts = filteredProducts.filter(p => p.name.toLowerCase().includes(searchKeyword.toLowerCase()));
        pageTitle = `Kết quả tìm kiếm cho: "${searchKeyword}"`;
    } 
    // NẾU ĐANG Ở TRANG NAM / NỮ
    else if (currentPath.includes('san-pham-nam.html')) {
        filteredProducts = filteredProducts.filter(p => p.gender === 'nam');
        pageTitle = "Thời Trang Nam";
    } else if (currentPath.includes('san-pham-nu.html')) {
        filteredProducts = filteredProducts.filter(p => p.gender === 'nu');
        pageTitle = "Thời Trang Nữ";
    }

    // Lọc theo danh mục (Nếu có bấm từ menu)
    if (categoryFilter) {
        filteredProducts = filteredProducts.filter(p => p.category === categoryFilter);
        const categoryNames = { 
            'ao-thun': 'Áo Thun', 'quan-jeans': 'Quần Jeans', 'vay-dam': 'Váy Đầm', 'ao-khoac': 'Áo Khoác', 
            'tui-xach': 'Túi Xách', 'ao-so-mi': 'Áo Sơ Mi', 'quan-short': 'Quần Short', 'ao-kieu': 'Áo Kiểu',
            'giay-dep': 'Giày Dép', 'mu-non': 'Mũ & Nón', 'trang-suc': 'Trang Sức', 'kinh-mat': 'Kính Mát'
        };
        pageTitle += ` - ${categoryNames[categoryFilter] || ''}`;
    }

    const titleEl = document.getElementById('page-title'); if(titleEl) titleEl.innerText = pageTitle;
    const breadEl = document.getElementById('page-breadcrumb'); if(breadEl) breadEl.innerText = pageTitle;

    productList.innerHTML = '';
    if (filteredProducts.length === 0) {
        productList.innerHTML = '<p style="grid-column: 1/-1; text-align: center; padding: 40px;">Không tìm thấy sản phẩm nào phù hợp.</p>';
        return;
    }

    filteredProducts.forEach(product => {
        const formattedPrice = new Intl.NumberFormat('vi-VN').format(product.price) + 'đ';
        productList.innerHTML += `
            <div class="product-card">
                <a href="chi-tiet-san-pham.html?id=${product.id}"><img src="${product.image}" class="product-img"></a>
                <div class="product-info">
                    <h3 class="product-title"><a href="chi-tiet-san-pham.html?id=${product.id}">${product.name}</a></h3>
                    <p class="product-price">${formattedPrice}</p>
                    <button class="btn-add-cart" onclick="addToCart(${product.id}, '${product.name}', ${product.price}, '${product.image}')">Thêm Vào Giỏ</button>
                </div>
            </div>
        `;
    });
}

// ==========================================
// 6. RENDER TRANG CHI TIẾT SẢN PHẨM
// ==========================================
function renderProductDetail() {
    const pdpTitle = document.getElementById('pdp-title');
    if (!pdpTitle) return; 

    const urlParams = new URLSearchParams(window.location.search);
    const productId = parseInt(urlParams.get('id'));
    const product = allProducts.find(p => p.id === productId);

    if (!product) { pdpTitle.innerText = "Không tìm thấy sản phẩm!"; return; }

    document.title = product.name + " - Minhngxn Shop";
    document.getElementById('breadcrumb-name').innerText = product.name;
    pdpTitle.innerText = product.name;
    document.getElementById('pdp-price').innerText = new Intl.NumberFormat('vi-VN').format(product.price) + 'đ';
    
    const mainImg = document.getElementById('main-img');
    mainImg.src = product.image;
    const thumbImgs = document.querySelectorAll('.thumb-img');
    thumbImgs.forEach(img => img.src = product.image);
}

// ==========================================
// 7. ĐĂNG NHẬP / ĐĂNG XUẤT / PROFILE
// ==========================================
function updateAuthUI() {
    const userStr = localStorage.getItem('currentUser');
    const currentUser = userStr ? JSON.parse(userStr) : null;
    const topBarAuth = document.getElementById('top-bar-auth');
    const headerUserIcon = document.getElementById('header-user-icon');

    if (currentUser) {
        if (topBarAuth) { topBarAuth.innerHTML = `Xin chào, <strong>${currentUser.name}</strong> | <a href="javascript:void(0)" onclick="logout()" style="text-decoration: underline;">Đăng xuất</a>`; }
        if (headerUserIcon) { headerUserIcon.setAttribute('href', 'tai-khoan.html'); headerUserIcon.innerHTML = `<i class="fas fa-user-check" style="color: var(--accent-color);"></i>`; }
    } else {
        if (topBarAuth) { topBarAuth.innerHTML = `<a href="dang-nhap.html">Đăng nhập / Đăng ký</a>`; }
        if (headerUserIcon) { headerUserIcon.setAttribute('href', 'dang-nhap.html'); headerUserIcon.innerHTML = `<i class="far fa-user"></i>`; }
    }
}

function logout() {
    if (confirm('Bạn có chắc muốn đăng xuất?')) { localStorage.removeItem('currentUser'); window.location.href = 'index.html'; }
}

function handleRegister() {
    let name = document.getElementById('regName').value.trim();
    let email = document.getElementById('regEmail').value.trim().toLowerCase();
    const pass = document.getElementById('regPass').value;
    const passConfirm = document.getElementById('regPassConfirm').value;
    const terms = document.getElementById('regTerms').checked;

    if (!name || !email || !pass || !passConfirm) { alert('Vui lòng điền đầy đủ thông tin!'); return; }
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) { alert('Email không hợp lệ!'); return; }
    if (pass !== passConfirm) { alert('Mật khẩu không khớp!'); return; }
    if (!terms) { alert('Vui lòng đồng ý điều khoản!'); return; }

    let users = JSON.parse(localStorage.getItem('users')) || [];
    if (users.find(u => u.email === email)) { alert('Email này đã được đăng ký!'); return; }
    users.push({ name, email, password: pass });
    localStorage.setItem('users', JSON.stringify(users));
    alert('🎉 Đăng ký thành công!');
    window.location.href = 'dang-nhap.html';
}

function handleLogin() {
    let email = document.getElementById('loginEmail').value.trim().toLowerCase();
    const pass = document.getElementById('loginPass').value;
    if (!email || !pass) { alert('Vui lòng nhập Email và Mật khẩu!'); return; }

    let users = JSON.parse(localStorage.getItem('users')) || [];
    const user = users.find(u => u.email === email && u.password === pass);
    if (user) {
        localStorage.setItem('currentUser', JSON.stringify(user));
        alert('✅ Đăng nhập thành công!');
        window.location.href = 'index.html';
    } else { alert('❌ Email hoặc mật khẩu không đúng!'); }
}

// ==========================================
// 8. KHỞI TẠO TRANG
// ==========================================
function scrollToTop() { window.scrollTo({ top: 0, behavior: 'smooth' }); }
function changeImage(element) { var mainImg = document.getElementById('main-img'); if(mainImg) mainImg.src = element.src; }
function increaseQty() { var qtyInput = document.getElementById('qty'); if(qtyInput) qtyInput.value = parseInt(qtyInput.value) + 1; }
function decreaseQty() { var qtyInput = document.getElementById('qty'); if(qtyInput && parseInt(qtyInput.value) > 1) qtyInput.value = parseInt(qtyInput.value) - 1; }

document.addEventListener('DOMContentLoaded', () => {
    updateCartIcon();
    renderCart();
    renderProductPage();   
    renderProductDetail(); 
    updateAuthUI();        
});