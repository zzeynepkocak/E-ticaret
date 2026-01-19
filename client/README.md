# E-Ticaret Frontend

Next.js 14+ (App Router) tabanlı modern frontend uygulaması.

## Kurulum

1. Bağımlılıkları yükleyin:
```bash
npm install
```

2. `.env.local` dosyası oluşturun:
```bash
NEXT_PUBLIC_API_URL=http://localhost:3001
```

3. Development server'ı başlatın:
```bash
npm run dev
```

Uygulama http://localhost:3000 adresinde çalışacaktır.

## Özellikler

- **Next.js 14+** App Router yapısı
- **TypeScript** tip güvenliği
- **Tailwind CSS** stil sistemi
- **shadcn/ui** bileşen kütüphanesi
- **Zustand** state yönetimi (sepet)
- **Axios** API iletişimi
- Responsive tasarım

## Klasör Yapısı

```
client/
├── app/              # Next.js App Router
├── components/       # React bileşenleri
│   ├── ui/          # shadcn/ui bileşenleri
│   ├── product-grid.tsx
│   ├── product-card.tsx
│   └── cart.tsx
├── lib/             # Yardımcı fonksiyonlar
│   ├── utils.ts
│   └── api.ts       # API servis katmanı
└── store/           # Zustand store'ları
    └── cart-store.ts
```
