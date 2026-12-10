# FATİH HAMMADİYE — başlangıç web sitesi

Bu proje Vite + React + Supabase kullanır. Türkçe/Arapça arayüz, ürün listeleme, yönetici girişi, ürün ekleme/düzenleme/silme ve `product-images` Storage bucket'ına görsel yükleme içerir.

## 1) Supabase bağlantısı

1. Bu klasörde `.env.example` dosyasını `.env.local` adıyla kopyalayın.
2. `VITE_SUPABASE_URL` değerine Supabase **Project URL** girin. Örnek: `https://proje-id.supabase.co` (sonunda `/rest/v1/` olmamalı).
3. `VITE_SUPABASE_ANON_KEY` değerine `sb_publishable_...` ile başlayan Publishable key'i girin.
4. `service_role` veya `sb_secret_...` anahtarını hiçbir zaman bu projeye koymayın.

## 2) Gerekli Supabase hazırlığı

Daha önce oluşturulan `products`, `categories`, `admin_users` tabloları ve RLS politikaları kullanılmaktadır. `product-images` bucket'ı mevcut ve public olmalıdır; yükleme/silme politikaları yalnızca `admin_users` içindeki oturum açmış yöneticilere izin vermelidir.

- `products` ve `categories` için anon/authenticated SELECT politikaları açık olmalı.
- Ürün/kategori INSERT, UPDATE, DELETE politikaları sadece `admin_users` kaydı bulunan `auth.uid()` kullanıcısına izin vermeli.
- Storage INSERT/UPDATE/DELETE politikaları sadece yöneticiye izin vermeli.
- Yönetici kullanıcısı Supabase Authentication'da oluşturulmuş ve `admin_users` tablosuna eklenmiş olmalı.

**Önemli:** Admin panelindeki giriş, Supabase Auth ile yapılır; panel ayrıca `admin_users` tablosunda kullanıcı kaydını kontrol eder. Secret/service role anahtarı tarayıcıya konmaz.

## 3) Yerelde çalıştırma

Node.js 20+ kurulu olmalı. Terminalde:

```bash
npm install
npm run dev
```

Vite'ın gösterdiği yerel adresi tarayıcıda açın.

## 4) Ücretsiz Vercel yayınlama

1. Projeyi GitHub'a yükleyin.
2. Vercel'de **Add New → Project** ile GitHub deposunu içe aktarın.
3. Framework: Vite; Build command: `npm run build`; Output directory: `dist`.
4. Vercel Project Settings → Environment Variables bölümünde `VITE_SUPABASE_URL` ve `VITE_SUPABASE_ANON_KEY` ekleyin.
5. Deploy edin. Vercel ücretsiz planının limitleri ve koşulları değişebilir.

## Şu an kapsam dışında

Bu ilk sürüm ürün kataloğu ve yönetim panelidir. Müşteri hesabı, sepetten sipariş oluşturma, çevrimiçi ödeme, sipariş takibi, kategori yönetim ekranı, otomatik döviz kuru ve sipariş bildirimleri henüz eklenmedi. Sipariş/ödeme sistemini açmadan önce `orders`, `order_items` ve `profiles` için kullanıcı sahipliğine dayalı RLS politikaları ve sunucu tarafında güvenli ödeme doğrulaması kurulmalıdır. Gerçek ödeme hesabı ve ticari işlemler için işletme sahibinin/yasal yetkilinin desteği gerekir.
