const map = document.querySelector('.course-map');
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
  let route = vertical
    ? `M 1 0 Q 1 ${startY - 5} ${startX} ${startY}`
    : `M 1 ${startY + 10} C ${startX * .4} ${startY + 13}, ${startX * .6} ${startY - 8}, ${startX} ${startY}`;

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
    ? ` Q 0 ${endY + 10}, 9 ${frame.height - 2}`
    : ` Q ${endX + 24} ${endY - 23}, ${frame.width - 1} ${endY - 9}`;
  thread.setAttribute('d', route);
}

traceRoute();
new ResizeObserver(traceRoute).observe(list);
document.fonts?.ready.then(traceRoute);
