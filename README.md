# aes-smiesko.sk

Autodiagnostika, Alarmy a zabezpečovacie systémy, Parkovací asistenti, Montáže a opravy kamier, Servis rádií a multimediálnych systémov

Online: http://www.aes-smiesko.sk

## Requirements

Node version 22.22+ (or 24.15+, 26+)

## Installation

### `npm install`

## Available Scripts

In the project directory, you can run:

### `npm start`

Runs the app in the development mode.<br />
Open [http://localhost:3000](http://localhost:3000) to view it in the browser.

The page updates as you edit.

### `npm test`

Runs the Vitest suite once. Use `npx vitest` for watch mode.

### `npm run build`

Builds the app for production to the `build` folder with [Vite](https://vite.dev). The files are minified and their names include hashes.

`scripts/build.js` also renders the page into `build/index.html`, so the content is available before (and without) JavaScript, and generates the service worker for offline use.

### `npm run preview`

Serves the finished `build` folder locally.

### `npm run lint`

Checks the code style with ESLint.

## Design system

- **Idea:** the logo (a car dissolving into circuitry) became a wiring harness. Each service owns one wire colour, defined in `src/content/site.js`.
- **Content:** contact details, services and the hourly rate live in `src/content/site.js`. Structured data is in `index.html`; keep the two in sync.
- **Tokens:** colours, spacing and motion timing are the custom properties at the top of `src/styles/base.scss`.
- **Motion:** everything runs through `src/js/motion.js` and `<html data-motion="on|off">`. It honours `prefers-reduced-motion`; visitors can switch it with the "Animácie" control.
- **Font:** Archivo (SIL OFL), subset to Slovak. Characters outside the subset fall back to Arial.

### Deployment

`public/CNAME` keeps the custom domain connected; do not remove it.

Push the React app to the GitHub repository:

```shell
$ npm run deploy
```

That will cause the `predeploy` and `deploy` scripts defined in `package.json` to run.

#### Under the hood

Under the hood, the `predeploy` script will build a distributable version of the React app and store it in a folder named `build`. Then, the `deploy` script will push the contents of that folder to a new commit on the `gh-pages` branch of the GitHub repository, creating that branch if it doesn't already exist.

By default, the new commit on the `gh-pages` branch will have a commit message of "Updates". You can [specify a custom commit message](https://github.com/gitname/react-gh-pages/issues/80#issuecomment-1042449820) via the `-m` option, like this:

```shell
$ npm run deploy -- -m "Deploy React app to GitHub Pages"
```