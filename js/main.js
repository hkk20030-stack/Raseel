// بيانات المنتجات التجريبية
const products = [
    {
        id: 1,
        name: "ساعة ذكية الترا",
        price: 1500,
        image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?auto=format&fit=crop&q=80&w=400",
        category: "ساعات"
    },
    {
        id: 2,
        name: "سماعات لاسلكية برو",
        price: 850,
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?auto=format&fit=crop&q=80&w=400",
        category: "إلكترونيات"
    },
    {
        id: 3,
        name: "كاميرا احترافية",
        price: 4500,
        image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?auto=format&fit=crop&q=80&w=400",
        category: "إلكترونيات"
    },
    {
        id: 4,
        name: "نظارات شمسية عصرية",
        price: 300,
        image: "https://images.unsplash.com/photo-1572635196237-14b3f281503f?auto=format&fit=crop&q=80&w=400",
        category: "إكسسوارات"
    },
    {
        id: 5,
        name: "حقيبة ظهر للسفر",
        price: 250,
        image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?auto=format&fit=crop&q=80&w=400",
        category: "حقائب"
    },
    {
        id: 6,
        name: "حذاء رياضي مريح",
        price: 400,
        image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&q=80&w=400",
        category: "ملابس"
    }
];

// حالة سلة التسوق
let cart = [];

// عناصر DOM
const productList = document.getElementById('product-list');
const cartSidebar = document.getElementById('cart-sidebar');
const cartIcon = document.getElementById('cart-icon');
const closeCart = document.getElementById('close-cart');
const cartItemsContainer = document.getElementById('cart-items');
const cartCount = document.getElementById('cart-count');
const cartTotal = document.getElementById('cart-total');

// عرض المنتجات
function displayProducts() {
    productList.innerHTML = products.map(product => `
        <div class="product-card">
            <img src="${product.image}" alt="${product.name}" class="product-image">
            <div class="product-info">
                <h3>${product.name}</h3>
                <p class="product-price">${product.price} ر.س</p>
                <button class="add-to-cart" onclick="addToCart(${product.id})">إضافة للسلة</button>
            </div>
        </div>
    `).join('');
}

// إضافة منتج للسلة
function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    const existingItem = cart.find(item => item.id === productId);

    if (existingItem) {
        existingItem.quantity += 1;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
    openCartSidebar();
}

// تحديث السلة
function updateCart() {
    // تحديث العدد في الأيقونة
    const totalItems = cart.reduce((sum, item) => sum + item.quantity, 0);
    cartCount.innerText = totalItems;

    // تحديث عرض العناصر في السلة
    cartItemsContainer.innerHTML = cart.map(item => `
        <div class="cart-item">
            <img src="${item.image}" alt="${item.name}">
            <div class="cart-item-info">
                <h4>${item.name}</h4>
                <p>${item.price} ر.س × ${item.quantity}</p>
            </div>
            <i class="fas fa-trash remove-item" onclick="removeFromCart(${item.id})"></i>
        </div>
    `).join('');

    // تحديث الإجمالي
    const totalAmount = cart.reduce((sum, item) => sum + (item.price * item.quantity), 0);
    cartTotal.innerText = `${totalAmount} ر.س`;
}

// حذف منتج من السلة
function removeFromCart(productId) {
    cart = cart.filter(item => item.id !== productId);
    updateCart();
}

// فتح وإغلاق السلة
function openCartSidebar() {
    cartSidebar.classList.add('active');
}

function closeCartSidebar() {
    cartSidebar.classList.remove('active');
}

// مستمعي الأحداث
cartIcon.addEventListener('click', openCartSidebar);
closeCart.addEventListener('click', closeCartSidebar);

// تشغيل عند التحميل
document.addEventListener('DOMContentLoaded', () => {
    displayProducts();
});
