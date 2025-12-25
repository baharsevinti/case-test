export class CartView {
    constructor() {
        this.cartCountElement = null;
        this.toastContainer = null;
    }

    init() {
        this.cartCountElement = document.getElementById('cartCount');
        this.toastContainer = document.getElementById('toastContainer');
    }

    updateCartCount(count) {
        this.cartCountElement.textContent = count;
    }

    showToast(message, type = 'success') {
        const toast = document.createElement('div');
        toast.className = 'toast';
        
        const iconMap = {
            success: 'check',
            error: 'error',
            info: 'info'
        };

        const colorMap = {
            success: '#10b981',
            error: '#ef4444',
            info: '#13b6ec'
        };

        toast.innerHTML = `
            <div class="toast-icon" style="color: ${colorMap[type]}; background-color: ${colorMap[type]}1a;">
                <span class="material-symbols-outlined">${iconMap[type]}</span>
            </div>
            <div class="toast-content">
                <p class="toast-title">${type === 'success' ? 'Added to Cart' : 'Notification'}</p>
                <p class="toast-message">${message}</p>
            </div>
            <button class="toast-close">
                <span class="material-symbols-outlined">close</span>
            </button>
        `;
        
        this.toastContainer.appendChild(toast);

        const closeBtn = toast.querySelector('.toast-close');
        closeBtn.addEventListener('click', () => {
            toast.remove();
        });
        
        setTimeout(() => {
            if (toast.parentElement) {
                toast.remove();
            }
        }, 3000);
    }

    showAddToCartSuccess(productName) {
        this.showToast(`${productName} has been added.`, 'success');
    }

    showError(message) {
        this.showToast(message, 'error');
    }
}