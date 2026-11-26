const toast = document.getElementById("toast");
let toastTimer;

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => toast.classList.remove("show"), 2600);
}

document.querySelectorAll("[data-toast]").forEach(el => {
  el.addEventListener("click", () => showToast(el.dataset.toast));
});

document.getElementById("approveBtn")?.addEventListener("click", (e) => {
  e.currentTarget.textContent = "Candidate approved ✓";
  e.currentTarget.style.background = "#5b8a55";
  showToast("Verification state changed to APPROVED");
});

document.getElementById("filterBtn")?.addEventListener("click", (e) => {
  const cards = [...document.querySelectorAll(".job-card")];
  const active = e.currentTarget.dataset.filtered === "true";
  cards.forEach(card => {
    card.classList.toggle("hidden", !active && !card.classList.contains("matched"));
  });
  e.currentTarget.dataset.filtered = active ? "false" : "true";
  e.currentTarget.textContent = active ? "Show matched only" : "Show all opportunities";
});

document.getElementById("demoBtn")?.addEventListener("click", () => {
  document.querySelector("#proof").scrollIntoView({behavior:"smooth"});
  showToast("Interactive demo loaded — explore verification below");
});

document.querySelectorAll(".step").forEach(step => {
  step.addEventListener("click", () => {
    document.querySelectorAll(".step").forEach(s => s.classList.remove("active"));
    step.classList.add("active");
    showToast(`${step.querySelector("h3").textContent} selected`);
  });
});

document.querySelectorAll(".job-apply").forEach(btn => {
  btn.addEventListener("click", () => showToast("Application started — demo mode"));
});
