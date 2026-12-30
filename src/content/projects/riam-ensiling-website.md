---
title: "Riam Ensiling — Tourism & Booking Platform"
slug: "riam-ensiling-website"
summary: "Tourism information portal and online entrance ticket & riverside gazebo booking system with Midtrans Snap sandbox checkout."
category: "Web App / Booking"
stack: ["Next.js", "TypeScript", "SCSS Modules", "Prisma", "MySQL", "Midtrans", "Docker"]
repo: "https://github.com/Feyr9z/riam-ensiling-website"
cover: "/images/projects/riam-ensiling-website.svg"
order: 1
year: "2026"
---

## Overview

A web platform for **Riam Ensiling**, a nature tourism destination in Desa Lumut, Sanggau Regency, West Kalimantan. Visitors can browse attractions, facilities, and pricing, then book entrance tickets or riverside gazebos online without registering an account.

## Key Features

- **Guest Checkout & Booking Lookup**: Visitors book with name, WhatsApp number, and visit date, then check booking status and e-tickets anytime via `/cek-pemesanan`.
- **Double-Booking Prevention**: Uses database transactions to ensure the same gazebo cannot be booked twice on the same date.
- **Server-Side Price Validation**: Recalculates order totals on the server from database rates before initiating payment.
- **Midtrans Snap Sandbox Integration**: Supports QRIS, e-wallets, and Virtual Account payment flows in sandbox mode with webhook status synchronization.
- **Admin Control Panel**: Protected by HTTP-only encrypted sessions (`iron-session` + `bcryptjs`) for managing attractions, facilities, gallery items, tickets, gazebos, and booking lifecycle rules.

## Technical Notes

- Built with Next.js App Router, strict TypeScript, and custom SCSS Modules design tokens (no UI utility framework).
- Uses Prisma ORM with MySQL 8.0 and Zod schema validation.
- Packaged with multi-stage `Dockerfile` and `docker-compose.yml` for local hybrid or containerized deployment.
