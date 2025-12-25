import { Product } from '../../domain/entities/Product.js';

export class ProductRemoteDataSource {
    constructor() {
        this.baseUrl = 'https://fakestoreapi.com';
    }

    async getAllProducts() {
        try {
            const response = await fetch(`${this.baseUrl}/products`);
            if (!response.ok) {
                throw new Error('Failed to fetch products');
            }
            
            const data = await response.json();
            return data.slice(0, 12).map((item, index) => this.mapToProduct(item, index));
        } catch (error) {
            console.error('Error fetching products:', error);
            throw error;
        }
    }

    async getProductById(id) {
        try {
            const response = await fetch(`${this.baseUrl}/products/${id}`);
            if (!response.ok) {
                throw new Error('Product not found');
            }
            
            const data = await response.json();
            return this.mapToProduct(data, 0);
        } catch (error) {
            console.error('Error fetching product:', error);
            throw error;
        }
    }

    async getProductsByCategory(category) {
        const allProducts = await this.getAllProducts();
        return allProducts.filter(product => product.category === category);
    }

    async getCategories() {
        return ['electronics', 'wearables', 'accessories', 'footwear', 'photography'];
    }

    mapToProduct(apiProduct, index) {
        const categories = ['electronics', 'wearables', 'accessories', 'footwear', 'photography'];
        const badges = [null, 'sale', 'new', null];
        
        return new Product({
            id: apiProduct.id,
            name: apiProduct.title.length > 30 ? apiProduct.title.substring(0, 30) + '...' : apiProduct.title,
            description: apiProduct.description.length > 60 ? apiProduct.description.substring(0, 60) + '...' : apiProduct.description,
            price: apiProduct.price * 10,
            originalPrice: badges[index % badges.length] === 'sale' ? apiProduct.price * 12 : null,
            category: categories[index % categories.length],
            badge: badges[index % badges.length],
            image: apiProduct.image
        });
    }
}