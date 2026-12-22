const audience = document.querySelector(".audience");
const options = Array.from(audience.querySelectorAll("button"));

function showPerspective(selected) {
  for (const option of options) {
    const active = option === selected;
    option.setAttribute("aria-pressed", String(active));
    document.getElementById(option.getAttribute("aria-controls")).hidden = !active;
  }
}

for (const option of options) {
  option.addEventListener("click", () => showPerspective(option));
}

showPerspective(options[0]);
audience.hidden = false;

const menu = document.querySelector('#menu');
const links = document.querySelector('#links');
function toggleNav(open) {
  menu.setAttribute('aria-expanded', String(open));
  links.classList.toggle('active', open);
}
menu.onclick = () => toggleNav(!links.classList.contains('active'));
links.onclick = () => toggleNav(false);
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && links.classList.contains('active')) {
    toggleNav(false);
    menu.focus();
  }
});
const lang = document.querySelector('.lang');
const target = lang.getAttribute('href');
function matchSection() { lang.href = target + location.hash; }
matchSection();
window.addEventListener('hashchange', matchSection);

// Preserve links shared before the readings became part of the main page.
const previousSections = {
  '#readings': 'about-bfm', '#reading-1': 'about-bfm', '#reading-2': 'immersion',
  '#reading-3': 'learning', '#reading-4': 'sample', '#reading-5': 'junko'
};
function followSection() {
  const id = previousSections[location.hash];
  if (id) {
    history.replaceState(null, '', '#' + id);
    document.getElementById(id).scrollIntoView();
    matchSection();
  }
  if (location.hash === '#story') document.getElementById('story').open = true;
}
followSection();
window.addEventListener('hashchange', followSection);
