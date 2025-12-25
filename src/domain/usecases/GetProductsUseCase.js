export class GetProductsUseCase {
    constructor(productRepository) {
        this.productRepository = productRepository;
    }

    async execute({ category = null, page = 1, limit = 8 } = {}) {
        try {
            let products;
            
            if (category && category !== 'all') {
                products = await this.productRepository.getProductsByCategory(category);
            } else {
                products = await this.productRepository.getAllProducts();
            }

            const startIndex = (page - 1) * limit;
            const endIndex = startIndex + limit;
            const paginatedProducts = products.slice(startIndex, endIndex);

            return {
                products: paginatedProducts,
                totalProducts: products.length,
                currentPage: page,
                totalPages: Math.ceil(products.length / limit),
                hasMore: endIndex < products.length
            };
        } catch (error) {
            throw new Error(`Failed to get products: ${error.message}`);
        }
    }
}