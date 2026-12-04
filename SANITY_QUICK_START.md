# Akses Sanity Studio - Panduan Cepat

## Cara Akses Sanity Studio

### Di Website Produksi
```
https://yourwebsite.com/studio
```

### Di Development (Local)
```
http://localhost:3000/studio
```

---

## Langkah Pertama

### 1. Deploy Schema ke Sanity (Hanya dilakukan 1x)

Buka terminal dan jalankan:
```bash
npm install -g @sanity/cli
sanity login
sanity deploy
```

Setelah selesai, Anda akan mendapat Project ID. Simpan di `.env.local`:
```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
```

### 2. Akses Studio dan Mulai Edit Content

1. Buka `http://localhost:3000/studio` (atau URL production)
2. Login dengan akun Sanity
3. Klik "Create" untuk membuat dokumen baru

---

## Content Types yang Tersedia

| Tipe | Deskripsi |
|------|-----------|
| **Site Configuration** | Atur nama, tagline, email, phone, alamat, WhatsApp |
| **Home Page** | Judul hero, subtitle, gambar, statistik |
| **About Page** | Visi, misi, nilai-nilai perusahaan |
| **Service** | Buat layanan konsultasi (AMDAL, UKL-UPL, dll) |
| **Project** | Tambah portfolio/case studies |
| **Team Member** | Profil tenaga ahli |
| **Certification** | Dokumen sertifikasi & legalitas |

---

## Tips Penting

✓ Isi **semua 5 bahasa** untuk setiap field (ID, EN, ZH, KO, JA)
✓ Klik **"Publish"** setelah selesai edit (bukan hanya Save)
✓ Slug otomatis dari bahasa Indonesia
✓ Gunakan rich text editor untuk content panjang
✓ Upload gambar max 10MB

---

## Video Tutorial (Optional)

Sanity punya video tutorial resmi di YouTube, cari "Sanity Studio Tutorial"

---

## Dokumentasi Lengkap

Lihat file:
- `SANITY_SETUP.md` - Setup & penggunaan Studio
- `SANITY_DEPLOY.md` - Deploy schema
- `SETUP.md` - Setup awal project

---

**Ada pertanyaan? Hubungi Sanity Support: https://www.sanity.io/help**
