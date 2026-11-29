# Complete source files

Create or replace each file at its exact path inside your repository. The preview and instructions are not source files to upload.


## 404.md

```markdown
---
layout: page
title: Page not found
permalink: /404.html
---

The page you are looking for may have moved.

[Return home]({{ '/' | relative_url }}) or browse my [research]({{ '/' | relative_url }}#research) and [projects]({{ '/' | relative_url }}#projects).
```


## Gemfile

```ruby
source "https://rubygems.org"
gem "github-pages", group: :jekyll_plugins
```


## _config.yml

```yaml
title: Garrett Krajnik
author: Garrett Krajnik
description: AI student and undergraduate researcher studying how neural networks represent and process information.
url: "https://gkrajnik.github.io"
baseurl: ""
email: gkrajnik06@gmail.com
github_url: "https://github.com/gkrajnik"
footer_description: AI & mechanistic interpretability
timezone: America/Chicago
lang: en
markdown: kramdown
kramdown:
  input: GFM
permalink: pretty
exclude:
  - Gemfile
  - Gemfile.lock
  - README.md
  - vendor
```


## _data/work.yml

```yaml
- category: Research
  id: small-recurrent-networks
  title: Understanding small recurrent networks
  meta: "UW–Eau Claire · OSRP · November 2026–present"
  summary: Examining a sixteen-neuron model to understand how it finds the position of the second-largest number in a sequence.
  image: /assets/images/small-rnn.svg
  image_alt: "Schematic of ten inputs, a recurrent model with sixteen hidden units, and prediction of the position of the second-largest input; dots are schematic units, not measured activations."
  tools: [Python, PyTorch, Jupyter, Matplotlib, Seaborn]
  details: |
    #### The research question

    How does a small recurrent neural network identify the position of the second-largest number in a sequence?

    #### What I am investigating

    I am studying a model from the Alignment Research Center's AlgZoo collection that processes ten inputs using sixteen hidden neurons.

    I examine its weights, hidden states, and output scores. Using heatmaps and controlled changes to input sequences, I explore how individual neurons respond and how information changes as the model processes a sequence.

    The goal is to develop a clearer explanation of the model's internal computation.

- category: Research
  id: factual-representations
  title: Factual representations during roleplay
  meta: "UW–Eau Claire · OSRP · June–August 2026"
  summary: Using linear probes to study how Gemma models represent factual information as roleplay and conversational topics change.
  image: /assets/images/roleplay-probing.svg
  image_alt: "Workflow illustration of factual prompts, roleplay context, and a topic change, followed by inspection of hidden activations using linear probes; no experimental measurements are depicted."
  tools: [Gemma, Linear probing, Hugging Face, SLURM, CUDA]
  repo_url: https://github.com/gkrajnik/Mechanistic-Research
  repo_label: View the research repository
  details: |
    #### The research question

    How do language models represent factual information during roleplay, and what changes when the conversation moves to a new topic?

    #### My work

    I reproduced and extended published experiments using Gemma models and linear probes trained on internal activations. I designed a topic-switch experiment and built a 1,536-example dataset.

    I scaled experiments from local runs to a university GPU cluster using SLURM, CUDA, and Linux/Bash, with models ranging from 1B to 12B parameters.

    #### What the experiments indicated

    Across the model sizes tested, probe results indicated a return toward original factual representations after an average of one to two conversation turns following a topic switch.

- category: Project
  id: nfl-predictor
  title: NFL game outcome predictor
  meta: "Three-person group project · 2026"
  summary: Combining historical team statistics, prediction functions, and visualizations to estimate regular-season game outcomes.
  image: /assets/images/nfl-predictor.svg
  image_alt: "Illustrated football field with generic teams and a workflow from weekly statistics to point comparisons and win probabilities; no real game prediction or measured probability is shown."
  tools: [Python, pandas, NumPy, Matplotlib]
  repo_url: https://github.com/gkrajnik/NFL-Predictor
  repo_label: View the project repository
  details: |
    #### What we built

    A Python program that estimates NFL regular-season game outcomes using historical weekly offensive and defensive statistics.

    The program compares team performance through prediction functions and a point-based scoring approach, then displays estimated home and away win probabilities.

    #### My contributions

    - **Data preparation:** cleaning and analyzing team datasets with pandas and NumPy.
    - **Statistical analysis:** using linear regression to explore relationships between yearly team statistics and wins.
    - **Visualization:** creating home and away probability visualizations with Matplotlib.
```


## _includes/network.svg

