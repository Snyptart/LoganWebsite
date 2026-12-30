# Tracksplash — static website

This is a plain HTML, CSS, and JavaScript website for GitHub Pages. It does not use Node.js, npm, Astro, a database, or a backend.

## Preview locally

1. Extract the project folder.
2. Double-click `index.html` to open the homepage in your browser.
3. Open `glass.html`, `music.html`, or `photography.html` to preview each collection.

## Publish with GitHub Pages

1. Create a new **public** GitHub repository (for example, `tracksplash`).
2. Upload the contents of this folder to the repository's root. `index.html` must be at the top level.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Choose branch `main` and folder `/ (root)`, then Save.
6. GitHub will provide a `https://USERNAME.github.io/REPOSITORY/` address when the site is published.

To connect a custom domain later, enter it under **Settings → Pages → Custom domain**, then add the DNS records GitHub specifies at your domain registrar. Do not change the DNS for `tracksplash.com` until you are ready to use it for this site.

## Add or edit projects

1. Put images in `assets/images/` (JPG, PNG, WebP, or SVG).
2. Open `data.js` in a text editor.
3. Add a new project object to `glass`, `music`, or `photography`.
4. Use relative image paths such as `assets/images/my-project-01.jpg`.
5. Add more image paths to `images` to create additional carousel slides.
6. For music, optionally add an audio file under `assets/audio/` and set `audio: "assets/audio/my-track.mp3"`.
7. Save and upload the changed files to GitHub.

The gallery automatically alternates the image/text layout for each project. The Workshop button is intentionally inactive for now.

## Important

GitHub Pages publishes a public website. Do not put passwords, private notes, or unpublished personal material in this repository. This version has no private Workshop or upload dashboard; you update projects by editing `data.js` and adding media files.
