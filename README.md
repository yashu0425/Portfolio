# Yash Sisodia — Hardware / Software / Ideas

A responsive, single-page portfolio built with plain HTML, CSS and JavaScript. No build step or framework is required.

## Run locally

1. Unzip the project.
2. Open `index.html` in a browser, or run a local server from this folder:

   ```bash
   python3 -m http.server 8000
   ```

3. Visit `http://localhost:8000`.

## Deploy

### Netlify
- Sign in to Netlify and choose **Add new site → Deploy manually**.
- Drag the unzipped `yash-portfolio` folder into the deploy area.

### Vercel
- Push this folder to a GitHub repository.
- Import the repository in Vercel.
- Choose **Other** as the framework preset. No build command is needed; set the output directory to `.`.

### GitHub Pages
- Push the files to a repository.
- In repository Settings → Pages, deploy from the `main` branch and `/ (root)`.

## Before publishing — personalise these details

- In `index.html`, replace `YOUR_EMAIL@example.com` in the contact button with your real email address.
- Add your GitHub and LinkedIn links if you want them included. They are intentionally not fabricated.
- Add real project photographs, PCB renders, screenshots or demo videos to make the case studies stronger. The current project artwork is CSS/SVG illustration, not a photograph of the physical prototypes.
- Review project descriptions and dates for accuracy before publishing.

## Files

- `index.html` — content and page structure
- `styles.css` — visual system, responsive layout and animations
- `script.js` — navigation, project detail dialogs and animated circuit background

The website uses Google Fonts (DM Sans, DM Mono and Space Grotesk); if fonts cannot load, local system fallbacks are used.
