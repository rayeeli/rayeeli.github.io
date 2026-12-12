# Lei Li — Personal Website

A responsive academic website for Lei Li / Rayee, Research Engineer at Tencent YuanBao. The website is in English only.

## Preview locally

Open `index.html` directly, or run:

```sh
python3 -m http.server 8080
```

Then visit `http://localhost:8080`. No build tools or packages are needed.

## Contents

- Research introduction, internship contact invitation, and education
- Seven selected publications with illustrated previews, figure sources, topic filters, and BibTeX tools
- Google Scholar and GitHub profiles, with a “get in touch” link for prospective interns
- Responsive layouts, keyboard access, reduced-motion support

Edit `index.html` for the page structure, `styles.css` for appearance, and `app.js` for publication records and citation tools. The portrait is in `assets/`.

## Public site

The homepage is available at https://rayeeli.github.io/. GitHub Pages publishes the root of the main branch.

## Content sources, checked December 12, 2026

- Google Scholar: https://scholar.google.com/citations?user=A6d9VTAAAAAJ&hl=en
- GitHub: https://github.com/rayeeli
- OpenReview: https://openreview.net/profile?id=%7ELei_Li23
- User-provided LinkedIn and OpenReview screenshots
- User's local CV (`CV_2pages_Lei.pdf`) for dates and research background
- Bernini: https://arxiv.org/abs/2605.22344 and https://bernini-ai.github.io/
- TAR: https://arxiv.org/abs/2611.40947
- Neural Rendering Compiler: https://arxiv.org/abs/2611.34680
- EMAP: https://openaccess.thecvf.com/content/CVPR2024/html/Li_3D_Neural_Edge_Reconstruction_CVPR_2024_paper.html
- Event detection: https://arxiv.org/abs/2311.05494
- Seed2.0: https://arxiv.org/abs/2607.00248
- Seed1.5-VL: https://arxiv.org/abs/2505.07062

The portrait comes from the user's public Scholar profile. The portrait retains its owner’s rights; no blanket reuse license is applied.

The previews in `assets/papers/` use source material from the respective authors. NeurCo shows the compiler overview and dancer example from Figure 2. Event detection uses the complete Figure 2 distillation pipeline. TAR shows the right plot in Figure 1, Seed2.0 uses milestones from Figure 19, and Seed1.5-VL uses the architecture in Figure 1. The Bernini RV2V loop combines the reference daisy photograph with synchronized frames from the input and edited flower clips in the project gallery. EMAP compares the reference room photograph with the edge reconstruction from Figure 1. Select any preview to enlarge it and see its source. Animations include playback controls and start paused when reduced motion is enabled.

TAR and Neural Rendering Compiler are presented as 2026 preprints, not accepted CVPR 2027 papers. ETH master's dates use 2021–2023 as shown in the CV and LinkedIn screenshot; the OpenReview screenshot shows 2021–2024. The bachelor's degree wording follows the local CV; LinkedIn calls it B.Sc. Private phone numbers and unpublished CV materials are not included.

Google Fonts are optional: system fonts provide a fallback if the font service is unavailable. All content and images work locally. Publication rendering and language controls use JavaScript; a Scholar link and basic publication list remain available without it.

## Design and editorial revision

A white page with blue links, compact typography, a consistent publication list, and a small profile photo. Bernini is shown as a regular publication. The shared first authorship is annotated as alphabetical by first name. Seed2.0 and Seed1.5-VL are marked Contributor, with alphabetical ordering noted; the published bibliographic author entries remain unchanged. The Xu Teli Scholarship is highlighted as BIT’s highest university-wide honor. The textured shape recovery paper is omitted from the selected list.

The latest revision removes language switching and the career timeline, retains only education, and adds an invitation for prospective interns interested in agentic RL or video agents to contact Lei Li by email. OpenReview is not linked in the personal introduction.
