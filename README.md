# Alex Morgan Portfolio Template

A minimalist, mobile-first portfolio website template built with semantic HTML, plain CSS, and a small vanilla JavaScript file. It uses a black, off-white, and muted amber palette with no external libraries or icon dependencies.

## Folder structure

```text
.
├── assets/
│   ├── documents/       # CV, case studies, and downloadable files
│   ├── fonts/           # Optional local font files
│   └── images/          # Project images and other visual assets
├── css/
│   ├── main.css         # Base styles and component styles
│   ├── responsive.css   # Mobile and responsive layout rules
│   └── variables.css    # Colors, fonts, spacing, and shared values
├── js/
│   └── main.js          # Navigation, year, and demo form feedback
└── index.html
```

## Add your images

Three simple SVG placeholders are included in `assets/images/` as `project-01.svg`, `project-02.svg`, and `project-03.svg`, so the page renders immediately. Replace them with JPG, PNG, or WebP files using clear names such as `project-01.jpg`, then update the corresponding `src` values in `index.html` and write useful `alt` text for each image.

## Change the colors

Edit the custom properties at the top of `css/variables.css`. The main palette is:

```css
--color-ink: #0A0A0A;
--color-paper: #F5F5F3;
--color-accent: #C9A227;
```

To use the soft slate blue option instead, change `--color-accent` to `#4A6FA5`. The rest of the site picks up the change automatically.

## Add a project

In `index.html`, copy one complete `<article class="project-card">...</article>` block inside `.project-grid`. Update the image path, image `alt` text, category, title, description, and project link. If you add a fourth project, the grid will wrap automatically on larger screens.

## Customize the content

Replace the name, bio, skills, email address, project details, and page title in `index.html`. The contact form currently shows a local confirmation message; connect its submit handler in `js/main.js` to your preferred form service or backend before publishing.

## Run locally

Open `index.html` in a browser, or serve the folder with any static web server. No build step or package installation is required.
