# E-Ticaret Projesi

Modern, ölçeklenebilir bir E-Ticaret platformu (MVP) - Monorepo yapısında.

## Proje Yapısı

```
E-ticaret/
├── client/          # Next.js 14+ Frontend (App Router)
└── server/          # NestJS Backend API
```

## Teknoloji Yığını

### Backend (Server)
- **Framework**: NestJS (Node.js)
- **Dil**: TypeScript
- **Veritabanı**: MongoDB
- **ORM**: Prisma (MongoDB provider)
- **Özellikler**:
  - JWT Authentication
  - Products CRUD
  - Swagger/OpenAPI dokümantasyonu

### Frontend (Client)
- **Framework**: Next.js 14+ (App Router)
- **Dil**: TypeScript
- **Stil**: Tailwind CSS
- **UI Kütüphanesi**: shadcn/ui
- **State Yönetimi**: Zustand (Sepet yönetimi)
- **HTTP Client**: Axios

## Kurulum

### Ön Gereksinimler
- Node.js 18+ 
- MongoDB (yerel veya MongoDB Atlas)
- npm veya yarn

### Backend Kurulumu

1. Server klasörüne gidin:
```bash
cd server
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. `.env` dosyası oluşturun:
```bash
DATABASE_URL="mongodb://localhost:27017/e-ticaret?retryWrites=true&w=majority"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production"
JWT_EXPIRES_IN="7d"
PORT=3001
```

4. Prisma Client'ı generate edin:
```bash
npm run prisma:generate
```

5. MongoDB'yi başlatın ve Prisma migration'ı çalıştırın:
```bash
npm run prisma:migrate
```

6. Development server'ı başlatın:
```bash
npm run start:dev
```

Backend API: http://localhost:3001
Swagger Docs: http://localhost:3001/api

### Frontend Kurulumu

1. Client klasörüne gidin:
```bash
cd client
```

2. Bağımlılıkları yükleyin:
```bash
npm install
```

3. `.env.local` dosyası oluşturun:
```bash
NEXT_PUBLIC_API_URL=http://localhost:3001
```

4. Development server'ı başlatın:
```bash
npm run dev
```

Frontend: http://localhost:3000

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

## Özellikler

### Backend
- ✅ JWT tabanlı authentication
- ✅ User ve Product modelleri (Prisma)
- ✅ CRUD operasyonları
- ✅ Swagger/OpenAPI dokümantasyonu
- ✅ Validation (class-validator)
- ✅ CORS yapılandırması

### Frontend
- ✅ Responsive ürün listesi (Grid layout)
- ✅ Sepet yönetimi (Zustand)
- ✅ Modern UI (shadcn/ui)
- ✅ API Service katmanı
- ✅ Server/Client Components ayrımı
- ✅ TypeScript tip güvenliği

## Geliştirme

### Backend Scripts
```bash
npm run start:dev    # Development mode
npm run build        # Production build
npm run start:prod   # Production mode
npm run prisma:studio # Prisma Studio (DB GUI)
```

### Frontend Scripts
```bash
npm run dev          # Development mode
npm run build        # Production build
npm run start        # Production mode
npm run lint         # ESLint
```

## Notlar

- MongoDB'nin çalıştığından emin olun
- Backend ve Frontend'i ayrı terminal pencerelerinde çalıştırın
- JWT_SECRET'ı production'da mutlaka değiştirin
- CORS ayarları frontend URL'ine göre yapılandırılmıştır (localhost:3000)

## Lisans

MIT
