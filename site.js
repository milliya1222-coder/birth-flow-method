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

function openReading() {
  const section = document.getElementById(location.hash.slice(1));
  if (section && section.matches('#readings details')) section.open = true;
}
openReading();
window.addEventListener('hashchange', openReading);
