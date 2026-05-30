// 示例商品数据
const productsData = [
    {
        id: 1,
        name: 'iPhone 12',
        category: 'electronics',
        price: 3500,
        description: '9.8新，使用三个月，无划痕',
        image: '📱',
        seller: '王先生',
        rating: 4.8,
        date: '2024-05-28'
    },
    {
        id: 2,
        name: 'MacBook Air 2020',
        category: 'electronics',
        price: 5200,
        description: '8核处理器，16GB内存，256GB固态盘',
        image: '💻',
        seller: '李女士',
        rating: 4.9,
        date: '2024-05-27'
    },
    {
        id: 3,
        name: '实木餐桌',
        category: 'furniture',
        price: 1800,
        description: '北欧风格，占地1.2x0.8米，九成新',
        image: '🪑',
        seller: '张先生',
        rating: 4.7,
        date: '2024-05-26'
    },
    {
        id: 4,
        name: '儒林外史',
        category: 'books',
        price: 25,
        description: '全新未读，精装版，带书套',
        image: '📖',
        seller: '陈同学',
        rating: 4.5,
        date: '2024-05-25'
    },
    {
        id: 5,
        name: '羽绒服',
        category: 'clothing',
        price: 380,
        description: '加拿大鹅同款，M码，95新',
        image: '🧥',
        seller: '小王',
        rating: 4.6,
        date: '2024-05-24'
    },
    {
        id: 6,
        name: '乒乓球拍套装',
        category: 'sports',
        price: 120,
        description: '包含2支球拍和50个乒乓球',
        image: '🏓',
        seller: '运动爱好者',
        rating: 4.4,
        date: '2024-05-23'
    },
    {
        id: 7,
        name: 'PS5游戏机',
        category: 'games',
        price: 4200,
        description: '国行版，配两个手柄和游戏光盘',
        image: '🎮',
        seller: '游戏玩家',
        rating: 4.9,
        date: '2024-05-22'
    },
    {
        id: 8,
        name: 'Sony耳机',
        category: 'electronics',
        price: 850,
        description: '降噪耳机，使用一个月，原装盒',
        image: '🎧',
        seller: '音乐爱好者',
        rating: 4.8,
        date: '2024-05-21'
    },
    {
        id: 9,
        name: '床垫',
        category: 'furniture',
        price: 1200,
        description: '天然乳胶床垫，1.8x2.0米，两年新',
        image: '🛏️',
        seller: '家居达人',
        rating: 4.7,
        date: '2024-05-20'
    },
    {
        id: 10,
        name: 'Harry Potter系列',
        category: 'books',
        price: 180,
        description: '全7本中文版，完美收藏品',
        image: '📚',
        seller: '书迷',
        rating: 4.6,
        date: '2024-05-19'
    },
    {
        id: 11,
        name: 'Adidas运动鞋',
        category: 'clothing',
        price: 320,
        description: '2023款，41码，穿过几次',
        image: '👟',
        seller: '运动达人',
        rating: 4.5,
        date: '2024-05-18'
    },
    {
        id: 12,
        name: '瑜伽垫',
        category: 'sports',
        price: 80,
        description: '环保TPE材质，8mm厚，全新',
        image: '🧘',
        seller: '健身爱好者',
        rating: 4.3,
        date: '2024-05-17'
    }
];

let currentProducts = [...productsData];
let currentCategory = null;
let currentSort = 'newest';

// 初始化
document.addEventListener('DOMContentLoaded', function() {
    renderProducts();
});

// 渲染商品列表
function renderProducts() {
    const productsGrid = document.getElementById('productsGrid');
    productsGrid.innerHTML = '';

    currentProducts.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card';
        productCard.innerHTML = `
            <div class="product-image">${product.image}</div>
            <div class="product-info">
                <div class="product-category">${getCategoryName(product.category)}</div>
                <div class="product-name">${product.name}</div>
                <div class="product-desc">${product.description}</div>
                <div class="product-footer">
                    <div>
                        <div class="product-price">¥${product.price}</div>
                        <div class="product-seller">${product.seller}</div>
                    </div>
                    <div class="product-rating">⭐ ${product.rating}</div>
                </div>
            </div>
        `;
        productCard.addEventListener('click', () => showProductDetail(product));
        productsGrid.appendChild(productCard);
    });
}

