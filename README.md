# Gauri Singh — portfolio

A standalone responsive portfolio built with plain HTML, CSS and JavaScript. It requires no framework, package installation or build step.

## Preview locally (Windows)

Extract this ZIP into a separate folder. In VS Code open that folder. Open index.html in your browser, or run in PowerShell:

    py -m http.server 8000

Visit http://localhost:8000. The portfolio works offline except for external links.

## Existing assets to retain

The existing public website exposes these paths. This package does not include their bytes:
- images/profile.png — copy your existing profile image to this exact path. The page falls back to a monogram if the file is missing.
- files/resume.pdf — retain or replace with your current resume. Until you add it, the resume links will not resolve.

No fake social links or project photos are included. All project illustrations are conceptual and labelled as such, rendered with CSS.

## Integrate into your GitHub Pages repo — only when ready

1. Clone your existing gaurisingh29.github.io repo, or open the local clone.
2. Back up the current version and create a new branch for the redesign, e.g.:

       git checkout -b portfolio-redesign

3. Copy index.html, style.css, script.js, and .nojekyll into the root of that clone. Retain your existing images/ and files/ directories. Do not delete your existing site files while testing.
4. Check GitHub Pages settings (Settings > Pages). If a Jekyll deployment workflow is configured, do not merge/publish until you have confirmed a static branch-based deployment or adjusted the workflow to upload the static site. .nojekyll disables automatic Jekyll processing in branch-based Pages. Existing Jekyll-generated pages may no longer be served, so preserve any pages you still need as static HTML or migrate them first.
5. Review project details, lab notes, photo and résumé links. Preview locally. Commit and push the new branch when you're ready:

       git add index.html style.css script.js .nojekyll
       git commit -m "Build custom engineering portfolio"
       git push -u origin portfolio-redesign

6. Open a pull request into your current publishing branch, review the changes, then merge only when you approve publishing. Keep the old branch/commit available for rollback.

Nothing has been pushed, published or overwritten by this package.

## Editing

- index.html: bio, project descriptions, project statuses, notes and links
- style.css: layout, ivory/sage palette, illustrations and responsive design
- script.js: persisted dark mode, mobile navigation, project filters and gentle reveal animation

### Content review

Public bio, IIT Kanpur affiliation, ARIITK and Electronics Club roles, email, GitHub account, photo path and résumé path were taken from the existing site. Project progress is based on your previously described work, not independently audited. Prior work is not labelled complete without confirmation; ongoing projects have explicit milestones. Review the proposed narrative and lab-note wording before publishing, because they are drafted in your voice.
