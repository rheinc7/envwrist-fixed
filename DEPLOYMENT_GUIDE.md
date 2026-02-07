# 🚀 Panduan Deploy EnvWrist - Fix Error 404

## ❌ Masalah yang Terjadi
Error `404: NOT_FOUND` dari Vercel terjadi karena:
- React SPA tidak bisa handle routing tanpa konfigurasi khusus
- Vercel tidak tahu harus redirect semua request ke `index.html`

## ✅ Solusi yang Sudah Ditambahkan

Saya sudah menambahkan file **`vercel.json`** dengan konfigurasi:
```json
{
  "rewrites": [
    {
      "source": "/(.*)",
      "destination": "/index.html"
    }
  ]
}
```

File ini memastikan semua route akan diarahkan ke `index.html`, yang adalah cara kerja React SPA.

---

## 📦 Cara Deploy Ulang (3 Opsi)

### **OPSI 1: Deploy Ulang via Vercel Dashboard** (Termudah)

1. **Download project yang sudah diperbaiki** (file `envwrist-fixed.zip`)
2. **Extract** file zip tersebut
3. **Buka Vercel Dashboard**: https://vercel.com/dashboard
4. **Hapus deployment lama** (jika ada)
5. **Import project baru**:
   - Klik "Add New" → "Project"
   - Upload folder yang sudah di-extract
   - Atau connect ke GitHub repository
6. **Set Environment Variable**:
   - Di project settings → Environment Variables
   - Tambahkan: `GEMINI_API_KEY` = `your_actual_api_key`
7. **Deploy!**

---

### **OPSI 2: Deploy via Vercel CLI**

```bash
# 1. Extract project yang sudah diperbaiki
unzip envwrist-fixed.zip -d envwrist-project
cd envwrist-project

# 2. Install dependencies
npm install

# 3. Update .env.local dengan API key Anda
# Edit file .env.local, ganti PLACEHOLDER_API_KEY dengan API key asli

# 4. Test locally
npm run dev
# Buka http://localhost:3000

# 5. Deploy ke Vercel
npm i -g vercel
vercel login
vercel

# 6. Saat ditanya environment variables, input:
# GEMINI_API_KEY = your_actual_gemini_api_key
```

---

### **OPSI 3: Deploy via Git + Vercel Auto Deploy**

```bash
# 1. Extract dan masuk ke folder project
unzip envwrist-fixed.zip -d envwrist-project
cd envwrist-project

# 2. Initialize Git
git init
git add .
git commit -m "Initial commit with vercel.json fix"

# 3. Push ke GitHub
# Buat repository baru di GitHub
git remote add origin https://github.com/username/envwrist.git
git branch -M main
git push -u origin main

# 4. Connect ke Vercel
# - Buka vercel.com
# - Import Git Repository
# - Pilih repository yang baru dibuat
# - Add environment variable: GEMINI_API_KEY
# - Deploy!
```

---

## 🔑 Jangan Lupa: Set API Key!

Dapatkan Gemini API Key:
1. Buka: https://aistudio.google.com/apikey
2. Generate API Key
3. Copy key tersebut
4. Paste di Vercel Environment Variables

**PENTING**: Jangan commit API key ke Git! File `.env.local` sudah ada di `.gitignore`.

---

## 🧪 Verifikasi Setelah Deploy

Setelah deploy berhasil, cek:
- ✅ Homepage terbuka tanpa error 404
- ✅ Semua route berfungsi
- ✅ API Gemini terkoneksi (cek di console browser, jangan ada error CORS/API)

---

## 🐛 Troubleshooting

### Masih Error 404?
- Pastikan file `vercel.json` ada di root folder
- Re-deploy ulang: `vercel --prod`

### Environment Variable tidak kebaca?
- Cek di Vercel Dashboard → Settings → Environment Variables
- Pastikan nama variable: `GEMINI_API_KEY` (case-sensitive!)
- Redeploy setelah menambahkan env var

### Build Error?
```bash
# Hapus node_modules dan install ulang
rm -rf node_modules package-lock.json
npm install
npm run build
```

---

## 📞 Butuh Bantuan?

Kalau masih ada error, kirim screenshot:
1. Error message lengkap
2. Vercel deployment logs
3. Browser console (F12 → Console)

Good luck! 🚀
