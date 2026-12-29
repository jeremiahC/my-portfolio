// Portfolio mock-up behaviour: plain JS, no framework.

// Intro video dialog
const dialog = document.querySelector(".video-dialog");
document.querySelector(".play button")?.addEventListener("click", () => dialog?.showModal());
dialog?.querySelector(".video-dialog__close")?.addEventListener("click", () => dialog.close());
dialog?.addEventListener("click", (e) => e.target === dialog && dialog.close());

// Section headings rise in once as they enter the view (off under reduced motion)
if (!matchMedia("(prefers-reduced-motion: reduce)").matches && "IntersectionObserver" in window) {
  document.documentElement.classList.add("motion");
  const observer = new IntersectionObserver(
    (entries) =>
      entries.forEach((e) => {
        if (e.isIntersecting) {
          e.target.classList.add("is-in");
          observer.unobserve(e.target);
        }
      }),
    { rootMargin: "0px 0px -10% 0px" },
  );
  document.querySelectorAll(".reveal").forEach((el) => observer.observe(el));
}

// The mock-up form sends nothing
document.querySelector(".form")?.addEventListener("submit", (e) => {
  e.preventDefault();
  const status = e.currentTarget.querySelector(".form__status");
  if (status) status.textContent = "This is a mock-up: nothing was sent.";
});
