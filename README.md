# Gauri Singh : Engineering Portfolio

My engineering portfolio is hosted at [gaurisingh29.github.io](https://gaurisingh29.github.io/).

This README is a maintenance manual. Edit the HTML and CSS themselves to change the published website. This guide is a reference for maintaining and expanding the website using HTML, CSS, JavaScript and GitHub Pages. 
No Jekyll, React, npm, database or build step is required.

---

## Contents

1. [How the website works](#1-how-the-website-works)
2. [Folder structure](#2-folder-structure)
3. [Previewing and editing locally](#3-previewing-and-editing-locally)
4. [HTML essentials](#4-html-essentials)
5. [Understanding file paths](#5-understanding-file-paths)
6. [Adding a new section on the same page](#6-adding-a-new-section-on-the-same-page)
7. [Creating a completely new page](#7-creating-a-completely-new-page)
8. [Adding links and navigation](#8-adding-links-and-navigation)
9. [Adding images to an existing page](#9-adding-images-to-an-existing-page)
10. [Image layouts and styling](#10-image-layouts-and-styling)
11. [Profile photo, résumé and favicon](#11-profile-photo-résumé-and-favicon)
12. [Adding and updating projects](#12-adding-and-updating-projects)
13. [Writing and publishing blog posts](#13-writing-and-publishing-blog-posts)
14. [Technical blog formatting](#14-technical-blog-formatting)
15. [Colours, fonts and spacing](#15-colours-fonts-and-spacing)
16. [Dark mode and shared JavaScript](#16-dark-mode-and-shared-javascript)
17. [Making pages mobile-friendly](#17-making-pages-mobile-friendly)
18. [Accessibility, performance and privacy](#18-accessibility-performance-and-privacy)
19. [Git and GitHub Pages workflow](#19-git-and-github-pages-workflow)
20. [Troubleshooting](#20-troubleshooting)
21. [Quick reference](#21-quick-reference)

## 1. How the website works

| File type | Role | Example |
|---|---|---|
| HTML | Structure and content | `<h1>My project</h1>` |
| CSS | Appearance and layout | `h1 { color: var(--accent); }` |
| JavaScript | Interactive behaviour | Theme switching, menus, filters |
| PNG/JPG/WebP | Images | Project photos, diagrams |
| PDF | Downloadable documents | Résumé or project reports |
| Markdown | Documentation | This README |

The browser loads the HTML, then requests any CSS, JavaScript and images referenced by it. GitHub Pages serves those files publicly. Changing the README does **not** change the webpage; it is documentation visible on GitHub.

## 2. Folder structure

A recommended structure as the portfolio grows:

```text
gaurisingh29.github.io/
├── .git/                     # Hidden Git history
├── .nojekyll                 # Keeps the site plain/static
├── index.html                # Main homepage
├── style.css                 # Shared colours, typography, layout
├── script.js                 # Existing homepage interactions
├── favicon.svg               # Browser tab icon (if added)
├── README.md
├── images/
│   ├── profile.png
│   ├── projects/
│   │   ├── deskbot.jpg
│   │   ├── fpga-board.jpg
│   │   └── riscv-waveform.png
│   └── blog/
│       └── mac-waveform.png
├── files/
│   └── resume.pdf
├── blog/
│   ├── index.html            # Listing of articles
│   ├── blog.css              # Blog-specific styling
│   ├── learning-verilog.html
│   └── cnn-on-fpga.html
└── projects/
    ├── deskbot.html
    └── fpga.html
```

These files and folders are examples, create only what you need. Keep names lowercase, use hyphens instead of spaces, and match the extension exactly. GitHub Pages is case-sensitive even when Windows is not.

## 3. Previewing and editing locally

Open PowerShell:

```powershell
cd C:\Projects\gaurisingh29.github.io
code .
```

In VS Code, install the Live Server extension if you want automatic refreshing, then right-click `index.html` and select Open with Live Server.

Alternatively, use the Python installation already on the Windows machine:

```powershell
py -m http.server 8000
```

Open http://localhost:8000/. For the blog, visit http://localhost:8000/blog/.

Stop the server using Ctrl+C. A local server is preferable to opening files directly because website URLs and shared browser storage behave more like they will online.

Useful VS Code shortcuts:

| Shortcut | Purpose |
|---|---|
| Ctrl+S | Save changes |
| Ctrl+F | Search current file |
| Ctrl+Shift+F | Search all project files |
| Shift+Alt+F | Format HTML/CSS/JS using configured formatter |
| Ctrl+Space | Trigger suggestions |
| Ctrl+` | Toggle terminal |
| F12 (in browser) | Open developer tools |
| Ctrl+F5 (in browser) | Hard refresh |

The browser's Inspect tool lets you temporarily test CSS. Your changes in Inspect disappear when you reload; copy successful adjustments into the actual CSS file.

## 4. HTML essentials

Most visible content sits between opening and closing tags:

```html
<h1>Page title</h1>
<h2>Section title</h2>
<h3>Subsection title</h3>
<p>A paragraph with <strong>bold</strong> and <em>italic</em> text.</p>

<ul>
    <li>First bullet</li>
    <li>Second bullet</li>
</ul>

<ol>
    <li>Step one</li>
    <li>Step two</li>
</ol>

<!-- This is a comment, invisible on the webpage. -->
```

A `class` describes a reusable style; an `id` identifies one unique element:

```html
<section id="research" class="section">
    <h2>Research interests</h2>
    <p>Hardware, robotics and computational engineering.</p>
</section>
```

CSS uses a dot for classes and a hash for IDs:

```css
.section {
    padding-top: 45px;
}

#research {
    scroll-margin-top: 90px;
}
```

Use one main `h1` per page, then logical heading levels. Use `<section>` for groups of related content and `<article>` for self-contained articles or project cards. Images are void elements: `<img>` does not need a closing tag.

The `<head>` holds page title, styles, scripts and metadata. The `<body>` holds visible content.

## 5. Understanding file paths

This is especially important when adding a new page in a folder.

| Current file | Target file | Correct path |
|---|---|---|
| index.html | style.css | `style.css` |
| index.html | images/profile.png | `images/profile.png` |
| index.html | blog/index.html | `blog/` (via local web server) or `blog/index.html` |
| blog/index.html | style.css | `../style.css` |
| blog/index.html | blog/blog.css | `blog.css` |
| blog/index.html | images/profile.png | `../images/profile.png` |
| blog/index.html | index.html | `../index.html` |
| blog/learning-verilog.html | blog/index.html | `index.html` |
| blog/learning-verilog.html | images/blog/mac-waveform.png | `../images/blog/mac-waveform.png` |
| blog/posts/example.html | style.css | `../../style.css` |

- `./` means current folder.
- `../` means go up one folder.
- `../../` means go up two folders.
- `/images/profile.png` starts at the website's root; it works on the user-site domain and root-server preview, but relative paths are more portable.
- Use forward slashes, not Windows backslashes.

CSS `url(...)` paths are relative to the CSS file itself, not the HTML document.

## 6. Adding a new section on the same page

Suppose you want to add an Achievements section to your homepage.

1. Open `index.html`.
2. Locate the existing `<main>` element.
3. Insert this before the contact section (or wherever you want it displayed):

```html
<section id="achievements" class="section">
    <div class="section-heading">
        <div>
            <p class="eyebrow">ACHIEVEMENTS</p>
            <h2>Things worth remembering.</h2>
        </div>
    </div>

    <p>Describe your achievements here.</p>

    <ul>
        <li>Competition or award</li>
        <li>Mentorship or research experience</li>
    </ul>
</section>
```

4. Add a navigation link inside the existing `<nav id="nav">`:

```html
<a href="#achievements">Achievements</a>
```

The hash link scrolls to the element with that ID on the same page. Choose unique IDs without spaces. If you rename the section ID, update any links referencing it.

You can use this same pattern for experience, education, gallery, activities, coursework, awards, resources or research interests.

## 7. Creating a completely new page

For a separate Research page, create `research/index.html`. Visiting `https://gaurisingh29.github.io/research/` will load this file.

The reusable template below uses your existing global stylesheet and works independently of the homepage JavaScript.

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Research interests and experiments by Gauri Singh.">
    <title>Research | Gauri Singh</title>

    <!-- Go up one folder to access shared assets. -->
    <link rel="stylesheet" href="../style.css">
    <link rel="icon" href="../favicon.svg">

    <!-- Apply the existing saved theme before rendering. -->
    <script>
        try {
            const theme = localStorage.getItem("gauri-theme");
            if (theme) {
                document.documentElement.dataset.theme = theme;
            } else if (matchMedia("(prefers-color-scheme: dark)").matches) {
                document.documentElement.dataset.theme = "dark";
            }
        } catch (error) {}
    </script>
</head>

<body id="top">

    <header class="site-header">
        <div class="nav-wrap">
            <a class="brand" href="../index.html">
                <span class="brand-mark">g<span>.</span></span>
                <span>gauri singh</span>
            </a>

            <!-- Simple visible links, including on mobile. -->
            <div class="page-links">
                <a href="../index.html">Home</a>
                <a href="../blog/">Blog</a>
            </div>
        </div>
    </header>

    <main class="container">
        <section class="section">
            <div class="section-heading">
                <div>
                    <p class="eyebrow">RESEARCH</p>
                    <h1>Research interests.</h1>
                </div>
            </div>

            <p>Write the content of your new page here.</p>
        </section>
    </main>

    <footer class="footer container">
        <a href="../index.html">← Back to home</a>
        <span>Gauri Singh</span>
    </footer>

</body>
</html>
```

Add this once to the bottom of your root `style.css`:

```css
.page-links {
    display: flex;
    flex-wrap: wrap;
    gap: 16px;
    align-items: center;
    font-size: 13px;
    color: var(--muted);
}

@media (max-width: 640px) {
    .page-links {
        justify-content: flex-end;
        gap: 10px;
    }
}
```

Add the corresponding link to your homepage navigation:

```html
<a href="research/">Research</a>
```

If instead you create `research.html` directly next to `index.html`, use `href="research.html"` and remove the `../` prefixes in this template.

To create separate Projects, About, Gallery or Resources pages, duplicate this template and change the title, metadata, links and body. The plain template intentionally avoids loading the original homepage script, which expects certain elements to exist.

## 8. Adding links and navigation

```html
<!-- Link within the current page -->
<a href="#projects">Projects</a>

<!-- Link from a blog page to the homepage projects section -->
<a href="../index.html#projects">Projects</a>

<!-- Link to another page -->
<a href="blog/">Read my blog</a>

<!-- External link, new tab -->
<a href="https://github.com/gaurisingh29"
   target="_blank" rel="noopener">
    GitHub ↗
</a>

<!-- Email link -->
<a href="mailto:your-email@example.com">Email me</a>

<!-- Styled primary button: this navigates to another page -->
<a class="button primary" href="blog/">Read articles ↗</a>

<!-- Open a document -->
<a href="files/resume.pdf" target="_blank" rel="noopener">
    View résumé
</a>
```

All pages need their navigation links updated independently unless you generate them from a shared template. Plain HTML does not automatically share navigation across files. A button is for an action (e.g. toggling dark mode); a link is for navigation.

## 9. Adding images to an existing page

### Basic image

1. Create the `images` folder if it does not already exist.
2. Copy your photo into it as `deskbot.jpg`.
3. Open `index.html` and place an image at the location where you want it to appear:

```html
<p>Here is my ESP32 desk companion prototype.</p>

<img src="images/deskbot.jpg"
     alt="DeskBot prototype with a round display"
     class="content-image"
     loading="lazy">

<p>Next, I plan to integrate a microphone and speaker.</p>
```

This inserts the actual image on the same webpage, between the two paragraphs.

Add this to the bottom of `style.css` once:

```css
.content-image {
    display: block;
    max-width: 100%;
    height: auto;
    margin: 20px auto;
    border-radius: 8px;
}
```

For an image on `blog/learning-verilog.html`, use:

```html
<img src="../images/blog/mac-waveform.png"
     alt="GTKWave simulation of a MAC module"
     class="content-image"
     loading="lazy">
```

Remember: the same physical image file can be reused on multiple pages.

### Image with a caption

Use a figure for a prototype photo, plot, circuit diagram or screenshot:

```html
<figure class="image-figure">
    <img src="images/deskbot.jpg"
         alt="ESP32-S3 prototype connected to a round LCD"
         loading="lazy">
    <figcaption>
        DeskBot — initial display bring-up and firmware testing.
    </figcaption>
</figure>
```

```css
.image-figure {
    margin: 26px 0;
}

.image-figure img {
    display: block;
    width: 100%;
    height: auto;
    border-radius: 8px;
    border: 1px solid var(--line);
}

.image-figure figcaption {
    margin-top: 8px;
    font-size: 13px;
    color: var(--muted);
    text-align: center;
}
```

### Image that opens full size when clicked

```html
<a href="images/riscv-waveform.png" target="_blank" rel="noopener">
    <img src="images/riscv-waveform.png"
         alt="RISC-V ALU simulation waveform; open full size"
         class="content-image">
</a>
```

This is particularly useful for detailed timing diagrams, PCB layouts and schematics.

## 10. Image layouts and styling

### Resize an image without cropping

```html
<img src="images/deskbot.jpg"
     alt="DeskBot"
     class="small-image">
```

```css
.small-image {
    display: block;
    width: 100%;
    max-width: 320px;
    height: auto;
    margin: 20px auto;
    border-radius: 8px;
}
```

### Two images on the same row (responsive gallery)

```html
<div class="image-grid">
    <figure class="image-figure">
        <img src="images/projects/deskbot.jpg" alt="DeskBot prototype">
        <figcaption>DeskBot hardware</figcaption>
    </figure>

    <figure class="image-figure">
        <img src="images/projects/fpga-board.jpg" alt="FPGA development board">
        <figcaption>FPGA experiments</figcaption>
    </figure>
</div>
```

```css
.image-grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 18px;
}

.image-grid figure {
    margin: 0;
}

@media (max-width: 640px) {
    .image-grid {
        grid-template-columns: 1fr;
    }
}
```

Add more figure elements for additional images. Change `repeat(2, ...)` to `repeat(3, ...)` for a three-column desktop gallery.

### Text next to an image

```html
<div class="image-text">
    <div>
        <h3>DeskBot</h3>
        <p>An embedded desk companion built using the ESP32-S3.</p>
        <p>Write the project story here.</p>
    </div>

    <img src="images/projects/deskbot.jpg"
         alt="DeskBot prototype"
         loading="lazy">
</div>
```

```css
.image-text {
    display: grid;
    grid-template-columns: 1fr 1fr;
    gap: 30px;
    align-items: center;
    margin: 30px 0;
}

.image-text img {
    width: 100%;
    height: auto;
    border-radius: 8px;
}

@media (max-width: 640px) {
    .image-text {
        grid-template-columns: 1fr;
    }
}
```

Reverse the HTML order of the two children to place the image on the left.

### Crop versus fit

To create equally sized image cards:

```css
.project-photo {
    display: block;
    width: 100%;
    aspect-ratio: 16 / 9;
    object-fit: cover;
    object-position: center;
}
```

- `object-fit: cover` fills the area, potentially cropping its edges.
- `object-fit: contain` shows all of the image, possibly leaving empty space.
- `height: auto` with width constrained keeps the original aspect ratio.

Use contain or auto height for graphs and waveforms so important labels are never cropped.

## 11. Profile photo, résumé and favicon

### Profile photo

The original homepage already uses:

```html
<img id="profile-photo" src="images/profile.png"
     alt="Gauri Singh" width="360" height="360">
```

Copy a real photo to that exact path, or change the src to match your chosen filename. Keep the ID if you want the original JavaScript's fallback behaviour. The existing `.portrait` and `.portrait img` rules control the framing. If you do not want a photo at all, remove the image element and retain the monogram.

### Résumé

Create `files/resume.pdf`. The original homepage links to that path. Update both the hero and contact résumé links if you change the name. Remove those links if you have not uploaded a résumé yet. Review the document for private details before publishing.

### Tab icon (favicon)

A favicon is different from the logo inside the webpage. Create `favicon.svg` in the root directory:

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64">
    <rect width="64" height="64" rx="14" fill="#35513b"/>
    <text x="32" y="44" font-size="40" font-family="Georgia"
          text-anchor="middle" fill="#fffdf7">g.</text>
</svg>
```

Change the colours and text to your own design. Inside the homepage's head:

```html
<link rel="icon" type="image/svg+xml" href="favicon.svg">
```

Inside a blog article's head:

```html
<link rel="icon" type="image/svg+xml" href="../favicon.svg">
```

PNG is also fine; change the type and filename accordingly. If the old favicon stays visible, hard refresh or test a private window.

### Logo and tab title

Search for `class="brand-mark"` in your homepage to change its visible brand. Search `<title>` to change the browser tab title. Change the hero's `<h1>` separately; these are independent.

## 12. Adding and updating projects

Inside the homepage, search for `class="project-grid"`. Each project is a separate article. Duplicate one, then edit its data-category, unique ID, content, image and links.

```html
<article class="project-card" id="my-new-project"
         data-category="embedded">

    <img class="project-photo" src="images/projects/deskbot.jpg"
         alt="DeskBot hardware prototype" loading="lazy">

    <div class="project-body">
        <div class="project-meta">
            <span>EMBEDDED SYSTEMS</span>
            <span class="state progress">In progress</span>
        </div>

        <h3>DeskBot</h3>

        <p>A custom ESP32-based desk companion.</p>

        <div class="milestone">
            <strong>Milestone:</strong> Display driver bring-up.
        </div>

        <div class="tags">
            <span>ESP32</span>
            <span>ESP-IDF</span>
            <span>C</span>
        </div>

        <a class="card-link" href="projects/deskbot.html">
            Project details ↗
        </a>
    </div>
</article>
```

The image uses the CSS from section 10. Original project cards contain CSS-drawn concept illustrations in `.project-art`. You can replace the entire relevant `.project-art` block with the image element above without changing the remaining card.

Original filter values: `embedded`, `digital`, `robotics`, `research`. Use `data-category="embedded robotics"` for a card that should match both categories. To add a new category, add a corresponding button to the existing filter row:

```html
<button class="filter" type="button"
        data-filter="electronics" aria-pressed="false">
    Electronics
</button>
```

Set one or more corresponding cards' data-category to include electronics. The original filter script compares these exact strings.

For completed projects, update both status text and style. Add to CSS:

```css
.state.completed {
    color: var(--strong);
    background: var(--wash);
    border-color: var(--accent);
}
```

Then change the badge:

```html
<span class="state completed">Completed</span>
```

Only mark a project completed when its actual deliverable is complete.

## 13. Writing and publishing blog posts

Your blog has two layers:

- `blog/index.html`: a manually maintained list of published posts.
- Each article: a separate HTML file, e.g. `blog/learning-verilog.html`.

### Step A — make a new article

Create `blog/mac-on-fpga.html`. The following is a complete starter page that uses both stylesheets and the same dark-mode setting:

```html
<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="Notes on multiply-accumulate units and FPGA inference.">

    <title>MAC on FPGA | Gauri Singh</title>

    <link rel="stylesheet" href="../style.css">
    <link rel="stylesheet" href="blog.css">
    <link rel="icon" href="../favicon.svg">

    <script>
        try {
            const theme = localStorage.getItem("gauri-theme");
            if (theme) {
                document.documentElement.dataset.theme = theme;
            } else if (matchMedia("(prefers-color-scheme: dark)").matches) {
                document.documentElement.dataset.theme = "dark";
            }
        } catch (error) {}
    </script>
</head>

<body>

    <main class="blog-container">
        <a class="back-link" href="index.html">← All articles</a>

        <header class="blog-header">
            <p class="eyebrow">DIGITAL DESIGN</p>
            <h1>Understanding the MAC unit.</h1>
            <p>Gauri Singh · 21 December 2026</p>
        </header>

        <article class="article-content">
            <p>
                A multiply-accumulate unit is a useful building
                block for neural networks.
            </p>

            <h2>What is a MAC?</h2>

            <p>It multiplies two values and adds a third value.</p>

            <pre><code>assign y = a * b + c;</code></pre>

            <h2>Simulation results</h2>

            <!-- Add an actual screenshot before uncommenting.
            <figure class="image-figure">
                <img src="../images/blog/mac-waveform.png"
                     alt="MAC testbench waveform">
                <figcaption>Simulation in GTKWave.</figcaption>
            </figure>
            -->

            <h2>What I learned</h2>
            <p>Replace this with your own learning and results.</p>

            <p>
                <a class="read-link" href="index.html">
                    ← Return to the journal
                </a>
            </p>
        </article>
    </main>

    <footer class="blog-footer">Gauri Singh</footer>

</body>
</html>
```

Update the date, title, description and content before publishing. The example is a starter, not a finished technical article.

### Step B — add the article to your blog index

In `blog/index.html`, inside `.blog-list`, add:

```html
<article class="blog-post">
    <div class="blog-meta">
        <span>DIGITAL DESIGN</span>
        <time datetime="2026-12-21">21 December 2026</time>
    </div>

    <h2><a href="mac-on-fpga.html">Understanding the MAC unit</a></h2>
    <p>Notes on arithmetic, bit widths and FPGA inference.</p>

    <a class="read-link" href="mac-on-fpga.html">
        Read article ↗
    </a>
</article>
```

Place your newest article above older articles. Do not link to an article until the file exists.

### Step C — style the blog

If you have already created `blog/blog.css`, keep it and add only the missing rules. Here is a compact baseline:

```css
.blog-container {
    max-width: 850px;
    width: calc(100% - 48px);
    margin: 60px auto;
}

.blog-header {
    margin: 40px 0;
    padding-bottom: 30px;
    border-bottom: 1px solid var(--line);
}

.blog-header h1 {
    font-family: var(--serif);
    font-size: clamp(2.5rem, 6vw, 4.5rem);
    line-height: 1.1;
}

.blog-header p, .blog-post p {
    color: var(--muted);
    margin: 12px 0;
}

.blog-post {
    padding: 28px 0;
    border-bottom: 1px solid var(--line);
}

.blog-meta {
    display: flex;
    justify-content: space-between;
    flex-wrap: wrap;
    gap: 10px;
    color: var(--accent);
    font: 11px var(--mono);
}

.blog-post h2 {
    margin: 12px 0;
}

.read-link, .back-link {
    color: var(--strong);
    font-size: 13px;
    font-weight: 600;
}

.read-link:hover, .back-link:hover {
    text-decoration: underline;
}

.blog-footer {
    text-align: center;
    padding: 25px;
    color: var(--muted);
    font-size: 12px;
}

.article-content {
    max-width: 740px;
    margin: 40px auto;
    line-height: 1.9;
    font-size: 17px;
}

.article-content h2 {
    margin: 35px 0 16px;
    font-size: 1.9rem;
}

.article-content h3 {
    margin: 24px 0 12px;
}

.article-content p {
    margin: 0 0 20px;
}

.article-content img {
    max-width: 100%;
    height: auto;
}

@media (max-width: 640px) {
    .blog-container {
        width: calc(100% - 36px);
        margin: 30px auto;
    }
}
```

### Step D — preview and publish

Open the blog listing and click the article link. Test images, mobile width, return navigation and both themes. Commit and push only when the article is ready.

Markdown is great for drafting your posts, but a browser does not automatically turn a .md file into a styled HTML article. You can adopt a Markdown renderer or static-site generator later if you get tired of making pages manually.

## 14. Technical blog formatting

### Code blocks and inline code

```html
<p>The <code>clk</code> input controls the register.</p>

<pre><code>always @(posedge clk) begin
    q &lt;= d;
end</code></pre>
```

Inside HTML code examples, escape characters: write `&lt;` for a less-than sign, `&gt;` for a greater-than sign, and `&amp;` for an ampersand. The browser displays the original characters. This prevents HDL or C++ snippets from being interpreted as tags.

Add to `blog/blog.css`:

```css
.article-content pre {
    background: var(--wash);
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: 18px;
    overflow-x: auto;
    font: 14px/1.6 var(--mono);
    margin: 20px 0;
}

.article-content code {
    font-family: var(--mono);
}

.article-content :not(pre) > code {
    background: var(--wash);
    padding: 2px 5px;
    border-radius: 4px;
}
```

This gives readable monospace code, not automatic language-aware syntax highlighting. A syntax highlighter can be added later.

### Tables

```html
<div class="table-scroll">
    <table>
        <thead>
            <tr><th scope="col">Signal</th><th scope="col">Purpose</th></tr>
        </thead>
        <tbody>
            <tr><td>clk</td><td>Clock</td></tr>
            <tr><td>reset</td><td>Reset</td></tr>
        </tbody>
    </table>
</div>
```

```css
.table-scroll {
    overflow-x: auto;
    margin: 20px 0;
}

.article-content table {
    width: 100%;
    border-collapse: collapse;
    font-size: 14px;
}

.article-content th, .article-content td {
    border: 1px solid var(--line);
    padding: 10px 14px;
    text-align: left;
}

.article-content th {
    background: var(--wash);
}
```

### Equations without external dependencies

For simple equations, use text, subscript and superscript:

```html
<p>y = w<sub>1</sub>x<sub>1</sub> + w<sub>2</sub>x<sub>2</sub> + b</p>
<p>Maximum unsigned n-bit value = 2<sup>n</sup> − 1.</p>
```

Complex LaTeX equations require a math rendering library (such as KaTeX or MathJax) or exported images. Plain HTML does not render LaTeX delimiters automatically.

### Notes, callouts and expandable details

```html
<blockquote>
    A testbench verifies the design; it is not the hardware itself.
</blockquote>

<details>
    <summary>Show the implementation</summary>
    <pre><code>assign y = a * b + c;</code></pre>
</details>
```

```css
.article-content blockquote {
    border-left: 3px solid var(--accent);
    padding: 15px 20px;
    background: var(--wash);
    margin: 24px 0;
}

.article-content summary {
    cursor: pointer;
    font-weight: 600;
}
```

### Video and GIF

```html
<video controls preload="metadata" width="640"
       style="max-width: 100%; height: auto;">
    <source src="../files/deskbot-demo.mp4" type="video/mp4">
    Your browser does not support this video.
</video>

<img src="../images/deskbot-animation.gif"
     alt="DeskBot animated eyes" class="content-image">
```

Add meaningful captions or a text summary for videos. Prefer reasonably compressed media. Do not upload huge ROS bags, datasets or uncompressed videos to the site repo.

## 15. Colours, fonts and spacing

The original stylesheet uses CSS custom properties at the top. Keep your own modified values.

| Variable | Purpose |
|---|---|
| --bg | Main page background |
| --ink | Main text |
| --muted | Secondary text |
| --accent | Accent highlights |
| --strong | Emphasized text and some links |
| --paper | Card and panel background |
| --wash | Lightly tinted backgrounds |
| --line | Borders |
| --button | Primary button background |
| --button-ink | Primary button text |
| --shadow | Shared shadow |
| --serif | Display and heading fonts |
| --sans | Body and navigation fonts |
| --mono | Labels and code |

For example, add a new card style without hardcoding its colours:

```css
.my-card {
    background: var(--paper);
    color: var(--ink);
    border: 1px solid var(--line);
    border-radius: 8px;
    padding: 20px;
}
```

Your blog will inherit the same colours automatically. Some existing CSS-drawn engineering illustrations contain fixed colours and will not all change with the variables.

To change fonts, edit the existing variables in your light-mode root block (keep them available to dark mode):

```css
--serif: Georgia, "Times New Roman", serif;
--sans: system-ui, Arial, sans-serif;
--mono: "Courier New", monospace;
```

If you want a font that is not installed on visitors' computers, provide licensed font files with @font-face or use a web-font service; naming an unavailable font alone does not load it.

Know the difference:
- Margin = space outside the element.
- Padding = space inside its border.
- Gap = spacing between flex/grid children.
- Border-radius = corner rounding.
- Max-width = prevents overly wide content.
- Line-height = readability and vertical space between lines.

Use a class selector for your changes instead of broad selectors like `div` that can unintentionally affect the whole website.

## 16. Dark mode and shared JavaScript

Your original homepage toggles the document's `data-theme` attribute and stores the choice in localStorage under the key `gauri-theme`.

```css
:root {
    /* Your existing light palette. */
}

:root[data-theme=dark] {
    /* Your existing dark palette. */
}
```

The head script in the page templates reads the existing setting so dark mode carries across pages on the same origin when served through a local server or GitHub Pages.

The original `script.js` expects elements including `#theme-toggle`, `#theme-icon`, `#menu-toggle`, `#nav`, and `#year`. Loading that original script unchanged on a simpler blog page can cause JavaScript errors if these elements do not exist.

### Optional independent theme switch on new pages

Use this in the body of each new page:

```html
<button class="icon-button" id="blog-theme-toggle"
        type="button" aria-label="Switch colour theme">
    ☾
</button>
<script>
    const button = document.getElementById("blog-theme-toggle");
    const root = document.documentElement;

    function updateIcon() {
        const dark = root.dataset.theme === "dark";
        button.textContent = dark ? "☀" : "☾";
        button.setAttribute("aria-label", dark
            ? "Switch to light mode" : "Switch to dark mode");
    }

    button.addEventListener("click", () => {
        root.dataset.theme = root.dataset.theme === "dark"
            ? "light" : "dark";
        try {
            localStorage.setItem("gauri-theme", root.dataset.theme);
        } catch (error) {}
        updateIcon();
    });

    updateIcon();
</script>
```

This snippet is for new pages that do not already load a theme toggle script. Keep the theme initialization in the head too. Later, move the common theme code into a shared theme.js file if you want one implementation across pages.

## 17. Making pages mobile-friendly

Always include the viewport meta tag in every page. Avoid wide fixed pixel widths for content.

```css
.responsive-panel {
    width: 100%;
    max-width: 850px;
    margin: 0 auto;
}

@media (max-width: 640px) {
    .responsive-panel {
        padding: 0 16px;
    }
}
```

The original website has mobile rules. Preserve them when modifying CSS. Use browser DevTools responsive/device mode to check widths around 375px, 768px and 1440px. Confirm headings, navigation, article images and code blocks are not overflowing. Code blocks and wide tables should scroll horizontally inside their own containers rather than widen the page.

## 18. Accessibility, performance and privacy

- Write meaningful alt descriptions for important images; decorative images can use `alt=""`.
- Keep text colour contrast high in both themes.
- Use text labels for links, and semantic buttons for actions.
- Keep keyboard focus indicators. Check navigation with Tab and Enter.
- Prefer compressed JPG/WebP for photos, PNG for screenshots or sharp diagrams, SVG for vector icons/diagrams you own or have permission to use.
- Resize huge phone pictures before uploading. Aim for a few hundred kilobytes per typical photo when practical, but keep technical labels readable.
- Use `loading="lazy"` for images farther down the page. Avoid lazy-loading your main hero image if it is an important immediately visible asset.
- Don't commit API keys, private contact information, personal documents, unpublished research, passwords or credentials. Everything served by this public website is accessible to visitors, even if you didn't place a visible link to it.
- If you use pictures from elsewhere, use the correct license and credit when required. Your own prototype photos and simulation screenshots are ideal.

## 19. Git and GitHub Pages workflow

Before editing, ensure you are in the correct repo:

```powershell
cd C:\Projects\gaurisingh29.github.io
git status
git remote -v
git branch --show-current
```

If you have no uncommitted local changes and want to synchronize first:

```powershell
git pull --ff-only
```

If Git reports diverging branches, stop and inspect the history rather than force-pushing.

After changes, preview locally and run:

```powershell
git status
git diff
git add -A
git diff --cached --stat
git commit -m "Add blog article and project images"
git push
```

Review git status and the staged diff summary before committing, especially when adding images and documents.

If you prefer experimenting on a separate branch while keeping your live site unchanged:

```powershell
git switch -c blog-update
# Make edits and preview them locally.
git add -A
git commit -m "Build new engineering journal pages"
git push -u origin blog-update
```

Then open a pull request into the branch GitHub Pages publishes from. Merge only after reviewing the result. Do not assume the live branch is necessarily main; check the repository's Pages settings.

For this static site, the intended deployment is a branch root containing index.html and .nojekyll. Retain .nojekyll and don't re-enable the old AcademicPages workflow unless you deliberately migrate back to Jekyll. After pushing, check the Pages deployment via GitHub's Actions/Pages area. Wait for deployment and hard refresh.

To undo one already-pushed commit safely, inspect the log, then use git revert on the specific commit and push the new revert commit. Avoid git reset --hard and force push unless you understand which changes will be lost.

## 20. Troubleshooting

| Problem | What to check |
|---|---|
| Image is invisible | File really exists, extension is correct, src path relative to HTML is correct, exact capitalization |
| Image works on Windows but not online | Case-sensitive paths on GitHub Pages; check Git tracked the actual file |
| Blog has no styling | blog/index.html should reference ../style.css and blog.css; verify these files exist |
| Link opens 404 | Correct href; target file committed and deployed; directory URL has index.html |
| Dark mode works on home but not blog | Theme init uses same key; script not throwing; pages served under same origin |
| JS stops working | Open F12 > Console; check for missing element IDs or wrong script paths |
| Theme colours only partly change | Some art has fixed colors; check the dark-mode block too; inspect CSS cascade |
| Favicon won't update | Try hard refresh or private window; verify link path |
| All images are cropped | Change object-fit to contain or height to auto |
| Mobile content spills past right edge | Replace wide fixed widths with max-width: 100%; scroll code blocks/tables |
| My new post isn't listed | Add the article entry manually to blog/index.html |
| README changed but site didn't | README is documentation; edit HTML/CSS for visible website changes |
| Changes not visible online | Confirm latest commit pushed, correct publishing branch/root, successful deployment, refresh cache |
| Profile photo missing | Restore images/profile.png or change src, or remove image and use monogram |
| Résumé 404 | Add files/resume.pdf or remove the résumé links |
| Deleted .git | Recover through a fresh clone of the existing repo; do not blindly initialize a new repo over old work |

### Diagnose a broken image or stylesheet

Open DevTools > Network and reload the page. Look for failed requests (often 404). Click the request to see the exact file URL that was attempted. Compare it to the file location in your repository. Most path errors can be fixed this way.

## 21. Quick reference

### Add a new paragraph to the homepage
Edit the appropriate section in index.html and add `<p>Your text</p>`.

### Add a photo to the same page
Copy it into images/ and add `<img src="images/name.jpg" alt="Description" class="content-image">`.

### Add a separate page
Create a new folder with an index.html, include the shared CSS, and link to the folder from the navigation.

### Add a blog article
Create the individual article HTML file, add a listing entry to blog/index.html, preview and push.

### Change colours
Edit the existing root and dark-mode CSS variables rather than hardcode colours in every component.

### Update links
Edit the href attribute; edit the visible text separately.

### Publish
Preview, git status, git add -A, git commit, git push, then confirm deployment.

---

## Before publishing — checklist

- [ ] All headings and project descriptions accurate.
- [ ] Project statuses distinguish completed work from ongoing work.
- [ ] Images visible and correctly captioned.
- [ ] All local paths and external links tested.
- [ ] Résumé is current and safe to publish.
- [ ] Blog links point to real posts.
- [ ] Desktop and mobile layouts checked.
- [ ] Both light and dark modes checked.
- [ ] No credentials or private data committed.
- [ ] Git working tree reviewed and intended changes committed.
- [ ] Latest deployment successful.


