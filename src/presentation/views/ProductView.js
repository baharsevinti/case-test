export class ProductView {
    constructor() {
        this.productsContainer = null;
        this.loadMoreBtn = null;
        this.filterChips = null;
    }

    init() {
        this.productsContainer = document.getElementById('productsContainer');
        this.loadMoreBtn = document.getElementById('loadMoreBtn');
        this.filterChips = document.querySelectorAll('.chip');
    }

    renderProducts(products, append = false) {
        if (!append) {
            this.productsContainer.innerHTML = '';
        }

        products.forEach(product => {
            const productCard = this.createProductCard(product);
            this.productsContainer.appendChild(productCard);
        });
    }

    createProductCard(product) {
        const card = document.createElement('article');
        card.className = 'product-card';
        
        const badgeHtml = product.badge ? 
            `<span class="product-badge ${product.badge === 'sale' ? 'badge-sale' : 'badge-new'}">${product.badge}</span>` : '';
        
        const priceHtml = product.originalPrice ? 
            `<div class="price-section">
                <span class="price-original">$${product.originalPrice.toFixed(2)}</span>
                <span class="price-current price-sale">$${product.price.toFixed(2)}</span>
            </div>` : 
            `<span class="price-current">$${product.price.toFixed(2)}</span>`;
        
        card.innerHTML = `
            <div class="product-image-container">
                <img src="${product.image}" alt="${product.name}" class="product-image">
                ${badgeHtml}
                <button class="favorite-button" data-product-id="${product.id}">
                    <span class="material-symbols-outlined">favorite</span>
                </button>
            </div>
            <div class="product-info">
                <p class="product-category">${this.formatCategory(product.category)}</p>
                <h3 class="product-name">${product.name}</h3>
                <p class="product-description">${product.description}</p>
                <div class="product-footer">
                    ${priceHtml}
                    <button class="add-to-cart-btn" data-product-id="${product.id}" data-product-name="${product.name}">
                        <span>Add</span>
                        <span class="material-symbols-outlined">add_shopping_cart</span>
                    </button>
                </div>
            </div>
        `;
        
        return card;
    }

    formatCategory(category) {
        return category.charAt(0).toUpperCase() + category.slice(1);
    }

    showLoadMoreButton() {
        this.loadMoreBtn.style.display = 'flex';
    }

    hideLoadMoreButton() {
        this.loadMoreBtn.style.display = 'none';
    }

    updateFilterButtons(activeCategory) {
        this.filterChips.forEach(chip => {
            const chipCategory = chip.getAttribute('data-category');
            if (chipCategory === activeCategory) {
                chip.classList.add('active');
            } else {
                chip.classList.remove('active');
            }
        });
    }

    showLoading() {
        this.productsContainer.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 2rem;">
                <p>Loading products...</p>
            </div>
        `;
    }

    showError(message) {
        this.productsContainer.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 2rem;">
                <p style="color: #ef4444;">Error: ${message}</p>
            </div>
        `;
    }

    showEmpty() {
        this.productsContainer.innerHTML = `
            <div style="grid-column: 1/-1; text-align: center; padding: 2rem;">
                <p>No products found in this category.</p>
            </div>
        `;
    }

    onAddToCart(callback) {
        this.productsContainer.addEventListener('click', (e) => {
            const button = e.target.closest('.add-to-cart-btn');
            if (button) {
                const productId = parseInt(button.getAttribute('data-product-id'));
                const productName = button.getAttribute('data-product-name');
                callback(productId, productName);
            }
        });
    }

    onToggleFavorite(callback) {
        this.productsContainer.addEventListener('click', (e) => {
            const button = e.target.closest('.favorite-button');
            if (button) {
                const productId = parseInt(button.getAttribute('data-product-id'));
                callback(productId);
            }
        });
    }

    onFilterChange(callback) {
        this.filterChips.forEach(chip => {
            chip.addEventListener('click', () => {
                const category = chip.getAttribute('data-category');
                callback(category);
            });
        });
    }

    onLoadMore(callback) {
        this.loadMoreBtn.addEventListener('click', callback);
    }
}