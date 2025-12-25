import { Product } from '../../domain/entities/Product.js';

export class ProductLocalDataSource {
    constructor() {
        this.products = [
            {
                id: 1,
                name: "Sony WH-1000XM4",
                description: "Industry-leading noise canceling with Dual Noise Sensor technology.",
                price: 348.00,
                originalPrice: null,
                category: "electronics",
                badge: null,
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=500&fit=crop&q=80"
            },
            {
                id: 2,
                name: "Lumina Watch Series 5",
                description: "Advanced health monitoring and fitness tracking.",
                price: 299.00,
                originalPrice: 399.00,
                category: "wearables",
                badge: "sale",
                image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=500&fit=crop&q=80"
            },
            {
                id: 3,
                name: "Nike Air Max 270",
                description: "Legendary comfort and style with a bold look.",
                price: 150.00,
                originalPrice: null,
                category: "footwear",
                badge: null,
                image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=400&h=500&fit=crop&q=80"
            },
            {
                id: 4,
                name: "Polaroid Now+",
                description: "Analog instant camera with creative tools.",
                price: 119.00,
                originalPrice: null,
                category: "photography",
                badge: null,
                image: "https://images.unsplash.com/photo-1526170375885-4d8ecf77b99f?w=400&h=500&fit=crop&q=80"
            },
            {
                id: 5,
                name: "Leather Messenger Bag",
                description: "Premium genuine leather with laptop compartment.",
                price: 89.50,
                originalPrice: null,
                category: "accessories",
                badge: null,
                image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=400&h=500&fit=crop&q=80"
            },
            {
                id: 6,
                name: "Aluminum Headphone Stand",
                description: "Minimalist stand to keep your desk organized.",
                price: 35.00,
                originalPrice: null,
                category: "accessories",
                badge: null,
                image: "https://images.unsplash.com/photo-1625948515291-69613efd103f?w=400&h=500&fit=crop&q=80"
            },
            {
                id: 7,
                name: "Ultraboost Light",
                description: "Lightest Boost ever with even more energy return.",
                price: 190.00,
                originalPrice: null,
                category: "footwear",
                badge: "new",
                image: "https://images.unsplash.com/photo-1595950653106-6c9ebd614d3a?w=400&h=500&fit=crop&q=80"
            },
            {
                id: 8,
                name: "Apple Watch Ultra",
                description: "Rugged and capable, built for endurance.",
                price: 799.00,
                originalPrice: null,
                category: "wearables",
                badge: null,
                image: "https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=400&h=500&fit=crop&q=80"
            },
            {
                id: 9,
                name: "Bose QuietComfort 45",
                description: "Premium noise cancelling headphones with exceptional comfort.",
                price: 329.00,
                originalPrice: null,
                category: "electronics",
                badge: null,
                image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=500&fit=crop&q=80"
            },
            {
                id: 10,
                name: "Canon EOS R6",
                description: "Full-frame mirrorless camera for professionals.",
                price: 2499.00,
                originalPrice: 2799.00,
                category: "photography",
                badge: "sale",
                image: "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=400&h=500&fit=crop&q=80"
            },
            {
                id: 11,
                name: "Smart Fitness Tracker",
                description: "Track your health and fitness goals with precision.",
                price: 149.99,
                originalPrice: null,
                category: "wearables",
                badge: "new",
                image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400&h=500&fit=crop&q=80"
            },
            {
                id: 12,
                name: "Leather Wallet",
                description: "Handcrafted genuine leather wallet with RFID protection.",
                price: 59.99,
                originalPrice: null,
                category: "accessories",
                badge: null,
                image: "https://images.unsplash.com/photo-1627123424574-724758594e93?w=400&h=500&fit=crop&q=80"
            }
        ];
    }

    async getAllProducts() {
        return this.products.map(data => new Product(data));
    }

    async getProductById(id) {
        const productData = this.products.find(p => p.id === id);
        return productData ? new Product(productData) : null;
    }

    async getProductsByCategory(category) {
        return this.products
            .filter(p => p.category === category)
            .map(data => new Product(data));
    }

    async getCategories() {
        const categories = [...new Set(this.products.map(p => p.category))];
        return categories;
    }
}