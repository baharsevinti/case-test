export class CartController {
    constructor(addToCartUseCase, getCartUseCase, productView, cartView) {
        this.addToCartUseCase = addToCartUseCase;
        this.getCartUseCase = getCartUseCase;
        this.productView = productView;
        this.cartView = cartView;
    }

    async init() {
        this.cartView.init();
        await this.updateCartDisplay();
        this.setupEventListeners();
    }

    setupEventListeners() {
        this.productView.onAddToCart(async (productId, productName) => {
            await this.addToCart(productId, productName);
        });

        this.productView.onToggleFavorite((productId) => {
            console.log(`Toggled favorite for product ${productId}`);
        });
    }

    async addToCart(productId, productName) {
        try {
            const result = await this.addToCartUseCase.execute(productId);
            this.cartView.updateCartCount(result.totalItems);
            this.cartView.showAddToCartSuccess(productName);
        } catch (error) {
            console.error('Error adding to cart:', error);
            this.cartView.showError(error.message);
        }
    }

    async updateCartDisplay() {
        try {
            const cart = await this.getCartUseCase.execute();
            this.cartView.updateCartCount(cart.totalItems);
        } catch (error) {
            console.error('Error updating cart display:', error);
            this.cartView.updateCartCount(0);
        }
    }
}