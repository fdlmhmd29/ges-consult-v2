# Deploy Sanity Schema - Panduan Lengkap

## Apa itu Schema Deployment?

Schema adalah struktur/template data di Sanity. File-file schema yang sudah saya buat perlu di-deploy ke Sanity project Anda agar bisa digunakan di Studio.

## File Schema yang Dibuat

```
sanity/
├── schemaTypes/
│   ├── index.ts           # Export semua schema
│   ├── siteConfig.ts      # Konfigurasi global
│   ├── service.ts         # Layanan konsultasi
│   ├── project.ts         # Portfolio/Case Studies
│   ├── teamMember.ts      # Tim/Tenaga Ahli
│   ├── certification.ts   # Sertifikasi & Legalitas
│   ├── homePage.ts        # Content halaman Home
│   └── aboutPage.ts       # Content halaman About
└── sanity.config.ts       # Konfigurasi Sanity
```

## Langkah Deploy

### Opsi 1: Deploy dari Terminal (Recommended)

**Persyaratan:**
- Node.js & npm/pnpm sudah terinstall
- Sudah punya akun Sanity

**Langkah:**

1. **Install Sanity CLI** (jika belum):
```bash
npm install -g @sanity/cli
```

2. **Login ke Sanity**:
```bash
sanity login
```
Akan membuka browser untuk authentication.

3. **Inisialisasi Sanity Project** (jika baru):
```bash
sanity init --project-id=your_project_id --dataset=production
```

4. **Deploy Schema**:
```bash
sanity deploy
```

Akan menampilkan URL untuk Sanity Studio Anda.

### Opsi 2: Deploy dari Sanity Dashboard

1. Buka [Sanity Manage](https://www.sanity.io/manage)
2. Pilih project Anda
3. Klik "API" di sidebar
4. Upload schema files atau copy-paste isi file schema ke editor

### Opsi 3: Gunakan Sanity Studio Web Interface

1. Buka `https://yourproject.sanity.studio` (akan diberikan setelah setup awal)
2. Masuk sebagai Admin
3. Schema akan terupdate otomatis

## Verify Schema Sudah Deploy

Setelah deploy, cek:

1. **Di Sanity Studio**:
   - Buka Studio Anda
   - Sidebar sebelah kiri akan menampilkan semua content types:
     - Site Configuration
     - Service
     - Project / Portfolio
     - Team Member
     - Certification / Legality Document
     - Home Page
     - About Page

2. **Via API** (advanced):
```bash
curl -X GET \
  "https://api.sanity.io/v2021-06-07/projects/YOUR_PROJECT_ID/datasets/production/schema" \
  -H "Authorization: Bearer YOUR_API_TOKEN"
```

## Update Schema di Kemudian Hari

Jika ingin update field atau struktur schema:

1. Edit file di folder `sanity/schemaTypes/`
2. Jalankan `sanity deploy` lagi
3. Atau edit langsung dari Sanity Dashboard

## Hal Penting yang Harus Diketahui

### Multi-Language Field Structure

Setiap field teks/konten memiliki sub-field untuk 5 bahasa:
- `id` = Indonesian (Bahasa Indonesia)
- `en` = English
- `zh` = Chinese (中文)
- `ko` = Korean (한국어)
- `ja` = Japanese (日本語)

Contoh untuk field `name`:
```json
{
  "name": {
    "id": "Layanan AMDAL",
    "en": "AMDAL Service",
    "zh": "环境影响评估服务",
    "ko": "환경영향평가 서비스",
    "ja": "環境影響評価サービス"
  }
}
```

### Field Types Penjelasan

| Type | Keterangan |
|------|-----------|
| `string` | Text biasa (1 baris) |
| `text` | Text panjang (multiple baris) |
| `array` | Koleksi item (bisa multiple) |
| `object` | Grup fields |
| `image` | Upload gambar |
| `date` | Tanggal |
| `number` | Angka |
| `slug` | URL-friendly text (auto-generated) |
| `block` | Rich text editor |

## Environment Variables yang Diperlukan

Update file `.env.local`:
```env
NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
NEXT_PUBLIC_SANITY_DATASET=production
NEXT_PUBLIC_SANITY_API_VERSION=v2024-01-01
```

Dapatkan `NEXT_PUBLIC_SANITY_PROJECT_ID` dari:
1. Buka [Sanity Manage](https://www.sanity.io/manage)
2. Klik project Anda
3. Lihat "Project ID" di halaman details

## Troubleshooting

### "Project not found"
- Pastikan `NEXT_PUBLIC_SANITY_PROJECT_ID` benar
- Verifikasi di https://www.sanity.io/manage

### "Permission denied"
- Login lagi: `sanity login`
- Pastikan punya role "Admin" atau "Developer" di project

### Schema tidak terupdate di Studio
- Clear cache: `sanity dataset-clear`
- Deploy ulang: `sanity deploy`
- Refresh browser Studio

### Field tidak muncul di Studio
- Cek syntax di file schema (gunakan TypeScript validator)
- Run: `sanity validate`

## Next Steps Setelah Deploy

1. Buka Sanity Studio
2. Mulai buat content untuk:
   - Site Configuration (1 dokumen)
   - Home Page (1 dokumen)
   - About Page (1 dokumen)
   - Services (multiple)
   - Projects (multiple)
   - Team Members (multiple)
   - Certifications (multiple)

3. Test website - content akan otomatis tampil

## Contact Support

Jika ada masalah:
- Sanity Support: https://www.sanity.io/help
- Discord: https://slack.sanity.io
