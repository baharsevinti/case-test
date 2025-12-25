export class Product {
    constructor({
        id,
        name,
        description,
        price,
        originalPrice,
        category,
        image,
        badge
    }) {
        this.id = id;
        this.name = name;
        this.description = description;
        this.price = price;
        this.originalPrice = originalPrice;
        this.category = category;
        this.image = image;
        this.badge = badge;
    }

    get discountPercentage() {
        if (!this.originalPrice) return 0;
        return Math.round(((this.originalPrice - this.price) / this.originalPrice) * 100);
    }

    get hasDiscount() {
        return this.originalPrice && this.originalPrice > this.price;
    }

    toJSON() {
        return {
            id: this.id,
            name: this.name,
            description: this.description,
            price: this.price,
            originalPrice: this.originalPrice,
            category: this.category,
            image: this.image,
            badge: this.badge
        };
    }
}