'use strict';

const labels = {
  publicationCount: n=>`${n} selected publications`,
  preprint: "Preprint",
  report: "Technical report",
  firstAuthor: "First author",
  contributor: "Contributor",
  alphabeticalFirstName: "Alphabetical order by first name",
  sharedFirst: "Co-first author",
  projectLead: "Project Lead: Lei Li",
  paperLink: "Paper",
  projectLink: "Project",
  codeLink: "Code",
  citation: "BibTeX",
  citationTitle: "BibTeX citation",
  copied: "Citation copied.",
  manualCopy: "Select and copy the citation below."
};

const publications = [
  {
    "id": "nrc",
    "image": "assets/papers/nrc.webp",
    "imageWidth": 1440,
    "imageHeight": 532,
    "alt": "A request for two ballet turns and a camera push-in is split into requirements, checked against a model’s capabilities, and compiled into a rendering plan.",
    "caption": "NeurCo compiles a dancer’s turns and a camera push-in into a plan the video model can execute.",
    "figureSource": "Figure 2, compiler overview",
    "sourceLink": "https://arxiv.org/pdf/2611.34680#page=2",
    "year": 2026,
    "category": "agent-video",
    "title": "Neural Rendering Compiler: Generative Video Models as Programmable Renderers",
    "authors": "Yuxia Zhu, Xinglong Xu, Hao Liang, Linzhuang Sun, Caijun Jia, Qifeng Cai, Jincen Luo, Lei Li, Alden Cai, Asher Qin, Wentao Zhang, Cheng Tan",
    "venue": "preprint",
    "arxiv": "2611.34680",
    "summary": "Capability-guided compilation turns user intent into model-specific execution strategies for controllable video generation."
  },
  {
    "id": "tar",
    "credit": "projectLead",
    "image": "assets/papers/tar.webp",
    "imageHeight": 540,
    "alt": "Scatter plot of MMSearch accuracy versus search rate. TAR sits above and to the left of vanilla GRPO.",
    "caption": "On MMSearch, TAR improves accuracy while searching less often than vanilla GRPO.",
    "figureSource": "Figure 1, right panel",
    "year": 2026,
    "category": "agent-video",
    "title": "TAR: Tool-Attributed Regularization for Search-Efficient Multimodal Agents",
    "authors": "Yang Xu, Shaohang Wei, Yongcan Yu, Houfeng Wang, Kai Ming Ting, Asher Qin, Luke Mao, Lei Li",
    "venue": "preprint",
    "arxiv": "2611.40947",
    "summary": "Training-time tool credit assigns search penalties according to trace support, reducing redundant retrieval without extra inference overhead."
  },
  {
    "id": "bernini",
    "motion": "assets/papers/bernini-motion.webp",
    "image": "assets/papers/bernini.webp",
    "imageWidth": 960,
    "imageHeight": 268,
    "alt": "A reference image of white daisies with yellow centers, the original purple flowers, and the edited video.",
    "caption": "Bernini replaces the purple flowers in the video with the yellow-centered daisies in the reference image.",
    "figureSource": "RV2V gallery, flower replacement",
    "sourceLink": "https://bernini-ai.github.io/#rv2v",
    "year": 2026,
    "category": "agent-video",
    "title": "Bernini: Latent Semantic Planning for Video Diffusion",
    "authors": "Chenchen Liu*, Junyi Chen*, Lei Li*, Lu Chi*, Mingzhen Sun*, Zhuoying Li*, Yi Fu, Ruoyu Guo, Yiheng Wu, Ge Bai, Zehuan Yuan",
    "venue": "NeurIPS 2026",
    "credit": "sharedFirst",
    "order": "alphabeticalFirstName",
    "arxiv": "2605.22344",
    "project": "https://bernini-ai.github.io/",
    "code": "https://github.com/bytedance/Bernini",
    "summary": "A unified framework for video generation and editing: an MLLM plans semantic representations and a DiT renders the visual output."
  },
  {
    "id": "seed2",
    "image": "assets/papers/seed2.webp",
    "imageHeight": 257,
    "alt": "Three FreeCAD views show a circular sketch, an extruded solid, and the finished part highlighted in green.",
    "caption": "Seed2.0 operates FreeCAD to sketch, extrude, and verify a part.",
    "figureSource": "Figure 19, selected milestones",
    "year": 2026,
    "category": "reports",
    "title": "Seed2.0 Model Card: Towards Intelligence Frontier for Real-World Complexity",
    "authors": "ByteDance Seed Team",
    "venue": "report",
    "credit": "contributor",
    "order": "alphabeticalFirstName",
    "arxiv": "2607.00248",
    "summary": "A model card for the Seed2.0 family, exploring intelligence for complex real-world tasks."
  },
  {
    "id": "seed15",
    "image": "assets/papers/seed15.webp",
    "imageHeight": 540,
    "alt": "Video frames and images pass through Seed-ViT and an adapter before reaching the Seed1.5 language model.",
    "caption": "Seed1.5-VL encodes images and video frames as tokens for its language model.",
    "figureSource": "Figure 1, model architecture",
    "year": 2025,
    "category": "reports",
    "title": "Seed1.5-VL Technical Report",
    "authors": "ByteDance Seed Team",
    "venue": "report",
    "credit": "contributor",
    "order": "alphabeticalFirstName",
    "arxiv": "2505.07062",
    "summary": "Technical report on the Seed1.5-VL vision-language model and its multimodal capabilities."
  },
  {
    "id": "emap",
    "image": "assets/papers/emap.webp",
    "imageHeight": 341,
    "alt": "An indoor scene beside its reconstructed 3D edges, including the outlines of a sofa and a curved table.",
    "caption": "EMAP recovers both straight edges and curves in a furnished room.",
    "figureSource": "Figure 1, reference and EMAP panels",
    "sourceLink": "https://openaccess.thecvf.com/content/CVPR2024/papers/Li_3D_Neural_Edge_Reconstruction_CVPR_2024_paper.pdf#page=1",
    "year": 2024,
    "category": "3d",
    "title": "3D Neural Edge Reconstruction",
    "authors": "Lei Li, Songyou Peng, Zehao Yu, Shaohui Liu, Rémi Pautrat, Xiaochuan Yin, Marc Pollefeys",
    "venue": "CVPR 2024",
    "credit": "firstAuthor",
    "arxiv": "2405.19295",
    "project": "https://neural-edge-map.github.io/",
    "paper": "https://openaccess.thecvf.com/content/CVPR2024/html/Li_3D_Neural_Edge_Reconstruction_CVPR_2024_paper.html",
    "summary": "EMAP learns unsigned distance fields from multi-view edge maps and extracts parametric 3D lines and curves."
  },
  {
    "id": "event",
    "image": "assets/papers/event.webp",
    "imageWidth": 1440,
    "imageHeight": 687,
    "alt": "A grayscale teacher and an event-frame student are connected by pixel-feature and object-feature distillation branches.",
    "caption": "A grayscale teacher trains an event detector by aligning pixel features and object features.",
    "figureSource": "Figure 2, distillation pipeline",
    "sourceLink": "https://arxiv.org/pdf/2311.05494#page=3",
    "year": 2024,
    "category": "3d",
    "title": "Object-centric Cross-modal Feature Distillation for Event-based Object Detection",
    "authors": "Lei Li, Alexander Liniger, Mario Millhaeusler, Vagia Tsiminaki, Yuanyou Li, Dengxin Dai",
    "venue": "ICRA 2024",
    "credit": "firstAuthor",
    "arxiv": "2311.05494",
    "summary": "Object-centric cross-modal distillation transfers RGB knowledge to event-based object detectors."
  }
];

