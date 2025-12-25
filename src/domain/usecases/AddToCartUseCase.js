export class AddToCartUseCase {
    constructor(cartRepository, productRepository) {
        this.cartRepository = cartRepository;
        this.productRepository = productRepository;
    }

    async execute(productId, quantity = 1) {
        try {
            const product = await this.productRepository.getProductById(productId);
            if (!product) {
                throw new Error('Product not found');
            }

            const cart = await this.cartRepository.getCart();
            cart.addItem(product, quantity);
            await this.cartRepository.saveCart(cart);

            return {
                success: true,
                product: product,
                totalItems: cart.getTotalItems()
            };
        } catch (error) {
            throw new Error(`Failed to add product to cart: ${error.message}`);
        }
    }
}