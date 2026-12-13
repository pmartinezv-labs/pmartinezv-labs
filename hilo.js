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
  const tipX = book.left - frame.left + book.width * .024;
  const tipY = book.bottom - frame.top - book.height * .027;
  const railX = Math.max(5, list.getBoundingClientRect().left - frame.left - 10);
  let route = `M ${tipX} ${tipY}
    C ${railX - 18} ${tipY + 36}, ${railX + 16} ${startY - 43}, ${railX} ${startY - 15}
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
function beginStory() {
  traceRoute();
  map.classList.add('opening');
}
if (illustration.complete) beginStory();
else illustration.addEventListener('load', beginStory, { once: true });
