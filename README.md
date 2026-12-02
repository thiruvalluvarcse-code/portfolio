# Thiruvalluvar V · Portfolio

A responsive, dependency-free portfolio built with semantic HTML, CSS and vanilla JavaScript. It is ready to preview locally or publish as a GitHub Pages site.

## Project structure

```text
portfolio/
├── index.html
├── style.css
├── script.js
├── resume.html
├── README.md
└── images/
    ├── profile.png
    ├── project1.png
    ├── project2.png
    ├── project3.png
    ├── profile.svg
    ├── project1.svg
    ├── project2.svg
    └── project3.svg
```

The displayed images are original PNG placeholders, with editable SVG source artwork alongside them. Replace the profile placeholder with a portrait you have permission to publish, and replace the project previews with screenshots when available.

## Run in VS Code

Open the `portfolio` folder in VS Code. Open `index.html` directly in a browser, or use the **Live Server** extension and choose **Open with Live Server** for automatic refresh while editing. No package installation or build step is required.

## Personalize it

- **Profile photo:** replace `images/profile.png` with your own portrait (or use another filename and update the portrait `<img>` source in `index.html`). Keep descriptive alt text. A square or portrait crop works best.
- **Resume:** the hero button downloads the self-contained `resume.html` file. Edit it to update your details; open that file in a browser and use **Print / Save PDF** to export a PDF.
- **Social links:** search for `data-social` in `index.html` and replace the placeholder `#contact` destinations with your real GitHub, LinkedIn and Instagram profile URLs. Update the matching accessible labels.
- **Email:** the form validates all fields and opens the visitor's default email app with the message drafted. Since no email address was supplied, the recipient is left blank; set your address on the email contact link in `index.html` and adjust the mailto URL in `script.js` if you want it pre-filled. This is a mail-client handoff, not server-side delivery, so it depends on the visitor having an email app configured.
- **Project links:** the project actions currently lead to the contact form and explain that public URLs have not been added. Replace their `href="#contact"` destinations in `index.html` with real demo or repository URLs when you publish those projects.

## Publish with GitHub Pages

1. Create a GitHub repository and add the contents of this `portfolio` folder at the repository root.
2. Push the files to the repository's default branch.
3. In the repository, open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**, select the default branch and the `/(root)` folder, then save.
5. After GitHub Pages finishes deploying, open the URL shown in the Pages settings. A custom domain can be configured there later.

All asset paths are relative, so the site works from a repository root or a GitHub Pages project subpath.