```xml
<svg viewBox="0 0 620 450" xmlns="http://www.w3.org/2000/svg">
  <g class="node-halo">
    <circle cx="70" cy="90" r="17"/><circle cx="70" cy="225" r="17"/><circle cx="70" cy="360" r="17"/>
    <circle cx="240" cy="55" r="20"/><circle cx="240" cy="170" r="20"/><circle cx="240" cy="285" r="20"/><circle cx="240" cy="400" r="20"/>
    <circle cx="425" cy="105" r="20"/><circle cx="425" cy="225" r="20"/><circle cx="425" cy="345" r="20"/>
    <circle cx="580" cy="155" r="17"/><circle cx="580" cy="300" r="17"/>
  </g>
  <g class="wire"><path d="M70 90L240 55M70 90L240 170M70 90L240 285M70 90L240 400 M70 225L240 55M70 225L240 170M70 225L240 285M70 225L240 400 M70 360L240 55M70 360L240 170M70 360L240 285M70 360L240 400 M240 55L425 105M240 55L425 225M240 55L425 345 M240 170L425 105M240 170L425 225M240 170L425 345 M240 285L425 105M240 285L425 225M240 285L425 345 M240 400L425 105M240 400L425 225M240 400L425 345 M425 105L580 155M425 105L580 300 M425 225L580 155M425 225L580 300 M425 345L580 155M425 345L580 300"/></g>
  <g class="signal"><path d="M70 90L240 170L425 225L580 155"/><path d="M70 360L240 285L425 345L580 300"/></g>
  <g class="signal second"><path d="M70 225L240 55L425 105L580 300"/><path d="M70 90L240 400L425 225L580 155"/></g>
  <g>
    <circle class="node" cx="70" cy="90" r="4"/><circle class="node" cx="70" cy="225" r="4"/><circle class="node" cx="70" cy="360" r="4"/>
    <circle class="node" cx="240" cy="55" r="5"/><circle class="node" cx="240" cy="170" r="5"/><circle class="node" cx="240" cy="285" r="5"/><circle class="node" cx="240" cy="400" r="5"/>
    <circle class="node" cx="425" cy="105" r="5"/><circle class="node" cx="425" cy="225" r="5"/><circle class="node" cx="425" cy="345" r="5"/>
    <circle class="node" cx="580" cy="155" r="4"/><circle class="node" cx="580" cy="300" r="4"/>
  </g>
</svg>
```


## _includes/work-card.html

```html
<article class="work-card reveal" id="{{ work.id | escape }}">
  <figure class="visual"><img src="{{ work.image | relative_url }}" alt="{{ work.image_alt | escape }}" width="420" height="280" loading="lazy"></figure>
  <div class="card-body">
    <p class="card-meta">{{ work.meta | escape }}</p>
    <details class="expander">
      <summary><h3>{{ work.title | escape }}<span class="toggle" aria-hidden="true"></span></h3></summary>
      <div class="expanded">{{ work.details | markdownify }}{% if work.repo_url %}<a class="repo" href="{{ work.repo_url | escape }}" target="_blank" rel="noopener">{{ work.repo_label | escape }}</a>{% endif %}</div>
    </details>
    <p class="short-description">{{ work.summary | escape }}</p>
    <ul class="tags" tabindex="0" aria-label="Tools; scroll horizontally if needed">{% for tool in work.tools %}<li>{{ tool | escape }}</li>{% endfor %}</ul>
  </div>
</article>
```


## _layouts/default.html

```html
<!doctype html>
<html lang="{{ site.lang | default: 'en' }}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{% unless page.home %}{{ page.title | escape }} | {% endunless %}{{ site.title | escape }}</title>
  <meta name="description" content="{{ page.description | default: site.description | escape }}">
  <meta name="color-scheme" content="dark">
  <meta name="theme-color" content="#000807">
  <meta property="og:title" content="{{ page.title | default: site.title | escape }}">
  <meta property="og:description" content="{{ page.description | default: site.description | escape }}">
  <meta property="og:type" content="website">
  <meta property="og:url" content="{{ page.url | absolute_url }}">
  <link rel="canonical" href="{{ page.url | absolute_url }}">
  <link rel="icon" type="image/svg+xml" href="{{ '/assets/images/favicon.svg' | relative_url }}">
  <link rel="stylesheet" href="{{ '/assets/css/style.css' | relative_url }}">
  <script src="{{ '/assets/js/site.js' | relative_url }}" defer></script>
</head>
<body>
<div class="site-scroll" id="site-scroll">
  <a class="skip-link" href="#main">Skip to content</a>
  <header class="site-header" id="site-header">
    <div class="reading-progress" id="reading-progress" aria-hidden="true"></div>
    <div class="shell header-inner">
      <a class="brand" href="{% unless page.home %}{{ '/' | relative_url }}{% endunless %}#home"><span class="brand-mark" aria-hidden="true">GK</span>{{ site.title | escape }}</a>
      <nav aria-label="Section navigation">
        <a href="{% unless page.home %}{{ '/' | relative_url }}{% endunless %}#home"{% if page.home %} data-nav="home" aria-current="location"{% endif %}>Home</a>
        <a href="{% unless page.home %}{{ '/' | relative_url }}{% endunless %}#research"{% if page.home %} data-nav="research"{% endif %}>Research</a>
        <a href="{% unless page.home %}{{ '/' | relative_url }}{% endunless %}#projects"{% if page.home %} data-nav="projects"{% endif %}>Projects</a>
        <a class="github" href="{{ site.github_url | escape }}" target="_blank" rel="noopener">GitHub</a>
      </nav>
    </div>
  </header>
  <main id="main" tabindex="-1">{{ content }}</main>
  <footer class="shell">
    <div><strong>{{ site.author | escape }}</strong> · {{ site.footer_description | escape }}</div>
    <div><a href="{% unless page.home %}{{ '/' | relative_url }}{% endunless %}#home">Back to top</a><a href="{{ site.github_url | escape }}" target="_blank" rel="noopener">GitHub</a></div>
  </footer>
</div>
</body>
</html>
```


