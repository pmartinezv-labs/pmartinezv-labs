const map = document.querySelector('.home main');
const list = map.querySelector('.course-route');
const visits = [...list.querySelectorAll('a')];
const thread = map.querySelector('.course-thread path');

const measure = thread.cloneNode();
const lengths = [];
function traceRoute() {
  const frame = map.getBoundingClientRect();
  const first = visits[0].getBoundingClientRect();
  const second = visits[1].getBoundingClientRect();
  const vertical = second.top >= first.bottom;
  const points = visits.map(visit => {
    const box = visit.getBoundingClientRect();
    return vertical
      ? [box.left - frame.left, box.top - frame.top + box.height / 2]
      : [box.left - frame.left + box.width / 2, box.top - frame.top];
  });
  const [startX, startY] = points[0];
  const book = map.querySelector('.story').getBoundingClientRect();
  const tipX = book.left - frame.left + book.width * .49;
  const tipY = book.bottom - frame.top - book.height * .022;
  const railX = Math.max(5, list.getBoundingClientRect().left - frame.left - 10);
  const elbow = tipY + Math.min(37, (startY - tipY) * .27);
  const approach = vertical ? startY - 12 : startY - 8;
  let route = `M ${tipX} ${tipY}
    C ${tipX - 6} ${elbow + 21}, ${railX + 52} ${elbow - 19}, ${railX + 30} ${elbow + 4}
    c -18 19, -36 -14, -13 -10
    C ${railX + 50} ${elbow}, ${railX} ${elbow + 20}, ${railX} ${approach - 16}
    Q ${railX} ${startY}, ${startX} ${startY}`;

  measure.setAttribute('d', route);
  lengths[0] = measure.getTotalLength();
  for (let index = 1; index < points.length; index += 1) {
    const [x0, y0] = points[index - 1];
    const [x1, y1] = points[index];
    if (vertical) {
      const rail = Math.min(x0, x1) - 12;
      const middle = (y0 + y1) / 2;
      route += ` C ${rail} ${y0 + 8}, ${rail} ${middle - 9}, ${rail} ${middle}
                 S ${rail} ${y1 - 7}, ${x1} ${y1}`;
    } else {
      const gap = (x1 - x0) * .38;
      const high = Math.min(y0, y1) - 18;
      const middle = (x0 + x1) / 2;
      route += ` C ${x0 + gap} ${y0}, ${middle - gap * .5} ${high}, ${middle} ${high}
                 S ${x1 - gap} ${y1}, ${x1} ${y1}`;
    }
    measure.setAttribute('d', route);
    lengths[index] = measure.getTotalLength();
  }
  thread.setAttribute('d', route);
}

traceRoute();
new ResizeObserver(traceRoute).observe(map);
document.fonts?.ready.then(traceRoute);

const illustration = map.querySelector('.story img');
const replay = map.querySelector('.replay');

const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
const layers = [];
let running = [];

// Coordinates follow the printed edges of the 600 × 400 artwork.
const crease = 294;
const pageEdge = 'M0 265 L29 269 L56 293 L104 290 L150 303 L190 302 L230 309 L258 302 L290 316 L322 309 L349 293 L395 290 L436 309 L476 312 L521 323 L559 298 L600 267';
const paper = new Path2D(pageEdge + ' V400 H0 Z');
const scenery = new Path2D(pageEdge + ' V0 H0 Z');
const panels = [
  { shape: 'M0 0 H251 L269 159 L258 202 L259 266 L250 323 H0 Z', hinge: 307, delay: 1250, tilt: 12 },
  { shape: 'M319 0 H600 V340 H324 L322 282 L330 226 L348 205 Z', hinge: 315, delay: 1510, tilt: -10 },
  { shape: 'M249 0 H321 L350 205 L332 226 L324 282 L326 340 H248 L257 266 L257 202 L267 159 Z', hinge: 313, delay: 1750, tilt: 0 }
];

