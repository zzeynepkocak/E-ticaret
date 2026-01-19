# Kurulum Talimatları

Bu doküman, E-Ticaret projesinin adım adım kurulumunu açıklar.

## 1. Ön Gereksinimler

Aşağıdaki yazılımların sisteminizde yüklü olması gerekir:

- **Node.js** (v18 veya üzeri): [İndir](https://nodejs.org/)
- **MongoDB** (v6 veya üzeri): [İndir](https://www.mongodb.com/try/download/community)
  - Alternatif: MongoDB Atlas (cloud) kullanabilirsiniz

## 2. MongoDB Kurulumu

### Yerel MongoDB

1. MongoDB'yi indirip kurun
2. MongoDB servisini başlatın:
   ```bash
   # Windows
   net start MongoDB
   
   # macOS/Linux
   sudo systemctl start mongod
   ```

### MongoDB Atlas (Cloud)

1. [MongoDB Atlas](https://www.mongodb.com/cloud/atlas) hesabı oluşturun
2. Yeni bir cluster oluşturun
3. Database Access'te bir kullanıcı oluşturun
4. Network Access'te IP adresinizi ekleyin (veya 0.0.0.0/0 tüm IP'lere izin verir)
5. Connection string'i kopyalayın

## 3. Backend Kurulumu

### Adım 1: Klasöre Geçin
```bash
cd server
```

### Adım 2: Bağımlılıkları Yükleyin
```bash
npm install
```

### Adım 3: Environment Dosyası Oluşturun

`server` klasöründe `.env` dosyası oluşturun:

```env
DATABASE_URL="mongodb://localhost:27017/e-ticaret?retryWrites=true&w=majority"
JWT_SECRET="your-super-secret-jwt-key-change-this-in-production-min-32-chars"
JWT_EXPIRES_IN="7d"
PORT=3001
```

**Not**: MongoDB Atlas kullanıyorsanız, `DATABASE_URL` değerini Atlas connection string'inizle değiştirin.

### Adım 4: Prisma Client'ı Generate Edin
```bash
npm run prisma:generate
```

### Adım 5: Veritabanı Migration'ı Çalıştırın
```bash
npm run prisma:migrate
```

Bu komut:
- Veritabanı bağlantısını test eder
- User ve Product modellerini oluşturur
- Gerekli collection'ları hazırlar

### Adım 6: Backend'i Başlatın
```bash
npm run start:dev
```

Backend başarıyla çalışıyorsa:
- API: http://localhost:3001
- Swagger Docs: http://localhost:3001/api

## 4. Frontend Kurulumu

### Adım 1: Klasöre Geçin
```bash
cd client
```

### Adım 2: Bağımlılıkları Yükleyin
```bash
npm install
```

### Adım 3: Environment Dosyası Oluşturun

`client` klasöründe `.env.local` dosyası oluşturun:

```env
NEXT_PUBLIC_API_URL=http://localhost:3001
```

### Adım 4: Frontend'i Başlatın
```bash
npm run dev
```

Frontend başarıyla çalışıyorsa:
- Uygulama: http://localhost:3000

## 5. Test Etme

### Backend Testi

1. Swagger dokümantasyonunu açın: http://localhost:3001/api
2. `/auth/register` endpoint'ini kullanarak bir kullanıcı oluşturun
3. `/auth/login` endpoint'ini kullanarak giriş yapın
4. `/products` endpoint'ini kullanarak ürünleri listeleyin

### Frontend Testi

1. Tarayıcıda http://localhost:3000 adresini açın
2. Ürünlerin listelendiğini kontrol edin
3. Bir ürünü sepete ekleyin
4. Sepet butonuna tıklayarak sepeti görüntüleyin

## 6. Sorun Giderme

### MongoDB Bağlantı Hatası

**Hata**: `MongoServerError: connect ECONNREFUSED`

**Çözüm**:
- MongoDB servisinin çalıştığından emin olun
- `.env` dosyasındaki `DATABASE_URL` değerini kontrol edin
- MongoDB'nin varsayılan portunda (27017) çalıştığından emin olun

### Port Zaten Kullanımda

**Hata**: `Port 3001 is already in use`

**Çözüm**:
- Port'u kullanan uygulamayı durdurun
- Veya `.env` dosyasında farklı bir port belirleyin

### Prisma Client Hatası

**Hata**: `Cannot find module '@prisma/client'`

**Çözüm**:
```bash
cd server
npm run prisma:generate
```

### Next.js Build Hatası

**Hata**: TypeScript veya import hataları

**Çözüm**:
```bash
cd client
rm -rf .next
npm run build
```

## 7. İlk Veri Ekleme (Opsiyonel)

Prisma Studio kullanarak veritabanına manuel veri ekleyebilirsiniz:

```bash
cd server
npm run prisma:studio
```

Bu komut bir web arayüzü açar (http://localhost:5555) ve veritabanınızı görselleştirmenize ve düzenlemenize olanak tanır.

## 8. Production Build

### Backend
```bash
cd server
npm run build
npm run start:prod
```

### Frontend
```bash
cd client
npm run build
npm run start
```

## Yardım

Sorun yaşıyorsanız:
1. Tüm bağımlılıkların yüklü olduğundan emin olun
2. Node.js ve MongoDB versiyonlarını kontrol edin
3. Environment dosyalarının doğru yapılandırıldığından emin olun
4. Log dosyalarını kontrol edin