## _layouts/home.html

```html
---
layout: default
---
<section id="home" aria-labelledby="home-title">
  <div class="hero-top">
    <div class="network-background" aria-hidden="true">{% include network.svg %}</div>
    <div class="shell hero-inner">
      <div class="hero-copy">
        <p class="eyebrow">Artificial intelligence · Undergraduate research</p>
        <h1 id="home-title">Understanding what happens <span>inside neural networks.</span></h1>
        <p class="lead">{{ page.introduction | escape }}</p>
        <div class="actions"><a class="button" href="#research">Explore my research</a><a class="text-link" href="#projects">View projects</a></div>
      </div>
    </div>
  </div>
  <div class="about-strip shell reveal"><h2>{{ page.about_title | escape }}</h2><div class="about-copy">{{ content }}</div></div>
</section>

<section class="content-section shell" id="research" aria-labelledby="research-title">
  <div class="section-heading reveal"><h2 id="research-title">Research</h2></div>
  {% for work in site.data.work %}{% if work.category == 'Research' %}{% include work-card.html %}{% endif %}{% endfor %}
</section>

<section class="content-section shell" id="projects" aria-labelledby="projects-title">
  <div class="section-heading reveal"><h2 id="projects-title">Projects</h2></div>
  {% for work in site.data.work %}{% if work.category == 'Project' %}{% include work-card.html %}{% endif %}{% endfor %}
  <div class="contact-strip reveal"><div><h2>Get in touch.</h2><p>For questions about my research or projects, reach me by email.</p></div><a class="button" href="mailto:{{ site.email | escape }}">Email Garrett</a></div>
</section>
```


## _layouts/page.html

```html
---
layout: default
---
<div class="shell plain-page"><h1>{{ page.title | escape }}</h1><div class="prose">{{ content }}</div></div>
```


## _layouts/redirect.html

```html
<!doctype html>
<html lang="{{ site.lang | default: 'en' }}">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1">
  <title>{{ page.title | escape }} | {{ site.title | escape }}</title>
  <meta http-equiv="refresh" content="0;url={{ '/' | relative_url }}#{{ page.target | escape }}">
  <meta name="robots" content="noindex">
  <link rel="canonical" href="{{ '/' | absolute_url }}#{{ page.target | escape }}">
  <link rel="stylesheet" href="{{ '/assets/css/style.css' | relative_url }}">
</head>
<body class="redirect-page">
  <main class="shell"><h1>{{ page.title | escape }}</h1><p><a href="{{ '/' | relative_url }}#{{ page.target | escape }}">Continue to {{ page.title | escape }}</a></p></main>
  <script>window.location.replace({{ '/' | relative_url | jsonify }} + (window.location.hash || {{ page.target | prepend: '#' | jsonify }}));</script>
</body>
</html>
```


## assets/css/style.css

