---
title: "Kopi Tuan Haji — E-Commerce & Reservasi Meja"
slug: "coffee-shop"
summary: "Aplikasi web coffee shop dengan katalog menu, keranjang belanja, reservasi meja berbasis slot waktu, pembayaran Midtrans, serta laporan PDF & Excel."
category: "E-Commerce"
stack: ["Laravel", "PHP", "Blade", "Tailwind CSS", "Alpine.js", "MySQL", "Midtrans"]
repo: "https://github.com/Feyr9z/coffee-shop"
cover: "/images/projects/coffee-shop.webp"
gallery: ["/images/projects/coffee-shop-2.webp"]
order: 5
year: "2025"
---

## Ringkasan

Aplikasi web full-stack untuk **Kopi Tuan Haji** yang menggabungkan etalase kafe publik, pemesanan menu online, reservasi meja, pembayaran digital, dan dashboard operasional admin.

## Fitur Utama

- **Katalog Menu & Ulasan**: Daftar menu kopi dan makanan per kategori dilengkapi rating, ulasan pelanggan, galeri, formulir kontak, dan newsletter.
- **Keranjang, Checkout & Pelacakan Pesanan**: Pengelolaan keranjang belanja, pilihan tipe pesanan, pemantauan status pesanan, dan pembatalan pesanan.
- **Reservasi Meja Online**: Pengecekan ketersediaan slot waktu secara dinamis dan pemesanan meja langsung dari portal pelanggan.
- **Integrasi Pembayaran Midtrans**: Memproses pembayaran pesanan menu maupun reservasi meja lengkap dengan notifikasi webhook.
- **Dashboard Admin & Pelaporan**: Pengelolaan menu, kategori, meja, pesanan, reservasi, pengguna, pembuatan invoice PDF (`laravel-dompdf`), ekspor laporan Excel (`maatwebsite/excel`), serta grafik penjualan Chart.js.

## Catatan Teknis

- Dibangun dengan Laravel 12, Blade, Tailwind CSS, Alpine.js, Flatpickr, dan MySQL.
- Mendukung peran Admin, Kasir, Pelayan, dan Pelanggan.
