export class Cart {
    constructor() {
        this.items = new Map();
    }

    addItem(product, quantity = 1) {
        if (this.items.has(product.id)) {
            const currentQuantity = this.items.get(product.id).quantity;
            this.items.get(product.id).quantity = currentQuantity + quantity;
        } else {
            this.items.set(product.id, {
                product,
                quantity
            });
        }
    }

    removeItem(productId) {
        this.items.delete(productId);
    }

    updateQuantity(productId, quantity) {
        if (this.items.has(productId)) {
            if (quantity <= 0) {
                this.removeItem(productId);
            } else {
                this.items.get(productId).quantity = quantity;
            }
        }
    }

    getItems() {
        return Array.from(this.items.values());
    }

    getTotalItems() {
        return Array.from(this.items.values()).reduce((total, item) => total + item.quantity, 0);
    }

    getTotalPrice() {
        return Array.from(this.items.values()).reduce(
            (total, item) => total + (item.product.price * item.quantity),
            0
        );
    }

    clear() {
        this.items.clear();
    }

    isEmpty() {
        return this.items.size === 0;
    }
}