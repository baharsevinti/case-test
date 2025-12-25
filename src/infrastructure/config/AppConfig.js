export const AppConfig = {
    app: {
        name: 'Lumina Store',
        version: '1.0.0',
        environment: 'production'
    },
    api: {
        useRemoteData: false,
        baseUrl: 'https://fakestoreapi.com',
        timeout: 5000
    },
    ui: {
        productsPerPage: 8,
        toastDuration: 3000,
        animationDuration: 300
    },
    storage: {
        cartKey: 'lumina_cart',
        favoritesKey: 'lumina_favorites',
        settingsKey: 'lumina_settings'
    }
};