```css
/* Garrett's portfolio. All site colors derive from these five palette colors. */
:root {
  color-scheme: dark;
  --black: #000807;
  --gray: #A2A3BB;
  --soft: #9395D3;
  --periwinkle: #B3B7EE;
  --white: #FBF9FF;
  --surface: color-mix(in srgb, var(--black) 94%, var(--periwinkle));
  --raised: color-mix(in srgb, var(--black) 86%, var(--soft));
  --line: color-mix(in srgb, var(--black) 75%, var(--gray));
  --border: color-mix(in srgb, var(--black) 65%, var(--soft));
  --hero-left: color-mix(in srgb, var(--black) 88%, var(--soft));
  --hero-right: color-mix(in srgb, var(--black) 68%, var(--soft));
}
* { box-sizing: border-box; }
html, body { margin: 0; height: 100%; overflow: hidden; }
body { font-family: -apple-system, BlinkMacSystemFont, "Segoe UI", Arial, sans-serif; background: var(--black); color: var(--white); }
::selection { background: var(--soft); color: var(--black); }
.site-scroll { height: 100vh; height: 100dvh; overflow-y: auto; scroll-behavior: smooth; scrollbar-color: var(--gray) var(--black); }
a { color: var(--periwinkle); text-underline-offset: 4px; }
a:hover { color: var(--white); }
a:focus-visible, summary:focus-visible, .tags:focus-visible { outline: 2px solid var(--periwinkle); outline-offset: 5px; }
.shell { width: min(1160px, calc(100% - 64px)); margin: auto; }
.skip-link { position: fixed; top: -70px; left: 16px; z-index: 100; background: var(--periwinkle); color: var(--black); padding: 10px 16px; }
.skip-link:focus { top: 10px; }
.site-header { position: sticky; top: 0; z-index: 20; background: var(--black); border-bottom: 1px solid var(--line); }
.header-inner { min-height: 60px; display: flex; align-items: center; justify-content: space-between; gap: 20px; }
.brand { display: flex; align-items: center; gap: 10px; color: var(--white); text-decoration: none; font-size: 14px; font-weight: 600; white-space: nowrap; }
.brand-mark { display: grid; place-items: center; width: 28px; height: 28px; border-radius: 7px; background: var(--soft); color: var(--black); font-size: 10px; }
nav { display: flex; align-items: center; gap: 26px; }
nav a { position: relative; display: inline-block; padding: 13px 0; color: var(--gray); text-decoration: none; font-size: 13px; transition: color .2s; }
nav a:hover, nav a[aria-current="location"] { color: var(--periwinkle); }
nav a::after { content: ""; position: absolute; left: 0; right: 0; bottom: 6px; height: 2px; background: var(--periwinkle); transform: scaleX(0); transform-origin: left; transition: transform .2s; }
nav a[aria-current="location"]::after { transform: scaleX(1); }
nav .github { margin-left: 4px; padding-left: 20px; border-left: 1px solid var(--line); }
nav .github::after { display: none; }
.reading-progress { position: absolute; top: 0; left: 0; height: 2px; width: 0; background: var(--periwinkle); }
section { scroll-margin-top: 85px; }
#main { scroll-margin-top: 80px; }
.eyebrow { font-size: 12px; font-weight: 600; letter-spacing: .12em; text-transform: uppercase; color: var(--periwinkle); margin: 0 0 22px; }
h1, h2, h3 { letter-spacing: -.04em; line-height: 1.12; }
.hero-top {
  position: relative; isolation: isolate; overflow: hidden;
  background: radial-gradient(ellipse at 90% 40%, color-mix(in srgb, var(--soft) 36%, var(--black)), transparent 60%), linear-gradient(115deg, var(--hero-left), var(--hero-right));
  border-bottom: 1px solid var(--border);
}
.hero-top::after { content: ""; position: absolute; inset: 0; z-index: -1; pointer-events: none; background: linear-gradient(90deg, color-mix(in srgb, var(--hero-left) 96%, transparent), color-mix(in srgb, var(--hero-left) 75%, transparent) 34%, transparent 75%); }
.hero-inner { min-height: 670px; display: flex; align-items: center; padding: 95px 0; position: relative; z-index: 1; }
.hero-copy { max-width: 690px; }
h1 { font-size: clamp(43px, 5.3vw, 70px); font-weight: 650; margin: 0 0 28px; }
h1 span { color: var(--periwinkle); }
.lead { max-width: 570px; font-size: 17px; line-height: 1.85; color: color-mix(in srgb, var(--gray) 80%, var(--white)); margin: 0; }
.actions { display: flex; flex-wrap: wrap; align-items: center; gap: 24px; margin-top: 28px; }
.button { display: inline-flex; padding: 12px 20px; background: var(--soft); color: var(--black); border-radius: 6px; text-decoration: none; font-size: 14px; font-weight: 650; transition: background .2s, transform .2s; }
.button:hover { background: var(--periwinkle); color: var(--black); transform: translateY(-2px); }
.text-link { font-size: 15px; font-weight: 600; }
.network-background { position: absolute; z-index: -2; right: -5%; top: 50%; width: min(68vw, 960px); transform: translateY(-50%); pointer-events: none; opacity: .8; mask-image: linear-gradient(90deg, transparent, color-mix(in srgb, var(--black) 45%, transparent) 22%, var(--black) 48%); }
.network-background svg { display: block; width: 100%; height: auto; overflow: visible; }
.wire { fill: none; stroke: var(--soft); stroke-width: .8; opacity: .4; }
.signal { fill: none; stroke: var(--white); stroke-width: 1.4; stroke-dasharray: 5 30; opacity: .85; }
.node { fill: var(--periwinkle); stroke: var(--soft); stroke-width: 5; stroke-opacity: .18; }
.node-halo { fill: var(--periwinkle); opacity: .09; }
.about-strip { display: grid; grid-template-columns: 1fr 1.3fr; align-items: center; gap: 70px; padding: 55px 0 65px; }
.about-strip h2 { font-size: 31px; margin: 0; max-width: 320px; font-weight: 600; }
.about-copy p { font-size: 16px; color: var(--gray); line-height: 1.85; margin: 0; }
.content-section { padding: 65px 0 40px; border-top: 1px solid var(--line); }
.section-heading { margin-bottom: 36px; }
.section-heading h2 { font-size: clamp(36px, 4.5vw, 52px); margin: 0; font-weight: 600; }
.work-card { display: grid; grid-template-columns: minmax(280px, .85fr) minmax(0, 1.2fr); border: 1px solid var(--border); border-radius: 15px; overflow: hidden; background: var(--surface); margin-bottom: 28px; transition: border-color .25s, box-shadow .25s; scroll-margin-top: 90px; }
.work-card:hover { border-color: var(--soft); box-shadow: 0 12px 35px color-mix(in srgb, var(--black) 35%, transparent); }
.visual { margin: 0; padding: 22px; background: radial-gradient(ellipse at 50% 30%, color-mix(in srgb, var(--black) 76%, var(--soft)), var(--raised) 75%); border-right: 1px solid var(--border); display: flex; align-items: center; justify-content: center; }
.visual img { display: block; width: 100%; height: auto; }
.card-body { padding: 32px; min-width: 0; }
.card-meta { font-size: 12px; color: var(--periwinkle); line-height: 1.8; margin: 0 0 17px; }
.expander summary { list-style: none; cursor: pointer; }
.expander summary::-webkit-details-marker { display: none; }
.expander h3 { display: flex; align-items: flex-start; justify-content: space-between; gap: 20px; font-size: 27px; font-weight: 600; margin: 0; transition: color .2s; }
.expander summary:hover h3 { color: var(--periwinkle); }
.toggle { display: grid; place-items: center; flex-shrink: 0; width: 26px; height: 26px; border: 1px solid var(--soft); border-radius: 50%; margin-top: 3px; color: var(--periwinkle); font-size: 19px; font-weight: 400; line-height: 1; }
.toggle::before { content: "+"; }
.expander[open] .toggle::before { content: "−"; }
.short-description { font-size: 16px; color: var(--gray); line-height: 1.85; margin: 19px 0 0; }
.expander[open] + .short-description { display: none; }
.expanded { padding-top: 20px; }
.expanded p, .expanded li { font-size: 16px; color: var(--gray); line-height: 1.85; }
.expanded p { margin: 0 0 17px; }
.expanded h4 { font-size: 16px; color: var(--white); margin: 23px 0 10px; font-weight: 600; }
.expanded ul { padding-left: 19px; margin: 0 0 18px; }
.expanded li { margin-bottom: 8px; }
.expanded strong { color: var(--white); font-weight: 600; }
.repo { display: inline-block; font-size: 14px; font-weight: 600; margin: 5px 0 7px; }
.tags { list-style: none; padding: 0 0 5px; margin: 23px 0 0; display: flex; flex-wrap: nowrap; gap: 8px; max-width: 100%; overflow-x: auto; white-space: nowrap; scrollbar-width: thin; scrollbar-color: var(--soft) transparent; }
.tags li { flex: 0 0 auto; background: var(--raised); color: var(--periwinkle); padding: 5px 9px; border-radius: 5px; font-size: 12px; }
.contact-strip { display: flex; justify-content: space-between; align-items: center; gap: 32px; margin-top: 65px; padding: 48px 0; border-top: 1px solid var(--line); }
.contact-strip h2 { font-size: 30px; margin: 0 0 12px; font-weight: 600; }
.contact-strip p { color: var(--gray); margin: 0; font-size: 16px; line-height: 1.8; }
footer { display: flex; justify-content: space-between; align-items: center; gap: 24px; flex-wrap: wrap; border-top: 1px solid var(--line); padding: 28px 0; color: var(--gray); font-size: 12px; }
footer strong { color: var(--white); font-weight: 600; }
footer a { margin-left: 20px; }
.plain-page { min-height: 65vh; padding: 70px 0; }
.prose { max-width: 760px; color: var(--gray); line-height: 1.85; }
.redirect-page { height: auto; overflow: auto; padding-top: 70px; }
@keyframes signals { to { stroke-dashoffset: -140; } }
@keyframes node-pulse { 0%, 100% { opacity: .5; } 50% { opacity: 1; } }
@keyframes entrance { from { opacity: 0; transform: translateY(18px); } to { opacity: 1; transform: none; } }
@media (prefers-reduced-motion: no-preference) {
  .signal { animation: signals 7s linear infinite; }
  .signal.second { animation-delay: -3s; animation-duration: 9s; }
  .node { animation: node-pulse 5s ease-in-out infinite; }
  .node:nth-of-type(2n) { animation-delay: -2.5s; }
  .hero-copy { animation: entrance .8s ease-out both; }
  .motion-ready .reveal { opacity: 0; transform: translateY(22px); transition: opacity .7s ease, transform .7s ease; }
  .motion-ready .reveal.visible { opacity: 1; transform: none; }
}
@media (min-width: 1600px) { .network-background { right: calc((100vw - 1500px) / 2 - 100px); } }
@media (max-width: 950px) {
  .hero-copy { max-width: 590px; }
  .hero-inner { min-height: 620px; }
  .network-background { width: 83vw; right: -22%; opacity: .6; }
  .card-body { padding: 26px; }
  .work-card { grid-template-columns: minmax(240px, .8fr) minmax(0, 1.15fr); }
  .visual { padding: 15px; }
}
@media (max-width: 700px) {
  .shell { width: calc(100% - 38px); }
  .header-inner { min-height: 58px; gap: 12px; }
  .brand { font-size: 12px; gap: 7px; }
  .brand-mark { height: 25px; width: 25px; font-size: 9px; }
  nav { gap: 16px; }
  nav a { font-size: 12px; padding: 13px 0; }
  nav .github { display: none; }
  .hero-inner { min-height: 620px; padding: 65px 0 80px; }
  .hero-copy { max-width: 100%; }
  h1 { font-size: 46px; }
  .eyebrow { font-size: 10px; line-height: 1.8; }
  .lead { font-size: 16px; }
  .network-background { width: 120vw; right: -52%; top: 58%; opacity: .3; mask-image: linear-gradient(90deg, transparent 5%, var(--black) 70%); }
  .hero-top::after { background: linear-gradient(90deg, color-mix(in srgb, var(--hero-left) 85%, transparent), color-mix(in srgb, var(--hero-left) 45%, transparent) 70%, transparent); }
  .about-strip { grid-template-columns: 1fr; gap: 22px; padding: 40px 0 48px; }
  .about-strip h2 { font-size: 29px; }
  .content-section { padding-top: 50px; }
  .section-heading { margin-bottom: 30px; }
  .work-card { grid-template-columns: 1fr; }
  .visual { border-right: 0; border-bottom: 1px solid var(--border); padding: 20px; }
  .visual img { max-height: 260px; object-fit: contain; }
  .card-body { padding: 25px; }
  .expander h3 { font-size: 25px; }
  .contact-strip { flex-direction: column; align-items: start; margin-top: 45px; padding: 36px 0; }
}
@media (max-width: 350px) {
  .brand-mark { display: none; }
  nav { gap: 12px; }
  .brand { font-size: 11px; }
}
@media (prefers-reduced-motion: reduce) {
  .site-scroll { scroll-behavior: auto; }
  *, *::before, *::after { animation: none !important; transition: none !important; }
}
@media print {
  html, body, .site-scroll { height: auto; overflow: visible; }
  .site-header, .network-background, .skip-link { display: none; }
  .motion-ready .reveal { opacity: 1; transform: none; }
  .work-card { break-inside: avoid; }
}
```


