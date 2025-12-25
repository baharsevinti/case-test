import { ProductRepository } from '../../domain/repositories/ProductRepository.js';

export class ProductRepositoryImpl extends ProductRepository {
    constructor(localDataSource, remoteDataSource) {
        super();
        this.localDataSource = localDataSource;
        this.remoteDataSource = remoteDataSource;
        this.useRemote = false;
    }

    setDataSource(useRemote = false) {
        this.useRemote = useRemote;
    }

    get dataSource() {
        return this.useRemote ? this.remoteDataSource : this.localDataSource;
    }

    async getAllProducts() {
        try {
            return await this.dataSource.getAllProducts();
        } catch (error) {
            if (this.useRemote) {
                console.log('Remote data source failed, falling back to local');
                return await this.localDataSource.getAllProducts();
            }
            throw error;
        }
    }

    async getProductById(id) {
        try {
            return await this.dataSource.getProductById(id);
        } catch (error) {
            if (this.useRemote) {
                console.log('Remote data source failed, falling back to local');
                return await this.localDataSource.getProductById(id);
            }
            throw error;
        }
    }

    async getProductsByCategory(category) {
        try {
            return await this.dataSource.getProductsByCategory(category);
        } catch (error) {
            if (this.useRemote) {
                console.log('Remote data source failed, falling back to local');
                return await this.localDataSource.getProductsByCategory(category);
            }
            throw error;
        }
    }

    async getCategories() {
        try {
            return await this.dataSource.getCategories();
        } catch (error) {
            if (this.useRemote) {
                console.log('Remote data source failed, falling back to local');
                return await this.localDataSource.getCategories();
            }
            throw error;
        }
    }
}