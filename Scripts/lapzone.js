/* =========================================================
   LapZone - Interactive E-Commerce Script
   Sinh viên thực hiện: Nguyễn Giang Tưởng - MSSV: 6651071092
   ========================================================= */
'use strict';

window.LAPZONE_PRODUCTS = [
    {
        id: 'asus-rog-strix-g16',
        name: 'ASUS ROG Strix G16 RTX 4060',
        category: 'gaming',
        categoryName: 'Laptop Gaming',
        brand: 'ASUS',
        price: 34990000,
        oldPrice: 38990000,
        discount: 10,
        img: 'Images/laptop-gaming.jpg',
        specs: 'Intel Core i7-13650HX • 16GB DDR5 • 512GB SSD • RTX 4060 8GB • 16" FHD+ 165Hz',
        cpu: 'Intel Core i7-13650HX (14 nhân, 20 luồng, tối đa 4.9GHz)',
        ram: '16GB DDR5 4800MHz (Nâng cấp tối đa 32GB)',
        ssd: '512GB PCIe 4.0 NVMe M.2 SSD',
        gpu: 'NVIDIA GeForce RTX 4060 8GB GDDR6 (140W TGP)',
        screen: '16 inch FHD+ (1920x1200) IPS, 165Hz, 100% sRGB, G-Sync',
        weight: '2.5 kg',
        desc: 'ASUS ROG Strix G16 mang đến hiệu năng chiến game đỉnh cao với vi xử lý Intel Core i7 Gen 13 dòng HX kết hợp GPU RTX 4060 140W và hệ thống tản nhiệt 3 quạt Tri-Fan.'
    },
    {
        id: 'macbook-pro-14-m3',
        name: 'MacBook Pro 14 M3 Pro 18GB',
        category: 'macbook',
        categoryName: 'MacBook',
        brand: 'Apple',
        price: 46990000,
        oldPrice: 49990000,
        discount: 6,
        img: 'Images/laptop-macbook.jpg',
        specs: 'Apple M3 Pro • 18GB Unified • 512GB SSD • 14.2" Liquid Retina XDR 120Hz',
        cpu: 'Apple M3 Pro 11-core CPU / 14-core GPU',
        ram: '18GB Unified Memory',
        ssd: '512GB SSD siêu tốc',
        gpu: '14-core GPU tích hợp Ray Tracing phần cứng',
        screen: '14.2 inch Liquid Retina XDR (3024x1964), ProMotion 120Hz, 1600 nits',
        weight: '1.61 kg',
        desc: 'MacBook Pro 14 inch chip M3 Pro màu Space Black sang trọng, thời lượng pin lên đến 18 giờ, màn hình XDR chuẩn màu tuyệt đối cho lập trình viên và nhà sáng tạo nội dung.'
    },
    {
        id: 'dell-xps-13-9340',
        name: 'Dell XPS 13 9340 Core Ultra 7',
        category: 'ultrabook',
        categoryName: 'Ultrabook',
        brand: 'Dell',
        price: 38490000,
        oldPrice: 41990000,
        discount: 8,
        img: 'Images/laptop-ultrabook.jpg',
        specs: 'Intel Core Ultra 7 155H • 16GB LPDDR5x • 1TB SSD • 13.4" 3K OLED',
        cpu: 'Intel Core Ultra 7 155H (16 nhân, tích hợp NPU AI)',
        ram: '16GB LPDDR5x 7467MHz',
        ssd: '1TB PCIe Gen 4 NVMe SSD',
        gpu: 'Intel Arc Graphics',
        screen: '13.4 inch 3K (2880x1800) OLED cảm ứng, viền siêu mỏng InfinityEdge',
        weight: '1.19 kg',
        desc: 'Dell XPS 13 9340 chế tác từ nhôm nguyên khối CNC, trọng lượng chỉ 1.19kg, màn hình OLED 3K sắc nét cùng chip Intel Core Ultra hỗ trợ tăng tốc tác vụ AI.'
    },
    {
        id: 'lenovo-thinkpad-x1-carbon',
        name: 'ThinkPad X1 Carbon Gen 12',
        category: 'workstation',
        categoryName: 'Doanh nhân & Đồ họa',
        brand: 'Lenovo',
        price: 42990000,
        oldPrice: 45990000,
        discount: 7,
        img: 'Images/laptop-workstation.jpg',
        specs: 'Intel Core Ultra 7 • 32GB RAM • 1TB SSD • 14" 2.8K OLED 120Hz',
        cpu: 'Intel Core Ultra 7 155H vPro',
        ram: '32GB LPDDR5x',
        ssd: '1TB PCIe Gen 4 Performance SSD',
        gpu: 'Intel Arc Graphics',
        screen: '14 inch 2.8K OLED chống chói, 120Hz, 100% DCI-P3',
        weight: '1.09 kg',
        desc: 'Biểu tượng laptop doanh nhân siêu bền chuẩn quân đội MIL-STD-810H, bàn phím ThinkPad trứ danh và bảo mật vân tay + camera IR cao cấp.'
    },
    {
        id: 'hp-spectre-x360-14',
        name: 'HP Spectre x360 14 2-in-1 OLED',
        category: '2in1',
        categoryName: 'Laptop 2-in-1',
        brand: 'HP',
        price: 35990000,
        oldPrice: 39490000,
        discount: 9,
        img: 'Images/laptop-2in1.jpg',
        specs: 'Core Ultra 5 125H • 16GB RAM • 1TB SSD • Xoay gập 360° + Bút cảm ứng',
        cpu: 'Intel Core Ultra 5 125H (14 nhân, 18 luồng)',
        ram: '16GB LPDDR5x 6400MHz',
        ssd: '1TB PCIe Gen 4 NVMe SSD',
        gpu: 'Intel Arc Graphics',
        screen: '14 inch 2.8K OLED cảm ứng xoay gập 360 độ, 120Hz, kèm bút MPP 2.0',
        weight: '1.44 kg',
        desc: 'Thiết kế cắt vát kim cương sang trọng, bản lề 360 độ linh hoạt biến thành máy tính bảng vẽ đồ họa mượt mà với bút cảm ứng đi kèm.'
    },
    {
        id: 'acer-nitro-v-15',
        name: 'Acer Nitro V 15 RTX 4050',
        category: 'gaming',
        categoryName: 'Laptop Gaming',
        brand: 'Acer',
        price: 23490000,
        oldPrice: 26490000,
        discount: 11,
        img: 'Images/laptop-gaming.jpg',
        specs: 'Intel Core i5-13420H • 16GB DDR5 • 512GB SSD • RTX 4050 6GB • 144Hz',
        cpu: 'Intel Core i5-13420H (8 nhân, 12 luồng)',
        ram: '16GB DDR5 5200MHz',
        ssd: '512GB PCIe NVMe SSD',
        gpu: 'NVIDIA GeForce RTX 4050 6GB GDDR6',
        screen: '15.6 inch FHD IPS 144Hz',
        weight: '2.1 kg',
        desc: 'Lựa chọn laptop gaming quốc dân trong tầm giá sinh viên, cân mượt mọi tựa game eSports và AAA ở thiết lập High cùng đồ họa kỹ thuật.'
    },
    {
        id: 'macbook-air-13-m3',
        name: 'MacBook Air 13 M3 16GB/256GB',
        category: 'macbook',
        categoryName: 'MacBook',
        brand: 'Apple',
        price: 27990000,
        oldPrice: 29990000,
        discount: 7,
        img: 'Images/laptop-macbook.jpg',
        specs: 'Apple M3 • 16GB Unified • 256GB SSD • 13.6" Liquid Retina',
        cpu: 'Apple M3 8-core CPU / 8-core GPU',
        ram: '16GB Unified Memory',
        ssd: '256GB SSD',
        gpu: '8-core GPU hỗ trợ Dual External Display',
        screen: '13.6 inch Liquid Retina (2560x1664), 500 nits, True Tone',
        weight: '1.24 kg',
        desc: 'Mỏng nhẹ không quạt tản nhiệt, vận hành hoàn toàn yên tĩnh, pin dùng cả ngày dài cho học tập, văn phòng và chỉnh sửa ảnh/video nhẹ.'
    },
    {
        id: 'asus-zenbook-14-oled',
        name: 'ASUS Zenbook 14 OLED UX3405',
        category: 'ultrabook',
        categoryName: 'Ultrabook',
        brand: 'ASUS',
        price: 26490000,
        oldPrice: 28990000,
        discount: 9,
        img: 'Images/laptop-ultrabook.jpg',
        specs: 'Core Ultra 5 125H • 16GB RAM • 512GB SSD • 14" 3K OLED 120Hz',
        cpu: 'Intel Core Ultra 5 125H',
        ram: '16GB LPDDR5x',
        ssd: '512GB PCIe 4.0 SSD',
        gpu: 'Intel Arc Graphics',
        screen: '14 inch Lumina OLED 3K (2880x1800) 120Hz, 600 nits',
        weight: '1.2 kg',
        desc: 'ASUS Zenbook 14 OLED sở hữu màn hình Lumina OLED 120Hz rực rỡ, thân máy kim loại siêu mỏng 14.9mm và pin 75Wh bền bỉ.'
    },
    {
        id: 'lenovo-legion-slim-5',
        name: 'Lenovo Legion Slim 5 RTX 4070',
        category: 'gaming',
        categoryName: 'Laptop Gaming',
        brand: 'Lenovo',
        price: 41990000,
        oldPrice: 45990000,
        discount: 9,
        img: 'Images/laptop-gaming.jpg',
        specs: 'Ryzen 7 8845HS • 16GB DDR5 • 1TB SSD • RTX 4070 8GB • 16" WQXGA 165Hz',
        cpu: 'AMD Ryzen 7 8845HS (8 nhân, 16 luồng, Ryzen AI)',
        ram: '16GB DDR5 5600MHz',
        ssd: '1TB PCIe 4.0 NVMe SSD',
        gpu: 'NVIDIA GeForce RTX 4070 8GB GDDR6',
        screen: '16 inch WQXGA (2560x1600) IPS 165Hz, 350 nits, 100% sRGB',
        weight: '2.3 kg',
        desc: 'Thiết kế tối giản lịch lãm nhưng ẩn chứa sức mạnh RTX 4070 vượt trội, phù hợp vừa đi làm văn phòng vừa chiến game 2K.'
    },
    {
        id: 'dell-precision-5680',
        name: 'Dell Precision 5680 Workstation',
        category: 'workstation',
        categoryName: 'Doanh nhân & Đồ họa',
        brand: 'Dell',
        price: 54990000,
        oldPrice: 59990000,
        discount: 8,
        img: 'Images/laptop-workstation.jpg',
        specs: 'Core i7-13800H • 32GB DDR5 • 1TB SSD • RTX 2000 Ada • 16" FHD+',
        cpu: 'Intel Core i7-13800H vPro',
        ram: '32GB LPDDR5 6000MHz',
        ssd: '1TB PCIe Gen 4 SSD',
        gpu: 'NVIDIA RTX 2000 Ada Generation 8GB ECC',
        screen: '16 inch FHD+ 100% DCI-P3, 500 nits',
        weight: '1.91 kg',
        desc: 'Máy trạm di động chuyên dụng cho kỹ sư CAD/CAM, dựng phim 4K và mô phỏng 3D với chứng chỉ ISV ổn định tuyệt đối.'
    },
    {
        id: 'lg-gram-16-2025',
        name: 'LG Gram 16 Siêu Nhẹ 1.19kg',
        category: 'ultrabook',
        categoryName: 'Ultrabook',
        brand: 'LG',
        price: 31990000,
        oldPrice: 34990000,
        discount: 9,
        img: 'Images/laptop-ultrabook.jpg',
        specs: 'Core Ultra 7 155H • 16GB RAM • 512GB SSD • 16" WQXGA • Pin 77Wh',
        cpu: 'Intel Core Ultra 7 155H',
        ram: '16GB LPDDR5x',
        ssd: '512GB NVMe Gen 4 SSD',
        gpu: 'Intel Arc Graphics',
        screen: '16 inch WQXGA (2560x1600) IPS chống chói, 99% DCI-P3',
        weight: '1.19 kg',
        desc: 'Màn hình lớn 16 inch nhưng nhẹ như laptop 13 inch nhờ hợp kim Magie-Nano Carbon siêu bền.'
    },
    {
        id: 'combo-phu-kien-lapzone',
        name: 'Combo Bàn Phím Cơ + Chuột + Giá Đỡ',
        category: 'accessories',
        categoryName: 'Phụ kiện Laptop',
        brand: 'LapZone',
        price: 2490000,
        oldPrice: 2990000,
        discount: 17,
        img: 'Images/laptop-accessories.jpg',
        specs: 'Phím cơ 65% Bluetooth • Chuột không dây 26K DPI • Giá đỡ nhôm CNC',
        cpu: 'Tương thích Windows / macOS',
        ram: 'Kết nối 3 chế độ: USB-C / 2.4GHz / Bluetooth 5.3',
        ssd: 'Pin sạc tích hợp dùng đến 60 ngày',
        gpu: 'Switch Linear êm ái, Hot-swappable',
        screen: 'Giá đỡ nhôm CNC nâng góc 6 cấp độ chịu lực 10kg',
        weight: '1.15 kg (Trọn bộ)',
        desc: 'Bộ phụ kiện tối ưu công thái học cho góc làm việc và chơi game gọn gàng, chuyên nghiệp.'
    }
];

