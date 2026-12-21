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
const form = document.querySelector('#interest');
form.onsubmit = event => {
  event.preventDefault();
  const ja = document.documentElement.lang === 'ja';
  const body = [...form.querySelectorAll('textarea,select')].filter(x => x.value.trim())
    .map(x => x.parentNode.firstChild.textContent + '\n' + x.value.trim()).join('\n\n');
  const status = form.querySelector('[role=status]');
  if (!body) {
    status.textContent = ja ? 'いずれかの項目にご回答ください。' : 'Please answer at least one question.';
    return;
  }
  status.textContent = ja ? 'メールが開かない場合は、下記のアドレスに直接お送りください。' : 'If your email app does not open, please use the address below.';
  location.href = 'mailto:matriyoga@gmail.com?subject=BFM%20Nepal%20Immersion%202027&body=' + encodeURIComponent(body);
};
