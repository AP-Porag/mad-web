// components/layout/ThemeScript.tsx
// Server Component — renders the anti-flash script in SSR HTML where it executes before paint.
const THEME_INIT = `
(function() {
  try {
    var stored = localStorage.getItem("theme");
    var system = window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light";
    var theme = stored === "light" || stored === "dark" ? stored : system;
    document.documentElement.classList.toggle("dark", theme === "dark");
    document.documentElement.style.colorScheme = theme;
  } catch (e) {}
})();
`.trim()

export function ThemeScript(): React.JSX.Element {
    return (
        <script
            id="theme-init"
            dangerouslySetInnerHTML={{ __html: THEME_INIT }}
        />
    )
}