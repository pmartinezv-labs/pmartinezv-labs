document.querySelectorAll('.course-menu').forEach(menu => {
  const trigger = menu.firstElementChild;
  function position() {
    menu.style.setProperty('--course-menu-top', Math.min(trigger.getBoundingClientRect().bottom + 8, window.innerHeight * .42) + 'px');
  }
  trigger.addEventListener('click', position);
  window.addEventListener('resize', position);
  menu.addEventListener('keydown', event => {
    if (event.key !== 'Escape' || !menu.open) return;
    event.preventDefault();
    menu.open = false;
    trigger.focus();
  });
  menu.addEventListener('click', event => {
    const link = event.target.closest('a');
    if (!link) return;
    if (link.pathname === location.pathname) trigger.focus({preventScroll:true});
    menu.open = false;
  });
});

const cabeceraPaneles = '.cabecera-comun .course-menu[open], .cabecera-comun .reading-tools > details[open]';
function recogerPanelesFuera(event) {
  document.querySelectorAll(cabeceraPaneles).forEach(panel => {
    if (!panel.contains(event.target)) panel.open = false;
  });
}
document.addEventListener('pointerdown', recogerPanelesFuera);
document.addEventListener('focusin', recogerPanelesFuera);
