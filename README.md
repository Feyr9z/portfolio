# Muhammad Arief Prasmari, S.Kom. — Web Portofolio

Website portofolio pribadi bergaya **Bento Grid Modern** dengan efek *glassmorphism*, *spotlight*, tema gelap bawaan beraksen emerald, dan **Command Palette (`Ctrl+K`)**. Dibangun menggunakan **Astro** dan **Tailwind CSS v4** untuk domain [prasmari.my.id](https://prasmari.my.id).

## Pengembangan Lokal

```bash
npm install
npm run dev
```

## Pengecekan & Build

```bash
npx astro check
npm run build
npm run preview
```

## Struktur Proyek

- Data proyek: `src/content/projects/*.md` (skema di `src/content.config.ts`)
- Gambar pratinjau / screenshot: `public/images/projects/`
- Command Palette: `src/components/CommandPalette.astro`
