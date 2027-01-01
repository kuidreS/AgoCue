# AgoCue — Track Life’s Little Things

A prelaunch website for **AgoCue: When Did I Last?** It runs as a static site with local fonts, images, HTML, CSS and JavaScript. No build, package installation, backend or API key is required.

## Publish on GitHub Pages

1. Unzip the website. Create a GitHub repository or choose one for this site.
2. Commit the extracted files directly to the repository root on the `main` branch. Keep `index.html`, `config.js`, `script.js`, `styles.css`, `.nojekyll` and the entire `assets` folder together. Keep the font licenses with the fonts. Upload the extracted files, keeping this folder structure.
3. Open **Settings → Pages**. Under **Build and deployment**, select **Deploy from a branch**. Choose **main** and **/(root)**, then **Save**.
4. Open **Visit site** when deployment finishes. A project site usually lives at `https://USERNAME.github.io/REPOSITORY/`. All page assets use relative paths so the site can live under a repository name.
5. For social sharing, change the `og:image` content in `index.html` to the full public HTTPS address of `assets/share.jpg` under that site. The included social image is 1200 × 630.

[GitHub Pages publishing guide](https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site)

## Before sharing

The FAQ and footer display the clickable support address `minimimaximili@gmail.com` from `config.js`. If you change it, also update the two fallback mail links in `index.html` and review the iPhone Duo export screenshot, which shows the address. The screenshots adapt the previous app captures to show AgoCue branding. Confirm they match your release build before publishing. The app icon and name also need to be updated in the app project.

## When the app launches

Leave `appStoreURL` empty until the public App Store page is live. Then paste the full `https://apps.apple.com/…/id…` link with the actual numeric ID between the quotation marks in `config.js` and commit the change. The header, hero and closing buttons will then point to the listing. The demo remains in Features. Do not use the App Store Connect dashboard link.

## Preview and maintain

Open index.html in a browser to see the packaged design offline. To preview changes to this project, run `python3 -m http.server 8000 --bind 127.0.0.1` from the directory containing `index.html`, then open `http://127.0.0.1:8000/`. Press Ctrl+C to stop the server. Python is optional and is only used for this local preview method.

- Edit copy and metadata in `index.html`. Edit colors and layout in `styles.css`.
- The gallery has 32 app screens and 42 promotional highlights. Each device has a directory under `assets`. Numbered WebP files are app screens and `poster-N.webp` files are highlights. The corresponding captions and order live in `screens` and `posters` in `script.js`. Keep the numbers consecutive. The hero, Smart Scan and Watch links use one-based `data-view` values.
- The demo uses sample entries in memory only. Reloading or selecting Reset restores the examples. The site includes no analytics, sign-up form or external font requests.
- Check the menu, Log, Undo, Reset, all four device buttons, both gallery collections and the image viewer on desktop and mobile after publishing. Arrow keys move between images and Escape closes the viewer.
- The Privacy section describes the app features supplied for this project. It is not a standalone legal policy.

Fraunces and DM Sans are bundled under the SIL Open Font License. License texts are in `assets/fonts`.
