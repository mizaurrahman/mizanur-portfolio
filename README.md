# Md. Mizanur Rahman — Portfolio

Personal portfolio built as a one-page layout inspired by the Craftivo portfolio design.

Live site: [https://mizanur.info](https://mizanur.info)

## Stack

- Plain HTML, CSS, and JavaScript with no build step
- Site files in `public/`
- Styles in `public/assets/css/styles.css`
- Interactive behavior in `public/assets/js/main.js`
- Icons in `public/assets/icons.svg`
- CV source in `cv/Md_Mizanur_Rahman_CV.html`

## Local

```bash
python3 -m http.server 3000 --directory public
```

Open [http://localhost:3000](http://localhost:3000).

When you change the CSS or JavaScript, bump the `?v=` value on their links in each HTML page so visitors get the new files.

## Deploy

The site runs on the home server. The deploy script checks out the given branch and publishes `public/` to the nginx web root.

```bash
~/github-apps/deploy-mizanur-portfolio.sh master
```

To roll back to the previous Next.js version, run `~/github-apps/deploy-mizanur-portfolio.sh craftivo-redesign`.
