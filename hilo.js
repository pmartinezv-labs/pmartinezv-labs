const map = document.querySelector('.home main');
const list = map.querySelector('.course-route');
const visits = [...list.querySelectorAll('a')];
const thread = map.querySelector('.course-thread path');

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
  }
  thread.setAttribute('d', route);
}

traceRoute();
new ResizeObserver(traceRoute).observe(map);
document.fonts?.ready.then(traceRoute);

const illustration = map.querySelector('.story img');
const replay = map.querySelector('.replay');
const canvas = map.querySelector('canvas');
const pen = canvas.getContext('2d');
const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
let frameId;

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

function ease(time, delay, duration) {
  const phase = Math.max(0, Math.min(1, (time - delay) / duration));
  return (1 - Math.cos(Math.PI * phase)) / 2;
}

function paintBook(time) {
  pen.clearRect(0, 0, 600, 400);
  const opening = ease(time, 0, 1900);
  const angle = (1 - opening) * 1.04;
  for (const side of [-1, 1]) {
    pen.save();
    pen.translate(crease, 0);
    pen.transform(Math.cos(angle), -side * Math.sin(angle) * .56, 0, 1, 0, 0);
    pen.translate(-crease, 0);
    pen.beginPath();
    pen.rect(side < 0 ? 0 : crease, 0, side < 0 ? crease : 600 - crease, 400);
    pen.clip();
    pen.clip(paper);
    pen.drawImage(illustration, 0, 0, 600, 400);
    pen.restore();
  }

  for (const panel of panels) {
    const rise = ease(time, panel.delay, 1600);
    if (!rise) continue;
    pen.save();
    pen.clip(scenery);
    // Lift the paper figures from behind the page without stretching them.
    const folded = 1 - rise;
    pen.translate(panel.tilt * folded, 54 * folded);
    pen.translate(crease, panel.hinge);
    pen.rotate(panel.tilt * .005 * folded);
    pen.translate(-crease, -panel.hinge);
    pen.clip(panel.outline);
    pen.globalAlpha = rise * rise * (3 - 2 * rise);
    pen.drawImage(illustration, 0, 0, 600, 400);
    pen.restore();
  }
  // Blend over the cut edges before handing back to the original artwork.
  pen.save();
  pen.globalAlpha = ease(time, 3060, 440);
  pen.globalCompositeOperation = "destination-out";
  pen.fillRect(0, 0, 600, 400);
  pen.globalCompositeOperation = "lighter";
  pen.drawImage(illustration, 0, 0, 600, 400);
  pen.restore();
}

function finishBook() {
  cancelAnimationFrame(frameId);
  pen.clearRect(0, 0, 600, 400);
  map.classList.remove('opening');
}

function beginStory() {
  finishBook();
  traceRoute();
  void thread.getBoundingClientRect();
  map.classList.add('opening');
  const start = performance.now();
  function turn(now) {
    const elapsed = now - start;
    if (elapsed < 3500) {
      paintBook(elapsed);
      frameId = requestAnimationFrame(turn);
    } else {
      pen.clearRect(0, 0, 600, 400);
      pen.drawImage(illustration, 0, 0, 600, 400);
    }
  }
  turn(start);
}

function ready() {
  if (!pen || !window.Path2D) return;
  pen.setTransform(2, 0, 0, 2, 0, 0);
  for (const panel of panels) panel.outline = new Path2D(panel.shape);
  replay.hidden = false;
  replay.addEventListener('click', beginStory);
  thread.addEventListener('animationend', finishBook);
  reducedMotion.addEventListener('change', finishBook);
  if (!reducedMotion.matches) beginStory();
}
if (illustration.complete && illustration.naturalWidth) ready();
else illustration.addEventListener('load', ready, { once: true });
