# Visual vocabulary — hand-rolled, zero-dep devices

Recipes for the SVG/CSS devices in the content→visual map. They are **launchpads, not a template**: change the palette, proportions, axes, and motion for each piece. Every value below should come from *this* explainer's design tokens, not be hardcoded. Charts use inline `<svg>` and CSS only — no libraries — so the page stays a single self-contained file.

A note on math: do the arithmetic yourself and bake pixel coordinates into the SVG path. Don't ship a charting runtime to plot six points.

---

## Threshold curve (a rate/formula with a line to clear)

For `y = 1 − 1/x` style relationships. Compute each point, map to a viewBox, fill the area under the curve, draw a dashed threshold line, mark the decisive point.

```html
<svg viewBox="0 0 640 360" role="img" aria-label="...describe the trend and the marked point...">
  <!-- area under curve: M start → points → close down to baseline -->
  <path d="M70,300 L170,193 L270,140 L370,108 L470,87 L560,72 L560,300 Z" fill="var(--accent-soft)"/>
  <path d="M70,300 L170,193 L270,140 L370,108 L470,87 L560,72" fill="none" stroke="var(--accent)" stroke-width="2.5"/>
  <line x1="70" y1="87" x2="610" y2="87" stroke="var(--danger)" stroke-width="1.5" stroke-dasharray="5 4"/>
  <circle cx="470" cy="87" r="5" fill="var(--accent)"/>
  <!-- axes + mono labels in var(--ink3); the threshold label in var(--ink) -->
</svg>
```

Map a value `v∈[0,vmax]` to `y = bottom − (v/vmax)*(bottom−top)`. Mark the *one* number the whole argument hinges on (here, 67%).

## Two-lever gauge ("neither alone, both together")

Three columns; each a fixed-height `.gauge` with an absolutely-positioned `.fill` (height = the value %) and a dashed threshold line at the target %. Make the "together" column a different accent (e.g. `--sage`) so the crossing reads instantly. **Label it illustrative** unless the stacking is genuinely additive.

```css
.gauge{ position:relative; height:200px; border-bottom:1px solid var(--border); }
.fill{ position:absolute; bottom:0; left:12%; right:12%; height:0; background:var(--accent);
       border-radius:6px 6px 0 0; transition:height 1.1s cubic-bezier(.2,.7,.2,1); }
.threshline{ position:absolute; left:-6px; right:-6px; bottom:67%; border-top:2px dashed var(--danger); }
```

## Pipeline (a multi-step plan or capital flow)

CSS grid of `.node` cards; the hand-off node gets the accent border. On mobile, collapse to one column. Keep each node to a kicker + title + one line + a timing tag.

## Timeline (lineage — "they've done this before")

Grid of nodes over a hairline rail (`::before` absolute line); each node a dot, mono year, title, one line, a figure. Light the *present* node (white dot/title) so "now" pops. On mobile, rotate the rail vertical (`left:9px; top:0; bottom:0; width:2px`).

## Archetype grid (a cast of actors)

Never a logo wall. Group the actors by the *role they play in the argument* (e.g. "landlords who sell air as an amenity" vs. "employers who lose money to sick days"). Each group is a card: title · mono member list · one sentence of why they're here. The grouping IS the insight.

## Stat cards + anchor visual

Three `.stat` cards (big figure in display weight + accent, caption, a mono `per <source>` tag). Then *one* richer anchor visual nearby so the section isn't just numbers — e.g. a **life-bar**: an 80-cell CSS grid where ~4 cells are accent-filled to show "5% of a life."

```js
for (let i=0;i<80;i++){ const c=document.createElement('i'); if(i>=76) c.className='sick'; bar.appendChild(c); }
```

## Risk / multiplier bars

Horizontal `.track` with an inner `i[data-w]` whose width % = value/max. Color the severe rows with `--danger`, the rest `--accent`; value in mono at the end. Add a "1× baseline / →" axis row. Width set on reveal for a wipe-in.

## Quadrant (the gap)

A box with left+bottom borders as axes; absolutely-positioned `.blob` cards by (x=deaths, y=burden). Highlight the subject's blob with `--accent-soft`/`--accent`. Mono axis labels outside the box. On mobile, drop absolute positioning and stack.

---

## Motion (one orchestrated reveal, reduced-motion-safe)

IntersectionObserver adds `.in` to `.rev` elements and triggers chart fills as each section enters. Under `prefers-reduced-motion: reduce`, add `.in` and fill everything immediately so screenshots and motion-averse readers see the final state.

```js
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const fill = s => { s.querySelectorAll('[data-w]').forEach(e=>e.style.width=e.dataset.w+'%');
                    s.querySelectorAll('.fill[data-h]').forEach(e=>e.style.height=e.dataset.h+'%'); };
if (reduce){ document.querySelectorAll('.rev').forEach(e=>e.classList.add('in')); fill(document); }
else { const io=new IntersectionObserver((es)=>es.forEach(en=>{ if(en.isIntersecting){
  en.target.classList.add('in'); fill(en.target); io.unobserve(en.target);} }),{threshold:.18});
  document.querySelectorAll('.rev').forEach(e=>io.observe(e)); }
```

Also useful: a fixed top reading-progress bar (width = scroll %). Keep motion quiet — one reveal per section, no scattered micro-animations.

---

## Layout gotchas (both observed in real builds)

- **Measure ≠ reading-layout measure.** A long-read caps prose at ~62ch for comfort. In a wide
  explainer (~1080px) that same cap leaves a huge empty right gutter beside full-width charts and
  reads as *broken*, not restrained. Set intro/standfirst prose to ~74ch, and lay out standalone
  text blocks (footer, about, sources) as **multi-column** so they use the width. Either fill the
  width or center the column — never strand narrow text against an empty right half.
- **Grid item count must match the columns.** A list row styled `display:grid; grid-template-columns:
  <counter> 1fr` with a `::before` counter plus *two* child elements (term + body) is **three** grid
  items in a two-column grid — the body wraps into the narrow counter column (one word per line).
  Fix: pin the term and body to `grid-column:2`, or wrap them in a single child.

## Render-gate checklist (per `screenshot.mjs`)

- Capture **light + dark + mobile** (`--scheme`, `--width 390`); read every image back.
- Each major claim has a chart you can point to.
- Boldness spent in one place per section; everything else quiet.
- Source-asserted numbers carry a `per <source>` tag; caveats section present.
- No dead-space-heavy chart; no chart that's pure decoration.
- Attribution + canonical link in the footer.