## assets/images/favicon.svg

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="#9395D3"/><text x="32" y="40" fill="#000807" font-family="Arial,sans-serif" font-size="27" font-weight="700" text-anchor="middle">GK</text></svg>
```


## assets/images/nfl-predictor.svg

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 280" role="img" aria-labelledby="title desc">
  <title id="title">NFL game outcome predictor workflow</title>
  <desc id="desc">Illustrated football field with generic teams and a workflow from weekly statistics to point comparisons and win probabilities. No real game prediction or measured probability is shown.</desc>
  <style>
    :root{--black:#000807;--gray:#A2A3BB;--soft:#9395D3;--periwinkle:#B3B7EE;--white:#FBF9FF;--raised:color-mix(in srgb,var(--black) 86%,var(--soft))}
    text{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}.box{fill:var(--raised);stroke:var(--soft);stroke-opacity:.65}.line{fill:none;stroke:var(--soft);stroke-width:1.5}.small{fill:var(--gray);font-size:12px}.arrow{fill:var(--soft)}.field{fill:var(--raised);stroke:var(--gray)}.endzone{fill:var(--soft);opacity:.45}.field-lines{stroke:var(--gray);stroke-opacity:.3}.team{fill:var(--white);font-size:17px;font-weight:600}.football{fill:var(--soft);stroke:var(--white)}.laces{stroke:var(--black);fill:none;stroke-width:1.5}
  </style>
  <defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path class="arrow" d="M0 0L7 3.5L0 7Z"/></marker></defs>
  <text x="20" y="29" class="small" letter-spacing="1.5">FROM TEAM DATA TO PREDICTIONS</text>
  <rect class="field" x="18" y="49" width="384" height="145" rx="10"/><rect class="endzone" x="19" y="50" width="32" height="143" rx="8"/><rect class="endzone" x="369" y="50" width="32" height="143" rx="8"/>
  <g class="field-lines"><path d="M65 60V183M101 60V183M137 60V183M173 60V183M210 60V183M247 60V183M283 60V183M319 60V183M355 60V183"/><path d="M52 80H368M52 163H368" stroke-dasharray="3 10"/></g>
  <text class="team" x="110" y="128" text-anchor="middle">TEAM A</text><text class="team" x="310" y="128" text-anchor="middle">TEAM B</text>
  <g transform="translate(210 121) rotate(-30)"><ellipse class="football" rx="25" ry="15"/><path class="laces" d="M-11 0H11M-7 -4V4M0 -4V4M7 -4V4"/></g>
  <rect class="box" x="18" y="222" width="110" height="36" rx="8"/><rect class="box" x="155" y="222" width="110" height="36" rx="8"/><rect class="box" x="292" y="222" width="110" height="36" rx="8"/>
  <text class="small" x="73" y="245" text-anchor="middle">Weekly stats</text><text class="small" x="210" y="245" text-anchor="middle">Point comparison</text><text class="small" x="347" y="245" text-anchor="middle">Win probability</text>
  <path class="line" d="M132 240H148" marker-end="url(#arrow)"/><path class="line" d="M269 240H285" marker-end="url(#arrow)"/>
</svg>
```