function formatVND(amount) {
    return Number(amount).toLocaleString('vi-VN') + '₫';
}

function getCart() {
    var raw = localStorage.getItem('lapzone_cart');
    if (!raw) {
        var defaultCart = [
            { id: 'asus-rog-strix-g16', qty: 1 },
            { id: 'macbook-air-13-m3', qty: 1 }
        ];
        localStorage.setItem('lapzone_cart', JSON.stringify(defaultCart));
        return defaultCart;
    }
    try {
        return JSON.parse(raw) || [];
    } catch (e) {
        return [];
    }
}

function saveCart(cart) {
    localStorage.setItem('lapzone_cart', JSON.stringify(cart));
    updateHeaderCounts();
}

function getWishlist() {
    try {
        return JSON.parse(localStorage.getItem('lapzone_wishlist') || '[]');
    } catch (e) {
        return [];
    }
}

function showToast(msg) {
    var existing = document.getElementById('lapzone-toast');
    if (existing) existing.remove();
    var toast = document.createElement('div');
    toast.id = 'lapzone-toast';
    toast.textContent = msg;
    toast.style.cssText = 'position:fixed;bottom:24px;right:24px;background:#1c1c1c;color:#fff;padding:12px 20px;border-left:4px solid #7fad39;border-radius:4px;box-shadow:0 6px 20px rgba(0,0,0,0.22);z-index:99999;font-size:14px;font-weight:600;transition:opacity 0.3s;';
    document.body.appendChild(toast);
    setTimeout(function () {
        toast.style.opacity = '0';
        setTimeout(function () { toast.remove(); }, 300);
    }, 2400);
}

