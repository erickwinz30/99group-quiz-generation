# 99 Group Automated Quiz Generation System

Sebuah sistem cerdas berbasis *Artificial Intelligence* yang diprogram secara khusus untuk menunjang karyawan 99 Group (PropTech terkemuka di Asia Tenggara, menaungi Rumah123.com dan 99.co). Aplikasi web ini dirancang untuk menghasilkan kuis-kuis pilihan ganda mengenai tren pasar dan teknologi industri properti dalam hitungan detik. 

Sistem ini didesain secara modern dengan tampilan premium khas antarmuka PropTech (menggunakan estetika warna *Light* dan aksen *Sky Blue*).

## 🛠 Tools & Teknologi yang Digunakan

Aplikasi ini berjalan dengan *stack* teknologi modern yang cepat dan efisien:
- **[Next.js (App Router)](https://nextjs.org/)**: Sebagai framework komprehensif *Fullstack React* yang memadukan UI (*frontend*) dan perlindungan *API handler* (*backend*) di tempat yang sama.
- **[React 18/19](https://react.dev/)**: Untuk interaktivitas komponen klien, mulai dari input topik kuis, pengisian skor, transisi, dan interaksi *state*.
- **Vanilla CSS (CSS Modules)**: Agar performa dan visual sehalus mungkin tanpa *overhead* *framework* UI tambahan; memastikan *styling* dapat dikustomisasi secara murni.
- **[Google Gemini 2.5 Flash API](https://ai.google.dev/)**: Otak *Artificial Intelligence* dari sistem, ditugaskan secara eksklusif menggunakan sistem *REST fetch* tanpa memberatkan *bundle size* aplikasi untuk mengatur narasi kuis murni dan melakukan serialisasi data *JSON* ketat.

## 🚀 Cara Menjalankan Aplikasi

Ikuti panduan berikut untuk menghidupkan dan menjalankan simulasi server lokal ini di perangkat Anda:

### 1. Persyaratan Awal
Pastikan Anda sudah menginstal alat-alat ini di sistem operasi Anda:
- [Node.js](https://nodejs.org/) (Versi terbaru atau setidaknya 18.x)
- Akun dengan akses [Google Cloud API Key / Google AI Studio](https://aistudio.google.com/app/apikey)

### 2. Instalasi Dependensi
Buka terminal Anda, masuk ke dalam folder proyek (`99group-quiz-generation`), dan unduh semua pustaka yang dibutuhkan:
```bash
npm install
```

### 3. Setup Kredensial AI
Buat sebuah file baru dengan nama `.env.local` secara persis di dalam akar *folder* ini (sejajar dengan file `package.json`), dan tempelkan *API Key* Anda di dalamnya.
```env
# Ganti kunci ini dengan API Key Google / Gemini Anda:
OPENAI_API_KEY=AIzaSyAW...kunci_rahasia_anda
```
*(Catatan: Anda dapat menamai variabelnya `OPENAI_API_KEY` atau `GEMINI_API_KEY`, karena backend kuis ini dirancang mendeteksi keduanya secara otomatis).*

### 4. Menjalankan Server Pengembangan
Setelah API dipasang, saatnya menjalankan aplikasinya:
```bash
npm run dev
```
Buka peramban internet (*browser*) favorit Anda dan meluncurlah ke [http://localhost:3000](http://localhost:3000). 
Masukkan sebuah topik, dan rasakan kekuatan edukasi secara *real-time*!
