# Portfolio: "100+ minds" cursor-swarm theme

Plain HTML, CSS and JavaScript. Nothing to install and no build step.

## Run it locally

```bash
cd new-portfolio
python3 -m http.server 5178
```

Then open http://127.0.0.1:5178. The page has to be served this way: opening `index.html`
directly from the folder will not load the scripts.

## Put in your own content

Every word on the site is in **`js/content.js`**. Anything marked `PLACEHOLDER` is sample
text, so replace it with yours:

- `person`: your name, full name, initials (the cursors spell these out in the intro) and location
- `hero.bio`, `about.lead`: your intro and about text
- `expertise.groups`: your skills. Each skill lists the other skills it connects to.
- `projects.items`: your 3 featured projects (problem, solution, stats, stack, links)
- `lab.items`, `record`, `contact.rows`: smaller projects, experience, milestones, certificates and links

Inside any text you can use:
- `{blue:some words}` for a highlighter mark (`blue`, `green`, `peach`, `pink`, `lime`)
- `{ul-pink:some words}` for a hand-drawn underline (any colour name from `css/tokens.css`)

## Put in your own photos

Put your files in `assets/images/` (and `assets/video/`), then change the paths in
`content.js` → `images`:

| Where | Key | Best file |
|---|---|---|
| Hero, right side | `images.hero` | A cut-out photo (PNG with a transparent background), portrait shape, about 900 × 1100 |
| About, left card | `images.about` | A portrait photo, 4:5 (for example 800 × 1000) |
| About, moving version | `images.aboutVideo` | Optional. A short muted MP4 loop (for example you waving). The photo shows until it loads. |

Also add your CV as `assets/resume.pdf`, or change the résumé links in `content.js`.

## Change the look

All colours, fonts, sizes and timings are in **`css/tokens.css`**.

## Files

```
index.html          page shell
css/tokens.css      theme values
css/base.css        shared pieces: nav, buttons, highlights, underlines, selection frames, loader
css/sections.css    each section's layout and motion, plus mobile rules
js/content.js       ALL text and image paths
js/render.js        builds the page from content.js
js/swarm.js         the cursor engine (canvas)
js/formations.js    shapes the cursors form: frames, crowds, your initials
js/main.js          decides where the cursors go in each section
js/intro.js         the opening sequence
js/reveal.js        scroll reveals and counting numbers
js/skills.js        the "Everything connects" hover graph
js/process.js       the pinned "One idea" steps
js/nav.js           active menu item and the 03 / 07 counter
```

## Behaviour notes

- Visitors who turn on "reduce motion" in their system settings get no intro and no cursors,
  and all content appears straight away.
- On phones the swarm uses about half as many cursors, and the top menu links are hidden.
- Press **Esc** or **Skip intro** to jump past the opening.