function addToCart(productId, qty) {
    qty = parseInt(qty || 1, 10);
    if (qty < 1) qty = 1;
    var product = window.LAPZONE_PRODUCTS.find(function (p) { return p.id === productId; });
    if (!product) return;
    var cart = getCart();
    var item = cart.find(function (c) { return c.id === productId; });
    if (item) {
        item.qty += qty;
    } else {
        cart.push({ id: productId, qty: qty });
    }
    saveCart(cart);
    showToast('Đã thêm "' + product.name + '" vào giỏ hàng!');
}

function toggleWishlist(productId) {
    var wl = getWishlist();
    var idx = wl.indexOf(productId);
    if (idx >= 0) {
        wl.splice(idx, 1);
        showToast('Đã xóa khỏi danh sách yêu thích.');
    } else {
        wl.push(productId);
        showToast('Đã thêm vào danh sách yêu thích!');
    }
    localStorage.setItem('lapzone_wishlist', JSON.stringify(wl));
    updateHeaderCounts();
}

function updateHeaderCounts() {
    var cart = getCart();
    var totalQty = 0;
    var totalPrice = 0;
    cart.forEach(function (item) {
        var prod = window.LAPZONE_PRODUCTS.find(function (p) { return p.id === item.id; });
        if (prod) {
            totalQty += item.qty;
            totalPrice += prod.price * item.qty;
        }
    });
    var wl = getWishlist();

    document.querySelectorAll('.js-cart-count').forEach(function (el) { el.textContent = totalQty; });
    document.querySelectorAll('.js-cart-total').forEach(function (el) { el.textContent = formatVND(totalPrice); });
    document.querySelectorAll('.js-wishlist-count').forEach(function (el) { el.textContent = wl.length; });
}

