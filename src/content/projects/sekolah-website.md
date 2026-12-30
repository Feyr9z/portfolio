---
title: "School Management System"
slug: "sekolah-website"
summary: "School website and administration CMS featuring news, event agenda, online student admissions (PPDB), and a first-time setup wizard."
category: "Web App / CMS"
stack: ["Next.js", "TypeScript", "Tailwind CSS", "Prisma", "PostgreSQL", "NextAuth.js"]
repo: "https://github.com/Feyr9z/sekolah-website"
cover: "/images/projects/sekolah-website.svg"
order: 2
year: "2025"
---

## Overview

A school website and content management platform built to help schools publish news, maintain event schedules, present institutional profiles, and manage online new student admissions (PPDB).

## Key Features

- **First-Time Setup Wizard**: Guides initial installation to create the first administrator account with password strength checks instead of shipping insecure default credentials.
- **Role-Based Admin Dashboard**: Separates Super Admin and Admin responsibilities with NextAuth.js session authentication and in-app password management.
- **Content Management**: Manage school profile information, categorized news articles with images, and upcoming school agenda items.
- **Online Admissions (PPDB)**: Public student registration form, applicant status tracking (`Pending`, `Accepted`, `Rejected`), and configurable registration periods and quotas.

## Technical Notes

- Built with Next.js 15 App Router, Server Actions, TypeScript, Tailwind CSS, and shadcn/ui components.
- Uses React Hook Form and Zod for client and server form validation.
- Backed by PostgreSQL and Prisma 7 with pnpm workspace tooling.
