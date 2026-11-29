/* Shared lightweight browser-demo behaviour. */
document.addEventListener("DOMContentLoaded", () => {
  document.querySelectorAll('.navbar a[href="index.html"]').forEach(link => {
    const label = (link.textContent || "").trim().toLowerCase();
    if (label.includes("logout") && !label.includes("admin")) {
      link.addEventListener("click", () => {
        localStorage.removeItem("skinelle_active_user_email");
      });
    }
  });
  document.querySelectorAll('a[href="#"]').forEach(link => {
    if (!link.hasAttribute("data-bs-toggle") && !link.id) {
      link.addEventListener("click", event => event.preventDefault());
    }
  });
});