document.addEventListener('DOMContentLoaded', function () {
    updateHeaderCounts();

    // Global add-to-cart & wishlist buttons
    document.addEventListener('click', function (e) {
        var addBtn = e.target.closest('.js-add-cart');
        if (addBtn) {
            e.preventDefault();
            var id = addBtn.getAttribute('data-id');
            var qtyInput = document.querySelector('.js-detail-qty');
            var qty = (addBtn.classList.contains('js-detail-add') && qtyInput) ? qtyInput.value : 1;
            addToCart(id, qty);
        }
        var wishBtn = e.target.closest('.js-add-wishlist');
        if (wishBtn) {
            e.preventDefault();
            toggleWishlist(wishBtn.getAttribute('data-id'));
        }
    });

    // Global hero search form
    document.querySelectorAll('.hero__search__form form').forEach(function (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var input = form.querySelector('input[type="text"]');
            var q = input ? input.value.trim() : '';
            window.location.href = 'shop-grid.html' + (q ? '?q=' + encodeURIComponent(q) : '');
        });
    });

    // Newsletter form
    document.querySelectorAll('.footer__widget form').forEach(function (form) {
        form.addEventListener('submit', function (e) {
            e.preventDefault();
            var inp = form.querySelector('input');
            if (inp && inp.value.trim()) {
                showToast('Đăng ký nhận ưu đãi thành công cho ' + inp.value.trim() + '!');
                inp.value = '';
            } else {
                showToast('Vui lòng nhập email của bạn!');
            }
        });
    });
});
