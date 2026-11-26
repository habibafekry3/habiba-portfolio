# Habiba Fekry — Flutter Developer Portfolio

A responsive, bilingual personal portfolio built with semantic HTML, CSS, and vanilla JavaScript. No framework or build step is required.

## Run locally

Open `index.html` in a browser, or serve the folder with a local static server. For example, with Python installed, run `python -m http.server 8000` from the project folder and open `http://localhost:8000`.

## Customize

- Add your real contact and profile URLs in `js/personal-data.js`. All unknown personal details are marked as `TODO` there.
- Add a profile image to `assets/images/profile/` if desired. The hero currently uses a CSS illustration and does not pretend to be a portrait.
- Project descriptions, categories, technology tags, and status live in `js/projects.js`. No project repository URLs are assumed.
- English and Arabic interface text lives in `js/translations.js`.
- Colors and layout rules are in `css/style.css`, responsive rules in `css/responsive.css`, and reveal effects in `css/animations.css`.

The contact form currently validates fields in the browser only. It does not send or store messages. To receive submissions, connect a form service or implement a backend, then update the submit handler in `js/main.js`.

## Publish with GitHub Pages

1. Create a GitHub repository and push the contents of this folder to its default branch.
2. In the repository, open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select your default branch and the `/ (root)` folder, then save.
5. Wait for Pages to finish publishing and open the URL shown on the Pages settings screen.

The site is static and keeps all links relative, so it can be served from a GitHub Pages project URL.
