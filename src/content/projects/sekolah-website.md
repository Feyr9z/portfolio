---
title: "Website & Sistem Manajemen Sekolah"
slug: "sekolah-website"
summary: "Platform web profil sekolah dan CMS administrasi lengkap dengan publikasi berita, agenda kegiatan, PPDB online, serta setup wizard awal."
category: "Web App / CMS"
stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "NextAuth.js"]
repo: "https://github.com/Feyr9z/sekolah-website"
cover: "/images/projects/sekolah-website.webp"
order: 3
year: "2025"
---

## Ringkasan

Sistem informasi dan manajemen website sekolah modern untuk mempublikasikan profil sekolah, berita, jadwal agenda, serta mengelola pendaftaran peserta didik baru (PPDB) secara daring.

## Fitur Utama

- **Setup Wizard Instalasi Awal**: Membuat akun administrator pertama secara aman saat instalasi tanpa kredensial default yang rentan, dilengkapi indikator kekuatan kata sandi.
- **Dashboard Admin Berbasis Peran**: Pemisahan hak akses Super Admin dan Admin menggunakan autentikasi sesi NextAuth.js serta fitur ubah password di dalam dashboard.
- **Manajemen Konten Sekolah**: Pengelolaan profil sekolah, berita berkategori dengan unggahan gambar, dan agenda kegiatan sekolah.
- **PPDB Online**: Formulir pendaftaran calon siswa, pelacakan status pendaftar (`Pending`, `Diterima`, `Ditolak`), serta pengaturan periode dan kuota penerimaan.

## Catatan Teknis

- Dibangun dengan Next.js 15 App Router, Server Actions, TypeScript, Tailwind CSS, dan komponen shadcn/ui.
- Validasi formulir memakai React Hook Form dan Zod.
- Menggunakan PostgreSQL dan Prisma 7 dengan manajemen paket pnpm.
