---
title: "FIFO Inventory Management System"
slug: "inventory-system"
summary: "Multi-role warehouse inventory system with strict FIFO lot allocation, stock opname audits, and print-ready logistics slips."
category: "Information System"
stack: ["Laravel", "PHP", "Blade", "Tailwind CSS", "PostgreSQL", "Vite"]
repo: "https://github.com/Feyr9z/inventory_system"
cover: "/images/projects/inventory-system.svg"
order: 3
year: "2026"
---

## Overview

A web-based inventory management information system built for **PT Atha Anakhatulistiwa** to track physical warehouse goods, enforce FIFO stock issuance, audit inventory via stock opname, and produce non-financial logistics documents.

## Key Features

- **FIFO Lot Allocation**: Each inbound delivery creates a tracked inventory lot (`sisa_jumlah`). Outbound requests automatically consume the oldest lots first and log lot-level consumption in `barang_keluar_detail`.
- **Concurrency Safety**: Wraps stock updates inside database transactions with pessimistic row-level locking (`lockForUpdate()`) to prevent race conditions.
- **Role-Based Access Control**: PHP Enum roles for Admin, Warehouse Head, Warehouse Staff, and Management, including a dedicated "My Transactions" view for warehouse staff.
- **Stock Opname Reconciliation**: Aligns aggregate stock counts and underlying FIFO lots during physical audits (creating new lots on surplus or deducting oldest lots on deficit).
- **Print-Ready Slips & CSV Reports**: Generates print-optimized receiving slips, outbound delivery notes with FIFO lot breakdowns, opname audit reports, CSV exports, and automatic Eloquent Observer activity logs.

## Technical Notes

- Built with Laravel 13, PHP 8.3+, Blade templates, Tailwind CSS v4, and PostgreSQL.
- Verified with an automated PHPUnit test suite covering FIFO consumption, opname reconciliation, and role authorization.
