document.addEventListener("DOMContentLoaded", () => {
  const currentDay = document.getElementById("current-day");
  const currentMonth = document.getElementById("current-month");

  if (!currentDay || !currentMonth) return;

  const today = new Date();
  const day = today.getDate();
  const month = new Intl.DateTimeFormat("es-ES", {
    month: "long"
  }).format(today);

  currentDay.textContent = day;
  currentMonth.textContent = month;
});

function iniciarCristal() {
  const barra = document.querySelector(".tech-glass");

  if (!barra) return;

  const movimientoReducido = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  );

  const punteroPreciso = window.matchMedia(
    "(hover: hover) and (pointer: fine)"
  );

  barra.addEventListener("pointermove", (event) => {
    if (movimientoReducido.matches || !punteroPreciso.matches) return;

    const rect = barra.getBoundingClientRect();

    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    barra.style.setProperty("--reflection-x", `${x}%`);
    barra.style.setProperty("--reflection-y", `${y}%`);
  });

  barra.addEventListener("pointerleave", () => {
    barra.style.removeProperty("--reflection-x");
    barra.style.removeProperty("--reflection-y");
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarCristal);
} else {
  iniciarCristal();
}
function ajustarAltoNavbar() {
  const nav = document.querySelector(".custom-navbar");
  if (!nav) return;
  document.documentElement.style.setProperty(
    "--navbar-height",
    `${nav.offsetHeight}px`
  );
}

window.addEventListener("load", ajustarAltoNavbar);
window.addEventListener("resize", ajustarAltoNavbar);