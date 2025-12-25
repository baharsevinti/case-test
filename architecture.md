# Clean Architecture - Lumina Store

Bu proje Clean Architecture prensiplerine uygun olarak yapılandırılmıştır.

## 📁 Proje Yapısı

```
src/
├── domain/                 # İş mantığı katmanı (Business Logic)
│   ├── entities/          # İş varlıkları
│   │   ├── Product.js
│   │   └── Cart.js
│   ├── repositories/      # Repository arayüzleri
│   │   ├── ProductRepository.js
│   │   └── CartRepository.js
│   └── usecases/          # Use case'ler (İş kuralları)
│       ├── GetProductsUseCase.js
│       ├── AddToCartUseCase.js
│       └── GetCartUseCase.js
│
├── data/                   # Veri katmanı
│   ├── datasources/       # Veri kaynakları
│   │   ├── ProductLocalDataSource.js
│   │   └── ProductRemoteDataSource.js
│   └── repositories/      # Repository implementasyonları
│       ├── ProductRepositoryImpl.js
│       └── CartRepositoryImpl.js
│
├── presentation/           # Sunum katmanı
│   ├── views/             # UI bileşenleri
│   │   ├── ProductView.js
│   │   └── CartView.js
│   └── controllers/       # Controller'lar
│       ├── ProductController.js
│       └── CartController.js
│
├── infrastructure/         # Altyapı katmanı
│   ├── config/            # Konfigürasyon
│   │   ├── DIContainer.js
│   │   └── AppConfig.js
│   └── services/          # Dış servisler
│       └── NotificationService.js
│
└── app.js                  # Uygulama giriş noktası
```

## 🏗️ Mimari Katmanlar

### 1. Domain Layer (İş Mantığı Katmanı)
- **Entities**: Uygulamanın temel iş varlıkları (Product, Cart)
- **Repositories**: Veri erişim arayüzleri (soyut)
- **Use Cases**: İş kuralları ve uygulama mantığı

### 2. Data Layer (Veri Katmanı)
- **Data Sources**: Gerçek veri kaynaklarına erişim (Local, Remote)
- **Repository Implementations**: Repository arayüzlerinin concrete implementasyonları

### 3. Presentation Layer (Sunum Katmanı)
- **Views**: UI bileşenleri ve DOM manipülasyonu
- **Controllers**: View ve Use Case'ler arasındaki koordinasyon

### 4. Infrastructure Layer (Altyapı Katmanı)
- **Config**: Uygulama konfigürasyonu ve DI container
- **Services**: Dış servisler ve yardımcı sınıflar

## 🔄 Bağımlılık Kuralları

Clean Architecture'da bağımlılıklar içten dışa doğru akar:

```
Domain ← Data ← Presentation
         ↑          ↑
         Infrastructure
```

- Domain katmanı hiçbir şeye bağımlı değildir
- Data katmanı sadece Domain'e bağımlıdır
- Presentation katmanı Domain'e bağımlıdır
- Infrastructure tüm katmanlara servis sağlayabilir

## 💉 Dependency Injection

Proje, manuel bir DI Container kullanarak bağımlılık enjeksiyonu yapar:

```javascript
// Örnek kayıt
container.register('productRepository', (container) => {
    const localDataSource = container.resolve('productLocalDataSource');
    const remoteDataSource = container.resolve('productRemoteDataSource');
    return new ProductRepositoryImpl(localDataSource, remoteDataSource);
}, { singleton: true });
```

## 🚀 Avantajları

1. **Test Edilebilirlik**: Her katman bağımsız test edilebilir
2. **Sürdürülebilirlik**: Değişiklikler izole edilir
3. **Esneklik**: Veri kaynakları kolayca değiştirilebilir
4. **Temiz Kod**: Sorumluluklar net bir şekilde ayrılmış
5. **Ölçeklenebilirlik**: Yeni özellikler kolayca eklenebilir

## 🔧 Kullanım

```javascript
// Uygulama başlatma
const app = new Application();
await app.start();
```

Uygulama otomatik olarak tüm bağımlılıkları çözer ve controller'ları başlatır.