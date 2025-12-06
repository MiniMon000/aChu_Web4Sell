// main.js

const productContainer = document.querySelector('.product-grid');

// 1. Determine the source of truth (localStorage or default data)
let storedData = localStorage.getItem('myShopData');
let productsToDisplay;

if (storedData) {
    productsToDisplay = JSON.parse(storedData);
} else {
    productsToDisplay = typeof productData !== 'undefined' ? productData : [];
}

// 2. Function to display products based on a filtered array
function renderProducts(products) {
    productContainer.innerHTML = '';
    
    if(products.length === 0) {
        productContainer.innerHTML = '<p style="grid-column: 1 / -1; text-align: center; padding: 50px;">No products matching the filter criteria were found.</p>';
        return;
    }

    products.forEach(product => {
        
        // Calculate the badge HTML (Sale or New)
        let badgeHtml = '';
        if (product.onSale) {
            badgeHtml = `<span class="badge" style="background-color: #d0021b;">-50%</span>`;
        } else if (product.isNew) {
            badgeHtml = `<span class="badge" style="background-color: #000;">NEW</span>`;
        }

        // Calculate price HTML (Handle old price display and formatting)
        // Ensure price formatting is correct for Vietnamese Đồng
        let priceHtml = `<span class="current-price">${product.price.toLocaleString('vi-VN')}đ</span>`;
        if (product.oldPrice) {
            priceHtml += `<span class="old-price">${product.oldPrice.toLocaleString('vi-VN')}đ</span>`;
        }
        
        // --- UPDATED HTML STRUCTURE ---
        // Wrap the card in an anchor tag that links to the detail page with the product ID
        const productHTML = `
            <a href="detail.html?id=${product.id}" class="product-card-link">
                <div class="product-card">
                    <div class="image-container">
                        ${badgeHtml}
                        <img src="${product.image}" alt="${product.name}">
                    </div>
                    <div class="product-info">
                        <h4 class="product-title">${product.name}</h4>
                        <div class="price-container">
                            ${priceHtml}
                        </div>
                    </div>
                </div>
            </a>
        `;
        productContainer.innerHTML += productHTML;
    });
}

// 3. Function to Filter the main data array
function filterData(type) {
    // ... (Filter logic remains the same) ...
    if (type === 'all') {
        renderProducts(productsToDisplay);
    } 
    else if (type === 'sale') {
        const saleItems = productsToDisplay.filter(item => item.onSale === true);
        renderProducts(saleItems);
    }
    else if (type === 'new') {
        const newItems = productsToDisplay.filter(item => item.isNew === true);
        renderProducts(newItems);
    }
}

// 4. Initial Load
filterData('all');