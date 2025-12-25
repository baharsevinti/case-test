export class DIContainer {
    constructor() {
        this.services = new Map();
        this.singletons = new Map();
    }

    register(name, factory, options = {}) {
        this.services.set(name, {
            factory,
            singleton: options.singleton || false
        });
    }

    resolve(name) {
        const service = this.services.get(name);
        
        if (!service) {
            throw new Error(`Service ${name} not found`);
        }

        if (service.singleton) {
            if (!this.singletons.has(name)) {
                this.singletons.set(name, service.factory(this));
            }
            return this.singletons.get(name);
        }

        return service.factory(this);
    }

    resolveAll() {
        const resolved = {};
        for (const [name] of this.services) {
            resolved[name] = this.resolve(name);
        }
        return resolved;
    }
}