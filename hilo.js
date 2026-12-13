const threadMain = document.querySelector('.home main');
const book = threadMain.querySelector('.book-trigger');
const threadCanvas = threadMain.querySelector('.course-thread');
const stages = [...threadMain.querySelectorAll('.course-stages > section')];
const pointerHover = matchMedia('(hover: hover) and (pointer: fine)');
let hovering = false;

function showBook() {
  threadMain.classList.toggle('thread-open', hovering || book.getAttribute('aria-pressed') === 'true');
}

book.addEventListener('pointerenter', event => {
  if (!pointerHover.matches || event.pointerType === 'touch') return;
  hovering = true;
  showBook();
});
book.addEventListener('pointerleave', () => {
  hovering = false;
  showBook();
});
book.addEventListener('click', () => {
  const opening = book.getAttribute('aria-pressed') !== 'true';
  book.setAttribute('aria-pressed', String(opening));
  if (!opening) hovering = false;
  showBook();
});

function drawPath(parent, data, delay) {
  const quiet = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  quiet.setAttribute('d', data);
  const animated = quiet.cloneNode();
  animated.setAttribute('pathLength', '1');
  animated.setAttribute('class', 'thread-drawn');
  animated.style.setProperty('--thread-delay', delay + 's');
  parent.append(quiet, animated);
}

function layoutThread() {
  const area = threadMain.getBoundingClientRect();
  const illustration = book.getBoundingClientRect();
  const startX = illustration.left - area.left + illustration.width * .035;
  const startY = illustration.bottom - area.top - illustration.height * .027;
  const fragment = document.createDocumentFragment();

  const firstFrame = stages[0].getBoundingClientRect();
  stages.forEach((stage, stageIndex) => {
    const frame = stage.getBoundingClientRect();
    const bridgeY = frame.top - area.top + 6;
    const edgeX = frame.left - area.left + 5;
    const links = [...stage.querySelectorAll('a')];
    const stacked = frame.top > firstFrame.bottom;
    const narrow = stages[1].getBoundingClientRect().top > firstFrame.bottom;
    const gutter = edgeX - 9;
    const bendY = bridgeY - 12;
    const bendX = narrow ? gutter : Math.max(startX, edgeX + frame.width * .94);
    const trunk = stacked
      ? `M ${edgeX} ${firstFrame.top - area.top + 6}
         Q ${gutter - 5} ${firstFrame.top - area.top + 12} ${gutter} ${firstFrame.top - area.top + 30}
         C ${gutter + 4} ${bridgeY - 55}, ${gutter - 4} ${bridgeY - 12}, ${edgeX} ${bridgeY}`
      : `M ${startX} ${startY}
         C ${startX - 25} ${startY + 28}, ${bendX} ${startY + 32}, ${bendX} ${bendY - 18}
         Q ${bendX} ${bendY}, ${bendX + (edgeX - bendX) * .22} ${bendY}
         Q ${edgeX + (bendX - edgeX) * .25} ${bendY - 4}, ${edgeX} ${bridgeY}`;
    drawPath(fragment, trunk, stacked ? .5 : 0);

    links.forEach((link, index) => {
      const box = link.getBoundingClientRect();
      const endX = box.left - area.left;
      const endY = box.top - area.top + box.height / 2;
      const laneX = endX - 7;
      const branch = `M ${edgeX} ${bridgeY} Q ${(edgeX + laneX) / 2} ${bridgeY - 9} ${laneX} ${bridgeY + 12} S ${laneX - 6} ${endY}, ${endX} ${endY}`;
      drawPath(fragment, branch, .52 + .08 * (index + stageIndex * 2));
    });
  });
  threadCanvas.replaceChildren(fragment);
}

threadMain.classList.add('thread-ready');
layoutThread();
new ResizeObserver(layoutThread).observe(threadMain);
document.fonts?.ready.then(layoutThread);
