---
title: "Riam Ensiling — Portal Wisata & Pemesanan Tiket"
slug: "riam-ensiling-website"
summary: "Platform informasi wisata dan pemesanan tiket masuk serta gazebo tepi sungai secara online dengan checkout Midtrans Snap Sandbox."
category: "Web App / Booking"
stack: ["Next.js", "TypeScript", "SCSS Modules", "Prisma", "MySQL", "Midtrans", "Docker"]
repo: "https://github.com/Feyr9z/riam-ensiling-website"
cover: "/images/projects/riam-ensiling-website.webp"
gallery: ["/images/projects/riam-ensiling-website-2.webp"]
order: 1
year: "2026"
---

## Ringkasan

Platform web resmi untuk destinasi wisata alam **Riam Ensiling** di Desa Lumut, Kabupaten Sanggau, Kalimantan Barat. Pengunjung dapat menjelajahi atraksi, fasilitas, dan tarif, lalu memesan tiket masuk atau sewa gazebo tepi sungai tanpa perlu membuat akun.

## Fitur Utama

- **Pemesanan Tanpa Registrasi (Guest Checkout)**: Wisatawan cukup mengisi nama, nomor WhatsApp, dan tanggal kunjungan, lalu memantau status pesanan dan e-tiket melalui `/cek-pemesanan`.
- **Proteksi Double-Booking Gazebo**: Memanfaatkan transaksi database agar gazebo yang sama tidak dapat dipesan ganda pada tanggal kunjungan yang sama.
- **Kalkulasi Harga Server-Side**: Total biaya dihitung ulang di sisi server langsung dari database untuk mencegah manipulasi dari sisi browser.
- **Integrasi Midtrans Snap Sandbox**: Mendukung pembayaran QRIS, e-wallet, dan Virtual Account lengkap dengan sinkronisasi status via webhook.
- **Panel Admin Terproteksi**: Menggunakan cookie HTTP-only terenkripsi (`iron-session` + `bcryptjs`) untuk mengelola atraksi, fasilitas, galeri foto, tiket, gazebo, dan alur status pemesanan.

## Catatan Teknis

- Dibangun dengan Next.js App Router, TypeScript mode ketat, dan SCSS Modules dengan design tokens kustom.
- Menggunakan Prisma ORM dengan MySQL 8.0 serta validasi skema Zod.
- Dilengkapi multi-stage `Dockerfile` dan `docker-compose.yml` untuk pengembangan lokal maupun deployment kontainer.
