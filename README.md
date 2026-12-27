# Md. Mizanur Rahman — Portfolio

Personal portfolio rebuilt as a one-page dark layout inspired by the Craftivo portfolio design.

Live site: [https://mizanur.info](https://mizanur.info)

## Stack

- Next.js App Router + TypeScript
- Static export (`output: "export"`)
- Content in `src/lib/data/`

## Local

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Deploy

The site runs on the home server. The deploy script checks out the given branch, runs `npm ci` and `npm run build`, and publishes `out/` to the nginx web root.

```bash
~/github-apps/deploy-mizanur-portfolio.sh craftivo-redesign
```

To roll back, run `~/github-apps/deploy-mizanur-portfolio.sh main`.