// 获取分类名称
function getCategoryName(category) {
    const categoryMap = {
        'electronics': '电子产品',
        'furniture': '家具',
        'books': '图书',
        'clothing': '服装',
        'sports': '运动',
        'games': '游戏'
    };
    return categoryMap[category] || '其他';
}

// 筛选分类
function filterCategory(category) {
    currentCategory = category;
    if (category === 'all') {
        currentProducts = [...productsData];
    } else {
        currentProducts = productsData.filter(p => p.category === category);
    }
    sortProducts();
    scrollToProducts();
}

// 排序商品
function sortProducts() {
    const sortValue = document.getElementById('sortSelect')?.value || currentSort;
    currentSort = sortValue;

    switch(sortValue) {
        case 'price-low':
            currentProducts.sort((a, b) => a.price - b.price);
            break;
        case 'price-high':
            currentProducts.sort((a, b) => b.price - a.price);
            break;
        case 'popular':
            currentProducts.sort((a, b) => b.rating - a.rating);
            break;
        case 'newest':
        default:
            currentProducts.sort((a, b) => new Date(b.date) - new Date(a.date));
    }
    
    renderProducts();
}

// 搜索商品
function searchProducts() {
    const searchInput = document.getElementById('searchInput').value.toLowerCase();
    
    if (!searchInput.trim()) {
        currentProducts = [...productsData];
    } else {
        currentProducts = productsData.filter(p => 
            p.name.toLowerCase().includes(searchInput) ||
            p.description.toLowerCase().includes(searchInput)
        );
    }
    
    sortProducts();
    scrollToProducts();
}

// 显示商品详情（可扩展）
function showProductDetail(product) {
    alert(`商品：${product.name}\n价格：¥${product.price}\n卖家：${product.seller}\n\n功能提示：这是一个静态展示页面。\n点击"发布商品"按钮可以尝试发布新商品。`);
}

// 滚动到商品区域
function scrollToProducts() {
    const productsSection = document.getElementById('products');
    productsSection.scrollIntoView({ behavior: 'smooth' });
}

// 模态框相关函数
function showModal(modalId) {
    const modal = document.getElementById(modalId);
    modal.classList.add('show');
}

function closeModal(event, modalId) {
    const modal = document.getElementById(modalId);
    // 仅当点击模态框背景时才关闭
    if (event === null || event.target === modal) {
        modal.classList.remove('show');
    }
}

function switchModal(fromModalId, toModalId) {
    closeModal(null, fromModalId);
    showModal(toModalId);
}

// 登录
function showLogin() {
    showModal('loginModal');
}

function handleLogin(event) {
    event.preventDefault();
    alert('登录成功！');
    closeModal(null, 'loginModal');
}

// 注册
function showRegister() {
    showModal('registerModal');
}

function handleRegister(event) {
    event.preventDefault();
    alert('注册成功！请登录。');
    closeModal(null, 'registerModal');
    showModal('loginModal');
}

// 发布商品
function showPublish() {
    // 检查是否已登录（演示）
    showModal('publishModal');
}

function handlePublish(event) {
    event.preventDefault();
    alert('商品发布成功！我们会尽快审核您的商品。');
    closeModal(null, 'publishModal');
}

// 点击模态框外部时关闭
document.addEventListener('click', function(event) {
    const loginModal = document.getElementById('loginModal');
    const registerModal = document.getElementById('registerModal');
    const publishModal = document.getElementById('publishModal');
    
    if (event.target === loginModal) {
        loginModal.classList.remove('show');
    }
    if (event.target === registerModal) {
        registerModal.classList.remove('show');
    }
    if (event.target === publishModal) {
        publishModal.classList.remove('show');
    }
});

// Enter键搜索
document.addEventListener('DOMContentLoaded', function() {
    const searchInput = document.getElementById('searchInput');
    if (searchInput) {
        searchInput.addEventListener('keypress', function(event) {
            if (event.key === 'Enter') {
                searchProducts();
            }
        });
    }
});
