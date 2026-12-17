const root = document.documentElement;
const button = document.getElementById("theme");

function label() {
  const next = root.dataset.theme === "dark" ? "light" : "dark";
  button.setAttribute("aria-label", `Switch to ${next} theme`);
  button.title = `Switch to ${next} theme`;
}

button.addEventListener("click", () => {
  root.dataset.theme = root.dataset.theme === "dark" ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch (e) {}
  label();
});

label();
document.getElementById("year").textContent = new Date().getFullYear();