let activeFilter = 'all';
let citationReturnFocus = null;
const list = document.querySelector('#publication-list');
const dialog = document.querySelector('#citation-dialog');
const citationText = document.querySelector('#citation-text');
function tr(key){return labels[key] || key;}
function el(tag,className,text){const node=document.createElement(tag);if(className)node.className=className;if(text!==undefined)node.textContent=text;return node;}
function externalLink(label,url){const a=el('a','',label+' ↗');a.href=url;a.target='_blank';a.rel='noopener noreferrer';return a;}
function authorsElement(names){const p=el('p','pub-authors');const parts=names.split(/(Lei Li\*?)/);parts.forEach(part=>p.append(part.startsWith('Lei Li')?el('strong','',part):document.createTextNode(part)));return p;}
function bibtex(p){const authors=p.authors.replaceAll('*','').split(', ').join(' and ');const isReport=p.venue==='preprint'||p.venue==='report';const lines=[`@${isReport?'article':'inproceedings'}{li${p.year}${p.id},`,`  title = {${p.title}},`,`  author = {${authors}},`,`  year = {${p.year}},`];if(isReport)lines.push(`  journal = {arXiv preprint arXiv:${p.arxiv}},`);else lines.push(`  booktitle = {${p.venue}},`);lines.push(`  url = {https://arxiv.org/abs/${p.arxiv}}`,'}');return lines.join('\n');}
function renderPublications() {
  list.replaceChildren();
  const selected = publications.filter(paper => activeFilter === 'all' || paper.category === activeFilter);
  document.querySelector('#results-count').textContent = tr('publicationCount')(selected.length);

  let currentYear;
  let yearList;
  for (const paper of selected) {
    if (paper.year !== currentYear) {
      currentYear = paper.year;
      const group = el('section', 'year-group');
      const heading = el('h3', 'pub-year', String(currentYear));
      heading.id = 'year-' + currentYear;
      group.setAttribute('aria-labelledby', heading.id);
      yearList = el('div', 'year-list');
      group.append(heading, yearList);
      list.append(group);
    }

    const article = el('article', 'publication');
    article.id = 'paper-' + paper.id;
    const paperUrl = paper.paper || 'https://arxiv.org/abs/' + paper.arxiv;
    const title = el('h4');
    const titleLink = externalLink(paper.title, paperUrl);
    titleLink.textContent = paper.title;
    title.append(titleLink);

    const details = el('p', 'pub-detail');
    details.append(el('span', 'pub-venue', tr(paper.venue)));
    if (paper.credit) details.append(el('span', 'pub-credit', tr(paper.credit)));
    if (paper.order) details.append(el('span', 'pub-order', tr(paper.order)));

    const description = el('p', 'pub-summary', paper.summary);
    description.id = 'summary-' + paper.id;
    description.hidden = true;
    const summaryToggle = el('button', 'summary-toggle', 'Summary');
    summaryToggle.type = 'button';
    summaryToggle.setAttribute('aria-controls', description.id);
    summaryToggle.setAttribute('aria-expanded', 'false');
    summaryToggle.addEventListener('click', () => {
      description.hidden = !description.hidden;
      summaryToggle.setAttribute('aria-expanded', String(!description.hidden));
    });

    const links = el('div', 'paper-links');
    links.append(summaryToggle);
    links.append(externalLink(tr('paperLink'), paperUrl));
    if (paper.project) links.append(externalLink(tr('projectLink'), paper.project));
    if (paper.code) links.append(externalLink(tr('codeLink'), paper.code));
    const cite = el('button', 'citation-link', tr('citation'));
    cite.type = 'button';
    cite.setAttribute('aria-label', tr('citationTitle') + ': ' + paper.title);
    cite.addEventListener('click', () => openCitation(paper, cite));
    links.append(cite);

    const figure = el('figure', 'pub-figure');
    const enlarge = el('button', 'figure-preview');
    enlarge.type = 'button';
    enlarge.setAttribute('aria-label', 'Enlarge figure: ' + paper.title);
    enlarge.setAttribute('aria-haspopup', 'dialog');
    const img = el('img');
    img.width = paper.imageWidth || 960;
    img.height = paper.imageHeight;
    img.src = paper.image;
    img.alt = paper.alt;
    img.loading = 'lazy';
    img.decoding = 'async';
    enlarge.append(img);
    enlarge.addEventListener('click', () => showFigure(paper, paperUrl, enlarge));
    figure.append(enlarge);
    if (paper.motion) figure.append(motionControl(img, paper));
    figure.append(el('figcaption', '', paper.caption));
    const body = el('div', 'pub-body');
    body.append(authorsElement(paper.authors), details, links, description);
    article.append(title, figure, body);
    yearList.append(article);
  }
}
const figureDialog = document.querySelector('#figure-dialog');
let figureTrigger;
function motionControl(img, paper, initial = !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
  const button = el('button', 'motion-control');
  button.type = 'button';
  let playing;
  function set(on) {
    playing = on;
    img.src = on ? paper.motion : paper.image;
    button.textContent = on ? 'Pause animation' : 'Play animation';
  }
  set(initial);
  button.addEventListener('click', () => set(!playing));
  return button;
}
function showFigure(paper, paperUrl, trigger) {
  figureTrigger = trigger;
  figureDialog.querySelector('h2').textContent = paper.title;
  const full = figureDialog.querySelector('img');
  full.src = paper.image;
  full.alt = paper.alt;
  const controls = figureDialog.querySelector('.dialog-motion');
  controls.replaceChildren();
  if (paper.motion) controls.append(motionControl(full, paper, trigger.querySelector('img').getAttribute('src') === paper.motion));
  figureDialog.querySelector('.figure-caption').textContent = paper.caption;
  const source = figureDialog.querySelector('.figure-source');
  source.href = paper.sourceLink || paperUrl;
  source.textContent = paper.figureSource + ' ↗';
  figureDialog.showModal();
}
figureDialog.querySelector('button').addEventListener('click', () => figureDialog.close());
figureDialog.addEventListener('close', () => {
  figureDialog.querySelector('img').removeAttribute('src');
  figureDialog.querySelector('.dialog-motion').replaceChildren();
  figureTrigger?.focus({preventScroll:true});
});
document.querySelectorAll('[data-filter]').forEach(button=>button.addEventListener('click',()=>{activeFilter=button.dataset.filter;document.querySelectorAll('[data-filter]').forEach(b=>b.setAttribute('aria-pressed',String(b===button)));renderPublications();}));
function openCitation(p,trigger){citationText.value=bibtex(p);document.querySelector('#citation-status').textContent='';citationReturnFocus=trigger;dialog.showModal();}
document.querySelector('#close-citation').addEventListener('click',()=>dialog.close());
dialog.addEventListener('close',()=>citationReturnFocus?.focus());
dialog.addEventListener('click',event=>{if(event.target===dialog){const r=dialog.getBoundingClientRect();if(event.clientX<r.left||event.clientX>r.right||event.clientY<r.top||event.clientY>r.bottom)dialog.close();}});
document.querySelector('#copy-citation').addEventListener('click',async()=>{try{await navigator.clipboard.writeText(citationText.value);document.querySelector('#citation-status').textContent=tr('copied');}catch{citationText.focus();citationText.select();document.querySelector('#citation-status').textContent=tr('manualCopy');}});
if('IntersectionObserver' in window){const observer=new IntersectionObserver(entries=>{for(const entry of entries){if(entry.isIntersecting){document.querySelectorAll('nav a').forEach(a=>a.classList.toggle('active',a.hash===`#${entry.target.id}`));}}},{rootMargin:'-15% 0px -60% 0px'});document.querySelectorAll('#about,#publications,#education,#contact').forEach(section=>observer.observe(section));}
renderPublications();
