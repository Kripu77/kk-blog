type Theme = "light" | "dark";

const STORAGE_KEY = "theme";
const root = document.documentElement;
const prefersDark = window.matchMedia("(prefers-color-scheme: dark)");

const currentTheme = (): Theme => {
  const chosen = root.dataset.theme;
  if (chosen === "light" || chosen === "dark") return chosen;
  return prefersDark.matches ? "dark" : "light";
};

const storeTheme = (theme: Theme) => {
  try {
    localStorage.setItem(STORAGE_KEY, theme);
  } catch {
    return;
  }
};

export function toggleTheme() {
  const next: Theme = currentTheme() === "dark" ? "light" : "dark";
  root.dataset.theme = next;
  storeTheme(next);
}

export function syncToggleLabel(button: HTMLButtonElement) {
  const target = currentTheme() === "dark" ? "light" : "dark";
  button.setAttribute("aria-label", `Switch to ${target} theme`);
}
