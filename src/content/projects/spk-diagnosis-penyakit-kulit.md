---
title: "SPK Diagnosis Penyakit Kulit (SAW)"
slug: "spk-diagnosis-penyakit-kulit"
summary: "Sistem pendukung keputusan klinis untuk membantu diagnosis penyakit kulit menggunakan metode Simple Additive Weighting (SAW) berbasis Laravel & Vue."
category: "Sistem Pendukung Keputusan"
stack: ["Laravel", "Vue", "Inertia.js", "Tailwind CSS", "MySQL", "Docker"]
repo: "https://github.com/Feyr9z/spk-diagnosis-penyakit-kulit"
cover: "/images/projects/spk-diagnosis-penyakit-kulit.webp"
gallery: ["/images/projects/spk-diagnosis-penyakit-kulit-2.webp"]
order: 5
year: "2025"
---

## Ringkasan

Aplikasi web Sistem Pendukung Keputusan (SPK) yang dirancang untuk **Ermust Clinic** guna membantu proses analisis dan diagnosis awal penyakit kulit menggunakan metode **Simple Additive Weighting (SAW)**.

## Fitur Utama

- **Mesin Perhitungan SAW**: Mengevaluasi gejala pasien terhadap bobot kriteria untuk menghasilkan pemeringkatan kandidat penyakit kulit beserta detail perhitungan.
- **Manajemen Master Data & Matriks Kecocokan**: CRUD lengkap data penyakit dan gejala, ditambah editor matriks massal (`nilai-kecocokan`) untuk mengatur bobot keterkaitan gejala dan penyakit.
- **Riwayat Diagnosis**: Menyimpan dan menampilkan arsip hasil diagnosis pasien untuk peninjauan ulang.
- **Manajemen Pengguna & Peran**: Pembagian peran Super Admin dan Admin serta pengelolaan profil dan kata sandi mandiri.

## Catatan Teknis

- Dibangun dengan Laravel 12, Vue 3, Inertia.js, Tailwind CSS, dan MySQL 8.0.
- Dikemas dengan Docker Compose (PHP-FPM, Nginx, dan MySQL) agar mudah dijalankan di lingkungan lokal.
