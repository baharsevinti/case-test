export class ProductController {
    constructor(getProductsUseCase, productView) {
        this.getProductsUseCase = getProductsUseCase;
        this.productView = productView;
        this.currentCategory = 'all';
        this.currentPage = 1;
        this.productsPerPage = 8;
    }

    async init() {
        this.productView.init();
        this.setupEventListeners();
        await this.loadProducts();
    }

    setupEventListeners() {
        this.productView.onFilterChange(async (category) => {
            this.currentCategory = category;
            this.currentPage = 1;
            await this.loadProducts();
        });

        this.productView.onLoadMore(async () => {
            this.currentPage++;
            await this.loadProducts(true);
        });
    }

    async loadProducts(append = false) {
        try {
            if (!append) {
                this.productView.showLoading();
            }

            const result = await this.getProductsUseCase.execute({
                category: this.currentCategory,
                page: this.currentPage,
                limit: this.productsPerPage
            });

            if (result.products.length === 0 && !append) {
                this.productView.showEmpty();
                this.productView.hideLoadMoreButton();
            } else {
                this.productView.renderProducts(result.products, append);
                this.productView.updateFilterButtons(this.currentCategory);

                if (result.hasMore) {
                    this.productView.showLoadMoreButton();
                } else {
                    this.productView.hideLoadMoreButton();
                }
            }
        } catch (error) {
            console.error('Error loading products:', error);
            this.productView.showError(error.message);
            this.productView.hideLoadMoreButton();
        }
    }
}