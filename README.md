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

The site runs on the home server. The deploy script pulls the checked-out branch, runs `npm ci` and `npm run build`, and publishes `out/` to the nginx web root.

```bash
cd ~/github-apps/mizanur-portfolio
git fetch origin
git switch craftivo-redesign
~/github-apps/deploy-mizanur-portfolio.sh
```

To roll back, run `git switch main` and rerun the deploy script.
