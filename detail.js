// detail.js

document.addEventListener('DOMContentLoaded', () => {
    // 1. Get the product ID from the URL
    const urlParams = new URLSearchParams(window.location.search);
    // Convert ID to a Number since our data IDs are numbers
    const productId = parseInt(urlParams.get('id')); 

    if (!productId) {
        document.querySelector('.product-detail-area').innerHTML = "<h2>Product ID Missing!</h2><p>Please return to the <a href='index.html'>Collections Page</a>.</p>";
        return;
    }

    // 2. Determine the data source (same logic as main.js)
    let productsSource;
    let storedData = localStorage.getItem('myShopData');
    
    if (storedData) {
        productsSource = JSON.parse(storedData);
    } else {
        productsSource = typeof productData !== 'undefined' ? productData : [];
    }

    // 3. Find the specific product
    const product = productsSource.find(p => p.id === productId);

    if (!product) {
        document.querySelector('.product-detail-area').innerHTML = "<h2>Product Not Found!</h2><p>The product with ID " + productId + " does not exist.</p>";
        return;
    }

    // 4. Render the Product Detail Page (PDP)
    renderProductDetail(product);
});


function renderProductDetail(product) {
    const detailArea = document.querySelector('.product-detail-area');
    document.getElementById('product-title-tag').textContent = product.name; // Update browser tab title

    // Calculate price HTML
    let priceHtml = `<span class="product-price">${product.price.toLocaleString('vi-VN')}đ</span>`;
    if (product.oldPrice) {
        priceHtml += `<span class="old-price-detail">${product.oldPrice.toLocaleString('vi-VN')}đ</span>`;
    }

    // Simple description text
    const descriptionText = `
        <p>Đây là ${product.name} chất lượng cao, thiết kế độc quyền theo phong cách Streetwear Việt Nam. Thích hợp cho mọi hoạt động hàng ngày.</p>
        <p>Chất liệu: Cotton/Polyester cao cấp. Hướng dẫn giặt: Giặt tay để giữ độ bền màu tốt nhất.</p>
    `;

    // Create the final HTML structure for the detail page
    detailArea.innerHTML = `
        <div class="image-gallery">
            <img src="${product.image}" alt="${product.name} Main Image">
            </div>

        <div class="product-info-panel">
            <h1 class="product-title">${product.name}</h1>
            
            <div class="price-box">
                ${priceHtml}
            </div>

            <div class="size-selector">
                <h4>Kích Thước:</h4>
                <div class="size-options">
                    <span class="size-option selected">M</span>
                    <span class="size-option">L</span>
                    <span class="size-option">XL</span>
                    <span class="size-option">2XL</span>
                </div>
            </div>

            <button class="buy-button">THÊM VÀO GIỎ HÀNG</button>
            
            <div class="description-box">
                <h4>CHI TIẾT SẢN PHẨM:</h4>
                ${descriptionText}
            </div>
        </div>
    `;
}