# Reich Lab Website

Website for the Reich Lab (Behavioral Neuroscience Lab), Ramapo College of New Jersey.
It is a plain static site (HTML, CSS, JavaScript) with no build step, hosted on GitHub Pages.

**Live site:** https://reichneurolab.github.io

## Updating the live site
1. Edit the files below.
2. Commit and push to the `main` branch.
3. GitHub Pages republishes automatically, usually within a minute.

## Where to edit things

| To change… | Edit |
|---|---|
| Accepting / not accepting students, recruiting term, contact email | `js/site.js` (the `LAB` settings at the top) |
| People (PI, staff, students, alumni, photos, projects) | `js/people-data.js` |
| Publications, preprints, posters | `js/publications-data.js` |
| Research text | `research.html` |
| Join the Lab text | `join.html` |
| Colors and fonts | `css/style.css` (variables at the top) |

## Adding things
- **Person photo:** put it in `images/people/` and set `photo: "images/people/name.jpg"` (square works best).
- **Poster:** put the image or PDF in `images/posters/`, then add an entry in `js/publications-data.js` with `link` and `image` pointing to it.
- **Paper PDF:** put it in `papers/` and set the entry's `link`.
- **Project titles:** add them to a person's `projects: [ ... ]` list. Titles used by several people are defined once in the `P` list at the top of `js/people-data.js`.

## Image credits
- CB1 / brain-section confocal image (home page): Tarzerind, Wikimedia Commons, CC BY-SA 4.0
- Rat hippocampus confocal image (Research page and page headers): GerryShaw / EnCor Biotechnology, Wikimedia Commons, CC BY-SA 3.0
- Lab rat in gloved hands: Janet Stephens / National Cancer Institute, public domain
- Lab rig photo and Dr. Reich's portrait: Ramapo College website
- Team, lab and conference photos and posters: Reich Lab

The Wikimedia and Ramapo images are linked from their original sites rather than stored here. If one of those sites moves a file, that picture will break; saving a copy into `images/` avoids this.
