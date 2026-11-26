# Naveen portfolio website — GitHub Pages ready

This static HTML, CSS and JavaScript site recreates the **Figma frame 25:569** from:
https://www.figma.com/design/4DAyH610GFvBX0aENHYueX/Untitled?node-id=25-569

## Important: missing original design assets
The Figma design structure and styles were retrieved successfully, but Figma's temporary asset URLs could not be downloaded in this environment. To finish the pixel-perfect match, export the following from your own Figma file into `assets/`:

- `portrait.png` — image in the tilted polaroid photo card. Export the original image (not a screenshot of the entire page).
- `logo.svg` — the top-left vector logo (export the logo group as SVG).
- `resume.pdf` — your own CV/resume, to activate both Download Resume buttons.

Until you add these assets, the website uses a portrait and logo placeholder and displays a helpful message when the resume is clicked. Do not publish the site as final without your assets.

## Publish for free using GitHub Pages
1. Extract this ZIP to your computer.
2. Open https://github.com/new and create a new **public** repository (example: `naveen-portfolio`).
3. In your new repository choose **Add file → Upload files**.
4. Upload **the contents inside** this folder (`index.html`, `style.css`, `script.js`, `assets/` and README), **not** the outer folder or ZIP file.
5. Click **Commit changes**.
6. Open **Settings → Pages**.
7. Under **Build and deployment**, choose **Deploy from a branch**. Choose branch `main` and folder `/ (root)`, then **Save**.
8. Your website URL will look like `https://YOUR-GITHUB-USERNAME.github.io/naveen-portfolio/` once Pages publishes it.

## Customize
- Change the wording in `index.html`.
- Replace `assets/portrait.png`, `assets/logo.svg`, `assets/resume.pdf`.
- The four menu destinations below the main screen are small editable placeholder sections because the supplied Figma link was to **one selected frame only**. They can be replaced when other pages are designed.
- No npm, bundler, server, hosting fees, or paid dependencies are required. The Geist fonts load from Google Fonts, with system fallbacks if unavailable.

## Project files
- `index.html` — document, portfolio hero and navigation destinations
- `style.css` — responsive Figma styling
- `script.js` — mobile navigation, resume check and current year
- `assets/` — original images to add
