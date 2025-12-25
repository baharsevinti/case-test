export class GetCartUseCase {
    constructor(cartRepository) {
        this.cartRepository = cartRepository;
    }

    async execute() {
        try {
            const cart = await this.cartRepository.getCart();
            return {
                items: cart.getItems(),
                totalItems: cart.getTotalItems(),
                totalPrice: cart.getTotalPrice(),
                isEmpty: cart.isEmpty()
            };
        } catch (error) {
            throw new Error(`Failed to get cart: ${error.message}`);
        }
    }
}