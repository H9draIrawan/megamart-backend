# Megamart — Backend

> Backend Megamart adalah API yang menyediakan layanan operasional eccomerce, termasuk pengelolaan data dan integrasi payment gateway melalui Midtrans.

## Daftar Isi

- [Megamart — Backend](#megamart--backend)
  - [Daftar Isi](#daftar-isi)
  - [Tentang Proyek](#tentang-proyek)
  - [Teknologi](#teknologi)
  - [Persyaratan](#persyaratan)
  - [Instalasi dan Menjalankan](#instalasi-dan-menjalankan)
  - [Konfigurasi](#konfigurasi)
  - [Struktur Proyek](#struktur-proyek)
  - [API](#api)
  - [Deployment](#deployment)

## Tentang Proyek

Megamart Backend adalah layanan API untuk mendukung operasional aplikasi e-commerce Megamart. Layanan ini menyediakan pengelolaan data aplikasi dan integrasi pembayaran melalui Midtrans. API digunakan oleh clien Megamart untuk berkomunikasi dengan server; MongoDB digunakan sebagai database dan Redis sebagai cache.

## Teknologi

- Programming language: TypeScript
- Runtime environment : Node js
- Framework: Express js
- Database: MongoDB
- Cache : Redis
- Payment gateway: Midtrans

## Persyaratan

- Node : v26.13+
- MongoDB : 2.10+

## Instalasi dan Menjalankan

1. Clone repository:

   ```bash
   git clone https://github.com/H9draIrawan/megamart-backend.git
   cd megamart-backend
   ```

2. Pasang dependensi:

   ```bash
   npm install
   ```

3. Siapkan konfigurasi sesuai bagian [Konfigurasi](#konfigurasi).

4. Jalankan aplikasi:

   ```bash
   npm run dev
   ```

## Konfigurasi

Salin file contoh environment, lalu sesuaikan nilainya:

```bash
cp .env.example .env
```

| Variabel       | Wajib | Deskripsi                           |
| -------------- | ----- | ----------------------------------- |
| `PORT`         | Ya    | Port server                         |
| `CORS_ORIGIN`  | Ya    | URL yang diijinkan                  |
| `DATABASE_URL` | Ya    | URL koneksi MongoDB                 |
| `NODE`         | Ya    | Mode Developement / Production      |
| `REDIS_URL`    | Ya    | URL koneksi Redis                   |
| `SMTP_HOST`    | Ya    | Konfigurasi Gmail                   |
| `SMTP_PORT`    | Ya    | Konfigurasi Port Gmail              |
| `SMTP_SECURE`  | Ya    | Konfigurasi Keamanan                |
| `SMTP_USER`    | Ya    | Konfigurasi User Gmail              |
| `SMTP_PASS`    | Ya    | Konfigurasi User Password           |
| `SERVER_KEY`   | Ya    | Server key untuk integrasi Midtrans |
| `CLIENT_KEY`   | Ya    | Client key untuk integrasi Midtrans |

Jangan commit file `.env` atau rahasia ke repository.

## Struktur Proyek

```text
.
├── public/              # Storage Image
│   ├── avatar/          # Image Avatar
│   └── product/         # Image Product
├── src/                 # Kode aplikasi
│   ├── config/          # Konfigurasi aplikasi dan koneksi layanan
│   ├── controllers/     # Menangani request dan mengirim response
│   ├── middlewares/     # Pemrosesan request, autentikasi, dan otorisasi
│   ├── models/          # Skema dan interaksi data dengan MongoDB
│   ├── routes/          # Definisi endpoint dan penghubung ke controller
│   ├── services/        # Logika bisnis dan integrasi layanan eksternal
│   ├── utils/           # Fungsi bantu yang digunakan lintas modul
│   ├── validators/      # Validasi data input dari request
│   └── index.ts
├── tests/               # Pengujian
└── .env.example         # Konfigurasi
```

Sesuaikan struktur di atas dengan repository.

## API

Base URL: `http://localhost:[PORT]`

| Method   | Endpoint          | Deskripsi                              |
| -------- | ----------------- | -------------------------------------- |
| `POST`   | `/auth/register`  | Registrasi akun pengguna               |
| `POST`   | `/auth/login`     | Login pengguna                         |
| `POST`   | `/auth/logout`    | Logout pengguna                        |
| `GET`    | `/users`          | Mendapatkan daftar pengguna            |
| `GET`    | `/users/:id`      | Mendapatkan detail pengguna            |
| `PATCH`  | `/users/:id`      | Memperbarui data pengguna              |
| `DELETE` | `/users/:id`      | Menghapus pengguna                     |
| `GET`    | `/products`       | Mendapatkan daftar produk              |
| `GET`    | `/products/:id`   | Mendapatkan detail produk              |
| `POST`   | `/products`       | Menambahkan produk                     |
| `PATCH`  | `/products/:id`   | Memperbarui produk                     |
| `DELETE` | `/products/:id`   | Menghapus produk                       |
| `GET`    | `/cart`           | Mendapatkan isi keranjang pengguna     |
| `POST`   | `/cart/items`     | Menambahkan produk ke keranjang        |
| `PATCH`  | `/cart/items/:id` | Memperbarui jumlah produk di keranjang |
| `DELETE` | `/cart/items/:id` | Menghapus produk dari keranjang        |
| `GET`    | `/orders`         | Mendapatkan daftar pesanan pengguna    |
| `GET`    | `/orders/:id`     | Mendapatkan detail pesanan             |
| `POST`   | `/orders`         | Membuat pesanan                        |
| `POST`   | `/payments`       | Membuat transaksi pembayaran Midtrans  |

## Deployment

1. Siapkan environment dan layanan pendukung.
2. Jalankan build: `npm run build`.
3. Jalankan migrasi database jika diperlukan.
4. Jalankan aplikasi: `npm run start`.
