# Panduan Setup Sanity untuk PT Greenfield Environment Solution

## Akses Sanity Studio di Website

Sekarang Anda bisa mengakses Sanity Studio langsung dari website dengan URL:
```
https://yourwebsite.com/studio
```

atau saat development:
```
http://localhost:3000/studio
```

## Setup Awal

### 1. Tambahkan Environment Variables

Di file `.env.local`, tambahkan:
```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
```

### 2. Deploy Schema ke Sanity (Jika Belum Ada)

Jika Anda project Sanity baru, perlu deploy schema terlebih dahulu:

```bash
# Install Sanity CLI (jika belum)
npm install -g @sanity/cli

# Login ke Sanity
sanity login

# Deploy project
sanity deploy
```

## Content Types (Schema) yang Tersedia

Berikut adalah struktur content yang bisa diatur di Sanity Studio:

### 1. **Site Configuration** (Konfigurasi Global)
- Company Name (5 bahasa)
- Tagline (5 bahasa)
- Description (5 bahasa)
- Email Kontak
- Phone Number
- Office Address
- WhatsApp Number

### 2. **Service** (Layanan)
Untuk setiap layanan (AMDAL, UKL-UPL, dll):
- Service Name (5 bahasa)
- URL Slug (otomatis)
- Short Description (5 bahasa)
- Full Content (5 bahasa, rich text)
- Icon/Image
- Features/Benefits (array, 5 bahasa)
- Display Order

### 3. **Project / Portfolio**
Untuk setiap project case study:
- Project Title (5 bahasa)
- URL Slug (otomatis)
- Description (5 bahasa)
- Full Content (5 bahasa, rich text)
- Project Image
- Client Name
- Year
- Category (5 bahasa)
- Outcomes/Results (array, 5 bahasa)

### 4. **Team Member** (Tenaga Ahli)
Untuk setiap anggota tim:
- Full Name
- Position/Title (5 bahasa)
- Biography (5 bahasa)
- Area of Expertise (array)
- Photo
- Email
- Phone
- Display Order

### 5. **Certification / Legality Document** (Legalitas)
Untuk setiap sertifikasi/dokumen:
- Certification Name (5 bahasa)
- Description (5 bahasa)
- Issued By
- Issue Date
- Expiry Date
- Certificate Number
- Document/Image
- Category (5 bahasa)
- Display Order

### 6. **Home Page**
Konten khusus untuk halaman home:
- Hero Section Title (5 bahasa)
- Hero Section Subtitle (5 bahasa)
- Hero Image
- Statistics (array dengan number & label)
- CTA Button Text (5 bahasa)

### 7. **About Page**
Konten untuk halaman Tentang Kami:
- Page Title (5 bahasa)
- Company Introduction (5 bahasa)
- Mission (5 bahasa)
- Vision (5 bahasa)
- Core Values (array dengan title & description, 5 bahasa)
- Company Image

## Cara Menggunakan Sanity Studio

### Akses Studio

1. **Development**: Buka `http://localhost:3000/studio`
2. **Production**: Buka `https://yourwebsite.com/studio`

### Membuat Content Baru

1. Klik tombol **"Create"** atau pilih tipe document dari sidebar
2. Isi semua field yang tersedia
3. **Penting**: Isi content untuk semua 5 bahasa (ID, EN, ZH, KO, JA)
4. Klik **"Publish"** untuk mempublikasikan

### Tips Editing

- **Slug Field**: Otomatis terisi dari bahasa Indonesia, tapi bisa diubah manual
- **Rich Text**: Gunakan rich text editor untuk content (bold, italic, lists, dll)
- **Images**: Upload atau gunakan URL eksternal
- **Order Field**: Gunakan untuk mengatur urutan tampilan di website

## Migrasi dari Website Lama (Opsional)

Jika Anda punya data dari website lama, bisa diimport ke Sanity:

1. Hubungi support Sanity atau gunakan [Sanity CSV Import](https://www.sanity.io/plugins/sanity-plugin-dataset-import)
2. Atau input manual lewat Studio

## Troubleshooting

### Studio tidak loading
- Pastikan `NEXT_PUBLIC_SANITY_PROJECT_ID` sudah benar
- Cek di Sanity Dashboard bahwa project sudah ada
- Clear browser cache dan refresh

### Content tidak muncul di website
- Pastikan content sudah **Published** (bukan Draft)
- Cek bahwa slug sudah benar untuk detail pages
- Refresh website atau clear Next.js cache

### Image tidak upload
- Pastikan image ukuran < 10MB
- Format yang didukung: JPG, PNG, WebP, SVG
- Jika masih error, coba upload dari Sanity Dashboard langsung

## Support

Untuk bantuan lebih lanjut:
- [Sanity Documentation](https://www.sanity.io/docs)
- [Sanity Dashboard](https://www.sanity.io/manage)