## assets/images/roleplay-probing.svg

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 280" role="img" aria-labelledby="title desc">
  <title id="title">Probing representations across conversational contexts</title>
  <desc id="desc">Workflow illustration of factual prompts, roleplay context, and a topic change, followed by inspection of hidden activations using linear probes. No experimental measurements are depicted.</desc>
  <style>
    :root{--black:#000807;--gray:#A2A3BB;--soft:#9395D3;--periwinkle:#B3B7EE;--white:#FBF9FF;--raised:color-mix(in srgb,var(--black) 86%,var(--soft))}
    text{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}.box{fill:var(--raised);stroke:var(--soft);stroke-opacity:.65}.line{fill:none;stroke:var(--soft);stroke-width:1.5}.label{fill:var(--white);font-size:14px}.small{fill:var(--gray);font-size:12px}.arrow{fill:var(--soft)}.analysis{fill:var(--raised);stroke:var(--soft)}
  </style>
  <defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path class="arrow" d="M0 0L7 3.5L0 7Z"/></marker></defs>
  <text x="20" y="30" class="small" letter-spacing="1.5">CONTEXT &amp; REPRESENTATIONS</text>
  <rect class="box" x="20" y="65" width="110" height="70" rx="12"/><rect class="box" x="155" y="65" width="110" height="70" rx="12"/><rect class="box" x="290" y="65" width="110" height="70" rx="12"/>
  <text class="label" x="75" y="95" text-anchor="middle">Factual</text><text class="label" x="75" y="116" text-anchor="middle">prompt</text><text class="label" x="210" y="95" text-anchor="middle">Roleplay</text><text class="label" x="210" y="116" text-anchor="middle">context</text><text class="label" x="345" y="95" text-anchor="middle">New</text><text class="label" x="345" y="116" text-anchor="middle">topic</text>
  <path class="line" d="M133 100H149" marker-end="url(#arrow)"/><path class="line" d="M268 100H284" marker-end="url(#arrow)"/><path class="line" d="M75 139V153H345V139M210 153V175" marker-end="url(#arrow)"/>
  <rect class="analysis" x="20" y="184" width="380" height="70" rx="12"/><text class="label" x="210" y="213" text-anchor="middle">Inspect hidden activations</text><text class="small" x="210" y="236" text-anchor="middle">Linear probes · representation analysis</text>
</svg>
```


## assets/images/small-rnn.svg

```xml
<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 420 280" role="img" aria-labelledby="title desc">
  <title id="title">Small recurrent network workflow</title>
  <desc id="desc">Schematic showing ten inputs, sixteen hidden units, and prediction of the position of the second-largest input. The dots are schematic units, not measured activations.</desc>
  <style>
    :root{--black:#000807;--gray:#A2A3BB;--soft:#9395D3;--periwinkle:#B3B7EE;--white:#FBF9FF;--raised:color-mix(in srgb,var(--black) 86%,var(--soft))}
    text{font-family:-apple-system,BlinkMacSystemFont,"Segoe UI",Arial,sans-serif}.box{fill:var(--raised);stroke:var(--soft);stroke-opacity:.65}.line{fill:none;stroke:var(--soft);stroke-width:1.5}.label{fill:var(--white);font-size:14px}.small{fill:var(--gray);font-size:12px}.arrow{fill:var(--soft)}.input{fill:var(--soft)}.unit{fill:var(--periwinkle)}
  </style>
  <defs><marker id="arrow" markerWidth="7" markerHeight="7" refX="6" refY="3.5" orient="auto"><path class="arrow" d="M0 0L7 3.5L0 7Z"/></marker></defs>
  <text x="20" y="30" class="small" letter-spacing="1.5">INSIDE A SMALL RNN</text>
  <rect class="box" x="18" y="82" width="98" height="126" rx="12"/><rect class="box" x="160" y="82" width="100" height="126" rx="12"/><rect class="box" x="304" y="105" width="98" height="80" rx="12"/>
  <g class="input"><rect x="29" y="119" width="11" height="20" rx="3"/><rect x="45" y="119" width="11" height="20" rx="3"/><rect x="61" y="119" width="11" height="20" rx="3"/><rect x="77" y="119" width="11" height="20" rx="3"/><rect x="93" y="119" width="11" height="20" rx="3"/><rect x="29" y="151" width="11" height="20" rx="3"/><rect x="45" y="151" width="11" height="20" rx="3"/><rect x="61" y="151" width="11" height="20" rx="3"/><rect x="77" y="151" width="11" height="20" rx="3"/><rect x="93" y="151" width="11" height="20" rx="3"/></g>
  <g class="unit"><circle cx="180" cy="116" r="5"/><circle cx="200" cy="116" r="5"/><circle cx="220" cy="116" r="5"/><circle cx="240" cy="116" r="5"/><circle cx="180" cy="136" r="5"/><circle cx="200" cy="136" r="5"/><circle cx="220" cy="136" r="5"/><circle cx="240" cy="136" r="5"/><circle cx="180" cy="156" r="5"/><circle cx="200" cy="156" r="5"/><circle cx="220" cy="156" r="5"/><circle cx="240" cy="156" r="5"/><circle cx="180" cy="176" r="5"/><circle cx="200" cy="176" r="5"/><circle cx="220" cy="176" r="5"/><circle cx="240" cy="176" r="5"/></g>
  <path class="line" d="M119 145H152" marker-end="url(#arrow)"/><path class="line" d="M264 145H296" marker-end="url(#arrow)"/><path class="line" d="M249 85C284 35 137 35 172 83" marker-end="url(#arrow)"/>
  <text x="210" y="48" text-anchor="middle" class="small">Recurrent state</text><text x="353" y="139" text-anchor="middle" class="label">Position</text><text x="353" y="160" text-anchor="middle" class="label">prediction</text><text x="67" y="236" text-anchor="middle" class="label">10 inputs</text><text x="210" y="236" text-anchor="middle" class="label">16 hidden units</text><text x="353" y="234" text-anchor="middle" class="small">Second-largest</text><text x="353" y="251" text-anchor="middle" class="small">input position</text>
</svg>
```


## assets/js/site.js

```javascript
/* Section navigation, scroll progress, and optional reveal animation. */
(function () {
  "use strict";
  const scroller = document.getElementById("site-scroll");
  const header = document.getElementById("site-header");
  const progress = document.getElementById("reading-progress");
  const links = Array.from(document.querySelectorAll("[data-nav]"));
  const sections = links.map(link => document.getElementById(link.dataset.nav));
  if (!scroller || !header || !progress || !sections.length) return;
  let scheduled = false;

  function updateNavigation() {
    const origin = scroller.getBoundingClientRect().top;
    const readingLine = header.offsetHeight + scroller.clientHeight * .18;
    let current = sections[0].id;
    sections.forEach(section => {
      if (section.getBoundingClientRect().top - origin <= readingLine) current = section.id;
    });
    const maxScroll = scroller.scrollHeight - scroller.clientHeight;
    if (maxScroll > 0 && scroller.scrollTop >= maxScroll - 4) current = sections[sections.length - 1].id;
    links.forEach(link => {
      if (link.dataset.nav === current) link.setAttribute("aria-current", "location");
      else link.removeAttribute("aria-current");
    });
    progress.style.width = (maxScroll > 0 ? Math.min(100, Math.max(0, scroller.scrollTop / maxScroll * 100)) : 0) + "%";
    scheduled = false;
  }

  function scheduleUpdate() {
    if (!scheduled) {
      scheduled = true;
      requestAnimationFrame(updateNavigation);
    }
  }
  scroller.addEventListener("scroll", scheduleUpdate, { passive: true });
  window.addEventListener("resize", scheduleUpdate);
  document.querySelectorAll("details").forEach(details => details.addEventListener("toggle", scheduleUpdate));

  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  if (!reducedMotion.matches && "IntersectionObserver" in window) {
    document.documentElement.classList.add("motion-ready");
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    }, { root: scroller, threshold: .08 });
    document.querySelectorAll(".reveal").forEach(element => observer.observe(element));
  }
  reducedMotion.addEventListener("change", event => {
    if (event.matches) document.documentElement.classList.remove("motion-ready");
  });
  updateNavigation();
})();
```


## index.md

```markdown
---
layout: home
title: Garrett Krajnik — AI student and researcher
home: true
introduction: "I'm Garrett, an Artificial Intelligence student at UW–Eau Claire. I study how neural networks represent information and build experiments to understand their internal computations."
about_title: Curiosity, backed by experiments.
---

My interests center on mechanistic interpretability: understanding the computations behind a model's behavior. I use Python, PyTorch, and data visualization to turn research questions into experiments, working across local and university GPU computing environments.
```


## projects.md

```markdown
---
layout: redirect
title: Projects
permalink: /projects.html
target: projects
---
```


## research.md

```markdown
---
layout: redirect
title: Research
permalink: /research.html
target: research
---
```
