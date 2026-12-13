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
  const [endX, endY] = points.at(-1);
  const book = map.querySelector('.story').getBoundingClientRect();
  const tipX = book.left - frame.left + book.width * .49;
  const tipY = book.bottom - frame.top - book.height * .022;
  const railX = Math.max(5, list.getBoundingClientRect().left - frame.left - 10);
  let route = `M ${tipX} ${tipY}
    C ${tipX - 9} ${tipY + 55}, ${railX + 66} ${tipY + 4}, ${railX + 42} ${tipY + 24}
    C ${railX + 15} ${tipY + 47}, ${railX + 7} ${tipY + 4}, ${railX + 35} ${tipY + 20}
    C ${railX + 57} ${tipY + 36}, ${railX - 6} ${tipY + 21}, ${railX} ${startY - 15}
    Q ${railX - 6} ${startY + 7}, ${startX} ${startY}`;

  for (let index = 1; index < points.length; index += 1) {
    const [x0, y0] = points[index - 1];
    const [x1, y1] = points[index];
    if (vertical) {
      const rail = Math.min(x0, x1) - 12;
      route += ` Q ${rail} ${y0 + 5}, ${rail} ${(y0 + y1) / 2} T ${x1} ${y1}`;
    } else {
      const half = (x1 - x0) / 2;
      const rise = Math.min(y0, y1) - 11;
      route += ` C ${x0 + half * .5} ${rise}, ${x1 - half * .45} ${rise}, ${x1} ${y1}`;
    }
  }

  route += vertical
    ? ` Q ${railX} ${endY + 10}, ${railX + 8} ${frame.height - 12}`
    : ` Q ${endX + 24} ${endY - 23}, ${frame.width - 1} ${endY - 9}`;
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

function drawSheet(side, progress) {
  const angle = progress * Math.PI / 2;
  const reach = 574 * Math.sin(angle);
  const height = 330 * Math.cos(angle);
  const curve = 130 * Math.sin(angle * 2);
  pen.save();
  pen.translate(588, 735);
  pen.scale(side, 1);
  const paper = pen.createLinearGradient(0, 0, reach + 1, -height);
  paper.addColorStop(0, '#bda88a');
  paper.addColorStop(.24, '#fffaed');
  paper.addColorStop(1, '#e8d6b8');
  pen.fillStyle = paper;
  pen.strokeStyle = '#947453';
  pen.lineWidth = 2;
  pen.beginPath();
  pen.moveTo(0, 0);
  pen.bezierCurveTo(reach * .25, -curve - 42, reach * .68, -height - curve, reach, -height - 12);
  pen.lineTo(reach * .82, -height - 215);
  pen.bezierCurveTo(reach * .54, -height - curve - 245, reach * .18, -curve - 209, 0, -160);
  pen.closePath();
  pen.fill();
  pen.stroke();
  pen.restore();
}

function beginStory() {
  cancelAnimationFrame(frameId);
  pen.clearRect(0, 0, canvas.width, canvas.height);
  map.classList.remove('opening');
  traceRoute();
  map.classList.add('opening');
  const start = performance.now();
  function turn(now) {
    const elapsed = now - start;
    pen.clearRect(0, 0, canvas.width, canvas.height);
    if (elapsed >= 1900) return;
    pen.globalAlpha = Math.min(1, (1900 - elapsed) / 450);
    for (let sheet = 0; sheet < 4; sheet++) {
      const t = Math.max(0, Math.min(1, (elapsed - sheet * 165) / 1160));
      const progress = .04 + .96 * (1 - Math.cos(Math.PI * t)) / 2;
      drawSheet(-1, progress);
      drawSheet(1, progress);
    }
    frameId = requestAnimationFrame(turn);
  }
  frameId = requestAnimationFrame(turn);
}

function ready() {
  replay.hidden = false;
  replay.addEventListener('click', beginStory);
  if (!reducedMotion.matches) beginStory();
}
if (illustration.complete && illustration.naturalWidth) ready();
else illustration.addEventListener('load', ready, { once: true });
