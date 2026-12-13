const threadMain = document.querySelector('.home main');
const book = threadMain.querySelector('.welcome-book img');
const canvas = threadMain.querySelector('.course-thread');
const stages = [...threadMain.querySelectorAll('.course-stages > section')];
const svgNamespace = 'http://www.w3.org/2000/svg';

function segment(tag, delay, duration) {
  const part = document.createElementNS(svgNamespace, tag);
  if (tag === 'path') part.setAttribute('pathLength', '1');
  part.style.setProperty('--thread-delay', delay + 's');
  if (duration) part.style.setProperty('--thread-duration', duration + 's');
  return part;
}

const spine = segment('path', .18, 1.4);
const routes = stages.map((stage, stageIndex) => ({
  stage,
  trunk: segment('path', 1.38, .58),
  stops: [...stage.querySelectorAll('a')].map((link, index) => {
    const delay = 1.77 + (index + stageIndex * 2) * .075;
    const endpoint = segment('circle', delay + .48);
    endpoint.setAttribute('r', '3');
    return {link, branch: segment('path', delay, .52), endpoint};
  })
}));

function layoutThread() {
  const area = threadMain.getBoundingClientRect();
  const illustration = book.getBoundingClientRect();
  const first = stages[0].getBoundingClientRect();
  const stacked = stages[1].getBoundingClientRect().top > first.bottom;
  const startX = illustration.left - area.left + illustration.width * .024;
  const startY = illustration.bottom - area.top - illustration.height * .026;
  const shelfY = first.top - area.top + 6;
  const marginX = first.left - area.left - 7;
  const joinX = stacked ? marginX : startX;

  spine.setAttribute('d', stacked
    ? `M ${startX} ${startY} C ${marginX - 18} ${startY + 10}, ${marginX - 10} ${startY + 30}, ${marginX} ${shelfY}`
    : `M ${startX} ${startY} C ${startX - 55} ${startY + 27}, ${startX + 76} ${startY + 65}, ${joinX} ${shelfY}`);

  for (const {stage, trunk, stops} of routes) {
    const frame = stage.getBoundingClientRect();
    const bridgeY = frame.top - area.top + 6;
    const edgeX = frame.left - area.left + 5;
    trunk.setAttribute('d', stacked
      ? `M ${joinX} ${shelfY} C ${marginX - 7} ${shelfY + (bridgeY - shelfY) * .33}, ${marginX - 3} ${bridgeY - 14}, ${edgeX} ${bridgeY}`
      : `M ${joinX} ${shelfY} C ${joinX + (edgeX - joinX) * .35} ${shelfY - 11}, ${edgeX + (joinX - edgeX) * .24} ${bridgeY + 9}, ${edgeX} ${bridgeY}`);
    for (const {link, branch, endpoint} of stops) {
      const box = link.getBoundingClientRect();
      const x = box.left - area.left;
      const y = box.top - area.top + box.height / 2;
      const lane = x - 7;
      branch.setAttribute('d', `M ${edgeX} ${bridgeY} Q ${(edgeX + lane) / 2} ${bridgeY - 7} ${lane} ${bridgeY + 12} S ${lane - 6} ${y}, ${x} ${y}`);
      endpoint.setAttribute('cx', x);
      endpoint.setAttribute('cy', y);
    }
  }
}

layoutThread();
canvas.append(spine, ...routes.flatMap(({trunk, stops}) =>
  [trunk, ...stops.flatMap(({branch, endpoint}) => [branch, endpoint])]));
new ResizeObserver(layoutThread).observe(threadMain);
document.fonts?.ready.then(layoutThread);
