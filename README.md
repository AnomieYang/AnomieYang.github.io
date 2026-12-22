# Lulin Yang — Personal website (v2)

A static HTML/CSS/JavaScript website, with no paid services, external fonts, build dependencies or Mobirise code. Open `index.html` in a browser to preview it offline.

## Setup
1. Confirm GitHub Desktop is on `website-v2` (not `main`).
2. Extract the ZIP. Copy the contents of the extracted directory directly into your existing local repository, replacing `index.html` and `README.md` when prompted. Include `.nojekyll` (hidden on macOS; press Command+Shift+Period in Finder to show hidden files). Do not replace/delete `.git`.
3. The old `assets/`, `page1.html` and `project.mobirise` are not used by the new site. Keep a local copy of any photographs or documents you want. Remove these old files from the new branch only if you have checked that nothing needs to be retained.
4. Double-click `index.html`. Test navigation and narrow browser widths. No server needed.
5. When satisfied, commit to `website-v2` in GitHub Desktop and Push origin. Remember that a public repository's branch contents are public even before Pages deployment.
6. To publish the new site, open the repository Settings > Pages, choose Deploy from a branch, `website-v2`, `/ (root)`, then Save. To roll back, choose `main` again.

## Edit content
- `index.html`: biography, interests, recent activities.
- `research.html`: project descriptions. The small illustrations on the home page are decorative, not data plots.
- `publications.html`: add verified publication records and DOI/preprint links. No publication status has been inferred.
- `talks.html`: verify conference titles and talk titles before publishing.
- `cv.html`: add education, service and downloadable CV when ready.
- `style.css`: shared design; color variables at the top.
- `script.js`: optional profile photograph. Copy a photo as `site-assets/images/profile.jpg` and change `hasProfilePhoto` to `true`. The LY monogram is the default.
- To add a CV, place `CV.pdf` under `site-assets/documents/`, and replace the placeholder paragraph under Full CV in `cv.html` with `<a class="button-link" href="site-assets/documents/CV.pdf">Download CV (PDF)</a>`.
- The sidebar and footer are repeated in each HTML page so all navigation works offline. Update each HTML file if changing navigation or profile text.

Draft biographical text and conference entries are based on previously discussed information. Check them before publishing. No private contact details, unpublished numerical results or files are included.
