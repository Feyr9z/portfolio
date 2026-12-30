---
title: "Sistem Manajemen Inventoris FIFO"
slug: "inventory-system"
summary: "Sistem informasi gudang multi-peran dengan alokasi stok keluar metode FIFO, audit stock opname, dan cetak bukti transaksi logistik."
category: "Sistem Informasi"
stack: ["Laravel", "PHP", "Blade", "Tailwind CSS", "PostgreSQL", "Vite"]
repo: "https://github.com/Feyr9z/inventory_system"
cover: "/images/projects/inventory-system.webp"
gallery: ["/images/projects/inventory-system-2.webp"]
order: 4
year: "2026"
---

## Ringkasan

Sistem Informasi Manajemen Inventoris berbasis web untuk **PT Atha Anakhatulistiwa** guna mengelola persediaan barang fisik, alokasi pengeluaran metode **FIFO (First In First Out)**, audit stock opname, dan dokumen bukti logistik non-finansial.

## Fitur Utama

- **Alokasi Lot FIFO Otomatis**: Setiap barang masuk membentuk lot persediaan mandiri (`sisa_jumlah`). Barang keluar otomatis mengonsumsi lot tertua dan mencatat rincian pemakaian lot di `barang_keluar_detail`.
- **Aman dari Race Condition**: Transaksi stok dilindungi database transaction dan pessimistic row-level locking (`lockForUpdate()`).
- **Role-Based Access Control (RBAC)**: Pembagian hak akses berbasis PHP Enum untuk Admin, Kepala Gudang, Staff Gudang (dilengkapi menu *Transaksi Saya*), dan Manajemen.
- **Rekonsiliasi Stock Opname FIFO**: Menyelaraskan stok agregat sekaligus sisa lot saat audit fisik (surplus membuat lot baru, defisit memotong lot tertua).
- **Slip Cetak & Laporan CSV**: Tersedia Surat Bukti Penerimaan, Surat Jalan dengan rincian lot FIFO, Berita Acara Stock Opname siap cetak (`@media print`), ekspor CSV, dan audit log otomatis via Eloquent Observer.

## Catatan Teknis

- Dibangun dengan Laravel 13, PHP 8.3+, Blade, Tailwind CSS v4, dan PostgreSQL.
- Teruji dengan automated test suite PHPUnit untuk alur FIFO, opname, dan otorisasi peran.
