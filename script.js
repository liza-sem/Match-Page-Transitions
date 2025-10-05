document.addEventListener("DOMContentLoaded", () => {
  const { selectors, effect, threshold } = scrollAnimationConfig;

  const elements = document.querySelectorAll(selectors.join(','));
  if (!elements.length) return;

  const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add(effect);
        observer.unobserve(entry.target); // animate once
      }
    });
  }, { threshold });

  elements.forEach(el => observer.observe(el));
});
