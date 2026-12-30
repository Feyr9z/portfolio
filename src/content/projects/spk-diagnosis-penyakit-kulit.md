---
title: "Skin Disease Diagnosis DSS (SAW)"
slug: "spk-diagnosis-penyakit-kulit"
summary: "Clinical decision support system for skin disease diagnosis using Simple Additive Weighting (SAW) built with Laravel, Inertia.js, and Vue."
category: "Decision Support System"
stack: ["Laravel", "Vue", "Inertia.js", "Tailwind CSS", "MySQL", "Docker"]
repo: "https://github.com/Feyr9z/spk-diagnosis-penyakit-kulit"
cover: "/images/projects/spk-diagnosis-penyakit-kulit.svg"
order: 4
year: "2025"
---

## Overview

A web-based decision support system developed for **Ermust Clinic** to assist staff in diagnosing skin diseases by scoring patient symptoms through the **Simple Additive Weighting (SAW)** method.

## Key Features

- **SAW Diagnosis Workflow**: Evaluates selected patient symptoms against weighted criteria to produce ranked skin disease candidates and calculation breakdowns.
- **Master Data & Suitability Matrix**: Full CRUD for diseases and symptoms alongside a batch matrix editor (`nilai-kecocokan`) for maintaining symptom-to-disease suitability weights.
- **Diagnosis History**: Stores past patient diagnoses for review and management.
- **Role-Based Administration**: Super Admin and Admin access levels, user management, and self-service profile/password updates.

## Technical Notes

- Built with Laravel 12, Vue 3, Inertia.js, Tailwind CSS, and MySQL 8.0.
- Containerized with Docker Compose (PHP-FPM, Nginx, and MySQL) for repeatable local setup.
