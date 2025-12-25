import { CartRepository } from '../../domain/repositories/CartRepository.js';
import { Cart } from '../../domain/entities/Cart.js';
import { Product } from '../../domain/entities/Product.js';

export class CartRepositoryImpl extends CartRepository {
    constructor() {
        super();
        this.storageKey = 'lumina_cart';
    }

    async saveCart(cart) {
        try {
            const cartData = {
                items: Array.from(cart.items.entries()).map(([id, item]) => ({
                    productId: id,
                    product: item.product.toJSON(),
                    quantity: item.quantity
                }))
            };
            localStorage.setItem(this.storageKey, JSON.stringify(cartData));
        } catch (error) {
            console.error('Error saving cart:', error);
            throw new Error('Failed to save cart');
        }
    }

    async getCart() {
        try {
            const cartData = localStorage.getItem(this.storageKey);
            const cart = new Cart();
            
            if (cartData) {
                const parsed = JSON.parse(cartData);
                parsed.items.forEach(item => {
                    const product = new Product(item.product);
                    cart.items.set(item.productId, {
                        product,
                        quantity: item.quantity
                    });
                });
            }
            
            return cart;
        } catch (error) {
            console.error('Error loading cart:', error);
            return new Cart();
        }
    }

    async clearCart() {
        try {
            localStorage.removeItem(this.storageKey);
        } catch (error) {
            console.error('Error clearing cart:', error);
            throw new Error('Failed to clear cart');
        }
    }
}