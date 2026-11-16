# Md. Mizanur Rahman — Portfolio

Personal portfolio rebuilt in a Velixo Demo 1–inspired Bento Suite layout.

Live target: [https://mizanur.info](https://mizanur.info)

## Stack

- Next.js App Router + TypeScript
- Static export for Namecheap Stellar (`output: "export"`)
- Content sourced from the captioned CV in `public/Md_Mizanur_Rahman_CV.pdf`

## Local

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Production build (Namecheap)

```bash
npm run build
```

Upload the contents of `out/` to your hosting root. Keep `_legacy/` for the previous static site reference only — it is not part of the build.
