<h1 align="center">Mahalingam M · Portfolio</h1>

<p align="center">
  AI / ML practitioner · Data Science @ IIT Madras · AI Quality Specialist @ Outlier AI
</p>

<p align="center">
  <a href="https://github.com/Maha-lingam07">GitHub</a> ·
  <a href="https://www.linkedin.com/in/mahalingam-2k02/">LinkedIn</a> ·
  <a href="https://www.kaggle.com/mahalingam07">Kaggle</a> ·
  <a href="https://huggingface.co/mahalingam-07">Hugging Face</a> ·
  <a href="mailto:maha2k002@gmail.com">Email</a>
</p>

<p align="center">
  <img alt="Portfolio home page" src="./Images/preview.png" width="900" />
</p>

## About

My personal portfolio: the projects I've built, where I've worked and studied, my certifications, and the creative work I do away from the keyboard. It's a single-page React app with a dark, animated look: an animated logo, scroll-triggered reveals, tilting project cards, and a scrolling skills strip.

## Sections

| Page | What's on it |
| --- | --- |
| **Home** | Introduction, quick stats, and my skillset grouped by what I do (Machine Learning, Generative AI & LLMs, Data & Analytics, Build & Ship) |
| **Projects** | My six best projects as cards, followed by a list of other projects |
| **Journey** | Experience and education on one timeline |
| **Certifications** | Microsoft, IBM, LinkedIn Learning and Google Cloud credentials |
| **Beyond Code** | Photography, drawings and hands-on making, with a filterable gallery |

## Built with

- React 17 and React Router
- React Bootstrap
- react-tsparticles, react-parallax-tilt and typewriter-effect for motion
- react-icons
- Space Grotesk and Sora from Google Fonts

## Run it locally

You need [Node.js](https://nodejs.org/) installed.

```bash
npm install
npm start        # dev server at http://localhost:3000
npm run build    # production build in ./build
npm test         # run the tests
```

## Editing the content

All text lives in **`src/data/content.js`**, so you rarely need to touch the components.

- **Profile, intro and stats:** `profile` and `about`
- **Skills:** `skillGroups` and `dailyDrivers`
- **Projects:** `featuredProjects` (keep it to six) and `otherProjects`
- **Experience and education:** `journey`
- **Certifications:** `certifications`
- **Gallery:** `gallery`

### Adding images

1. Put project screenshots in `src/Assets/Projects/` and photos or drawings in `src/Assets/Gallery/`.
2. Import the file at the top of `content.js`, for example `import nobg from "../Assets/Projects/nobg.png";`
3. Set it on the entry: `image: nobg` for a project, or `src: nobg` for a gallery item.

Projects without an image get a generated cover, and gallery categories with no items show a "coming soon" tile.

## Project structure

```
src/
├── data/content.js      # all portfolio content
├── components/
│   ├── Home/            # hero, intro, skillset
│   ├── Projects/        # project cards and page
│   ├── Resume/          # Journey timeline
│   ├── Certifications.js
│   ├── Portfolio.js     # Beyond Code gallery
│   ├── Logo.js          # animated logo
│   └── ...              # navbar, footer and animation helpers
├── Assets/              # images and tech icons
├── style.css            # base layout
└── revamp.css           # theme, components and animations
```

## Credits

I built this site on top of [this open-source portfolio template](https://github.com/soumyajit4419/Portfolio) and redesigned and rewrote it with the help of Claude.
