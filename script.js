(() => {
  const root = document.documentElement;
  const themeToggle = document.querySelector(".theme-toggle");
  const themeLabel = document.querySelector(".theme-toggle__label");
  const themeIcon = document.querySelector(".theme-toggle__icon");
  const themeColorMeta = document.querySelector('meta[name="theme-color"]');
  const storageKey = "kolisi-portfolio-theme";

  function getSavedTheme() {
    try {
      return localStorage.getItem(storageKey);
    } catch {
      return null;
    }
  }

  function saveTheme(theme) {
    try {
      localStorage.setItem(storageKey, theme);
    } catch {
      // Theme switching still works when browser storage is unavailable.
    }
  }

  function updateTheme(theme) {
    const isDark = theme === "dark";

    if (isDark) {
      root.dataset.theme = "dark";
    } else {
      root.removeAttribute("data-theme");
    }

    themeToggle.setAttribute("aria-pressed", String(isDark));
    themeToggle.setAttribute(
      "aria-label",
      isDark ? "Switch to light mode" : "Switch to dark mode"
    );
    themeLabel.textContent = isDark ? "Light" : "Dark";
    themeIcon.textContent = isDark ? "☼" : "◐";
    themeColorMeta.setAttribute("content", isDark ? "#121815" : "#F6F1E7");
    saveTheme(theme);
  }

  const savedTheme = getSavedTheme();
  updateTheme(savedTheme === "dark" ? "dark" : "light");

  themeToggle.addEventListener("click", () => {
    const nextTheme = root.dataset.theme === "dark" ? "light" : "dark";
    updateTheme(nextTheme);
  });

  const revealItems = document.querySelectorAll(".reveal");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (reduceMotion || !("IntersectionObserver" in window)) {
    revealItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries, currentObserver) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          currentObserver.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.12,
      rootMargin: "0px 0px -30px 0px"
    }
  );

  revealItems.forEach((item) => observer.observe(item));
})();