// Cut each piece once. The browser only moves cached layers during playback.
function layer(...masks) {
  const part = document.createElement('canvas');
  part.width = 1200;
  part.height = 800;
  part.hidden = true;
  part.setAttribute('aria-hidden', 'true');
  const ctx = part.getContext('2d');
  ctx.scale(2, 2);
  masks.forEach(mask => ctx.clip(mask));
  ctx.drawImage(illustration, 0, 0, 600, 400);
  illustration.after(part);
  layers.push(part);
  return part;
}

function prepare() {
  for (const side of [-1, 1]) {
    const half = new Path2D();
    half.rect(side < 0 ? 0 : crease, 0, side < 0 ? crease : 600 - crease, 400);
    const page = layer(paper, half);
    page.style.transformOrigin = '49% 84%';
  }
  for (const panel of panels) {
    const figure = layer(scenery, new Path2D(panel.shape));
    figure.style.transformOrigin = '49% ' + panel.hinge / 4 + '%';
  }
}

function finishBook() {
  running.forEach(animation => animation.cancel());
  running = [];
  layers.forEach(part => part.hidden = true);
}

function play(target, frames, delay, duration, easing = 'cubic-bezier(.33,0,.2,1)') {
  running.push(target.animate(frames, { delay, duration, easing, fill: 'both' }));
  return running.at(-1);
}

function beginStory() {
  finishBook();
  if (reducedMotion.matches) return;
  if (!layers.length) prepare();
  traceRoute();
  layers.forEach(part => part.hidden = false);
  document.documentElement.classList.remove('preparing');
  play(illustration, [{opacity:0},{opacity:1}], 2680, 420);
  layers.forEach((part, i) => {
    const panel = panels[i - 2];
    const start = panel
      ? 'translateY(10%) rotate(' + panel.tilt * .22 + 'deg)'
      : 'perspective(1100px) rotateY(' + (i ? 53 : -53) + 'deg) skewY(' + (i ? -14 : 14) + 'deg)';
    play(part, [{transform:start},{transform:'none'}], panel ? panel.delay - 480 : 0, panel ? 1550 : 1720);
    play(part, [{opacity:0},{opacity:1}], panel ? panel.delay - 480 : 0, panel ? 1070 : 580);
    play(part, [{opacity:1},{opacity:0}], 3080, 140).effect.updateTiming({fill:'forwards'});
  });
  const reveal = [{opacity:0,transform:'translateY(9px)'},{opacity:1,transform:'none'}];
  play(map.querySelector('h1'), reveal, 100, 970);
  play(map.querySelector('figure'), reveal, 640, 1050);
  play(map.querySelector('h2'), reveal, 1350, 850);

  // The thread and each cover share the same distance clock, even in a column.
  const delay = 2090, duration = 3050;
  thread.style.strokeDasharray = "1 1";
  play(thread, [{strokeDashoffset:'1'},{strokeDashoffset:'0'}], delay, duration, 'ease-in-out');
  const clock = running.at(-1);
  visits.forEach((link, index) => {
    const fraction = lengths[index] / lengths.at(-1);
    // Invert CSS ease-in-out (0.42, 0, 0.58, 1).
    const u = .5 - Math.sin(Math.asin(1 - 2 * fraction) / 3);
    const arrival = delay + duration * (1.26*u - .78*u*u + .52*u*u*u);
    play(link, [{filter:'saturate(.22)'},{filter:'saturate(1)'}], arrival - 270, 550);
  });
  running.at(-1).onfinish = () => {
    if (running.includes(clock)) finishBook();
  };
}

function ready() {
  replay.hidden = false;
  replay.addEventListener('click', beginStory);
  reducedMotion.addEventListener('change', finishBook);
  if (document.documentElement.classList.contains('preparing')) beginStory();
}
if (illustration.complete && illustration.naturalWidth) ready();
else illustration.addEventListener('load', ready, { once: true });
