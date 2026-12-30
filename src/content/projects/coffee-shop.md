---
title: "Kopi Tuan Haji — Coffee Shop Web App"
slug: "coffee-shop"
summary: "Coffee shop e-commerce and table reservation platform with shopping cart, Midtrans payments, PDF invoices, and Excel reporting."
category: "E-commerce"
stack: ["Laravel", "PHP", "Blade", "Tailwind CSS", "Alpine.js", "MySQL", "Midtrans"]
repo: "https://github.com/Feyr9z/coffee-shop"
cover: "/images/projects/coffee-shop.svg"
order: 5
year: "2025"
---

## Overview

A full-stack web application for **Kopi Tuan Haji** combining a public coffee shop storefront, online menu ordering, table reservations, and an administrative back office.

## Key Features

- **Menu Catalog & Reviews**: Categorized coffee and food listings with customer ratings, reviews, gallery, contact form, and newsletter sign-up.
- **Cart, Checkout & Order Tracking**: Customer shopping cart, order placement with order types, live status tracking, and cancellation flow.
- **Table Reservations**: Real-time time-slot checks and online table booking management.
- **Midtrans Payment Integration**: Handles online checkout and webhook notifications for both menu orders and table reservations.
- **Admin Operations & Reporting**: Manage products, categories, tables, reservations, orders, users, PDF invoices (`laravel-dompdf`), Excel exports (`maatwebsite/excel`), and Chart.js sales visualizations.

## Technical Notes

- Built with Laravel 12, Blade, Tailwind CSS, Alpine.js, Flatpickr, and MySQL.
- Role-aware access across Admin, Cashier, Waiter, and Customer accounts.
