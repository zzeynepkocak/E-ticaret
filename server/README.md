# E-Ticaret Backend API

NestJS tabanlı REST API servisi.

## Kurulum

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. `.env` dosyası oluşturun:
```bash
DATABASE_URL="mongodb://localhost:27017/e-ticaret?retryWrites=true&w=majority"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"
PORT=3001
```

3. Prisma Client'ı generate edin:
```bash
npm run prisma:generate
```

4. MongoDB'yi başlatın ve Prisma migration'ı çalıştırın:
```bash
npm run prisma:migrate
```

5. Development server'ı başlatın:
```bash
npm run start:dev
```

API dokümantasyonu: http://localhost:3001/api

## API Endpoints

### Auth
- `POST /auth/register` - Kullanıcı kaydı
- `POST /auth/login` - Kullanıcı girişi

### Products
- `GET /products` - Tüm ürünleri listele
- `GET /products/:id` - Ürün detayı
- `POST /products` - Yeni ürün oluştur (Auth gerekli)
- `PATCH /products/:id` - Ürün güncelle (Auth gerekli)
- `DELETE /products/:id` - Ürün sil (Auth gerekli)
