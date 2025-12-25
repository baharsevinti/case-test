import { DIContainer } from './infrastructure/config/DIContainer.js';
import { AppConfig } from './infrastructure/config/AppConfig.js';

// Data Sources
import { ProductLocalDataSource } from './data/datasources/ProductLocalDataSource.js';
import { ProductRemoteDataSource } from './data/datasources/ProductRemoteDataSource.js';

// Repositories
import { ProductRepositoryImpl } from './data/repositories/ProductRepositoryImpl.js';
import { CartRepositoryImpl } from './data/repositories/CartRepositoryImpl.js';

// Use Cases
import { GetProductsUseCase } from './domain/usecases/GetProductsUseCase.js';
import { AddToCartUseCase } from './domain/usecases/AddToCartUseCase.js';
import { GetCartUseCase } from './domain/usecases/GetCartUseCase.js';

// Views
import { ProductView } from './presentation/views/ProductView.js';
import { CartView } from './presentation/views/CartView.js';

// Controllers
import { ProductController } from './presentation/controllers/ProductController.js';
import { CartController } from './presentation/controllers/CartController.js';

export class Application {
    constructor() {
        this.container = new DIContainer();
        this.setupDependencies();
    }

    setupDependencies() {
        // Data Sources
        this.container.register('productLocalDataSource', () => 
            new ProductLocalDataSource(), { singleton: true }
        );

        this.container.register('productRemoteDataSource', () => 
            new ProductRemoteDataSource(), { singleton: true }
        );

        // Repositories
        this.container.register('productRepository', (container) => {
            const localDataSource = container.resolve('productLocalDataSource');
            const remoteDataSource = container.resolve('productRemoteDataSource');
            const repository = new ProductRepositoryImpl(localDataSource, remoteDataSource);
            repository.setDataSource(AppConfig.api.useRemoteData);
            return repository;
        }, { singleton: true });

        this.container.register('cartRepository', () => 
            new CartRepositoryImpl(), { singleton: true }
        );

        // Use Cases
        this.container.register('getProductsUseCase', (container) => 
            new GetProductsUseCase(container.resolve('productRepository'))
        );

        this.container.register('addToCartUseCase', (container) => 
            new AddToCartUseCase(
                container.resolve('cartRepository'),
                container.resolve('productRepository')
            )
        );

        this.container.register('getCartUseCase', (container) => 
            new GetCartUseCase(container.resolve('cartRepository'))
        );

        // Views
        this.container.register('productView', () => 
            new ProductView(), { singleton: true }
        );

        this.container.register('cartView', () => 
            new CartView(), { singleton: true }
        );

        // Controllers
        this.container.register('productController', (container) => 
            new ProductController(
                container.resolve('getProductsUseCase'),
                container.resolve('productView')
            ), { singleton: true }
        );

        this.container.register('cartController', (container) => 
            new CartController(
                container.resolve('addToCartUseCase'),
                container.resolve('getCartUseCase'),
                container.resolve('productView'),
                container.resolve('cartView')
            ), { singleton: true }
        );
    }

    async start() {
        try {
            console.log('Starting Lumina Store Application...');
            
            // Initialize controllers
            const productController = this.container.resolve('productController');
            const cartController = this.container.resolve('cartController');

            await Promise.all([
                productController.init(),
                cartController.init()
            ]);

            console.log('Application started successfully');
        } catch (error) {
            console.error('Failed to start application:', error);
        }
    }
}

// Start the application when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    const app = new Application();
    app.start();
});