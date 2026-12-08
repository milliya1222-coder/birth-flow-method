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
