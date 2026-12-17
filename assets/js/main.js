document.documentElement.classList.add("js");

const config = window.OBS_CONFIG ?? { CALENDLY_URL: "", OBA_FORM_URL: "" };
const header = document.querySelector("[data-header]");
const menuButton = document.querySelector("[data-menu-button]");
const menu = document.querySelector("[data-menu]");
const menuLabel = document.querySelector("[data-menu-label]");
const toast = document.querySelector("[data-toast]");
const toastTitle = document.querySelector("[data-toast-title]");
const toastText = document.querySelector("[data-toast-text]");
const toastClose = document.querySelector("[data-toast-close]");
let toastTimer;

const isExternalHttpsUrl = (value) => {
  try {
    return new URL(value).protocol === "https:";
  } catch {
    return false;
  }
};

function showToast(title, message) {
  window.clearTimeout(toastTimer);
  toastTitle.textContent = title;
  toastText.textContent = message;
  toast.hidden = false;
  toastTimer = window.setTimeout(() => {
    toast.hidden = true;
  }, 6500);
}

function openConfiguredUrl(url, kind) {
  if (isExternalHttpsUrl(url)) {
    window.open(url, "_blank", "noopener,noreferrer");
    return;
  }

  if (kind === "oba") {
    showToast(
      "Pré-inscription OBA Academy",
      "Le questionnaire de pré-inscription sera activé prochainement. Revenez très vite ou contactez OBS Agency par email."
    );
  } else {
    showToast(
      "Réservation d’appel",
      "Le lien de réservation sera activé prochainement. Vous pouvez déjà écrire à OBS Agency pour être recontacté(e)."
    );
  }
}

document.querySelectorAll("[data-action]").forEach((button) => {
  button.addEventListener("click", () => {
    const kind = button.dataset.action;
    openConfiguredUrl(kind === "oba" ? config.OBA_FORM_URL : config.CALENDLY_URL, kind);
  });
});

function setMenuState(isOpen, { returnFocus = false } = {}) {
  const wasOpen = menu?.classList.contains("is-open");
  menu?.classList.toggle("is-open", isOpen);
  menuButton?.setAttribute("aria-expanded", String(isOpen));
  document.body.classList.toggle("menu-open", isOpen);

  if (menuLabel) {
    menuLabel.textContent = isOpen ? "Fermer le menu" : "Ouvrir le menu";
  }

  if (!isOpen && wasOpen && returnFocus) {
    window.requestAnimationFrame(() => menuButton?.focus());
  }
}

function closeMenu(options) {
  setMenuState(false, options);
}

menuButton?.addEventListener("click", () => {
  const isOpen = menuButton.getAttribute("aria-expanded") === "true";
  setMenuState(!isOpen);
});

document.querySelectorAll(".main-nav a").forEach((link) => {
  link.addEventListener("click", () => closeMenu({ returnFocus: true }));
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && menu?.classList.contains("is-open")) {
    closeMenu({ returnFocus: true });
  }
});

toastClose?.addEventListener("click", () => { toast.hidden = true; });

window.addEventListener("scroll", () => {
  header?.classList.toggle("is-scrolled", window.scrollY > 14);
}, { passive: true });

const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window && !window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("is-visible"));
}

document.querySelector("#current-year").textContent = new Date().getFullYear();
