"use client";

export function ThemeSwitch() {
  const toggle = () => {
    const dark = document.documentElement.classList.toggle("dark");
    try {
      localStorage.setItem("theme", dark ? "dark" : "light");
    } catch {
      // Storage can be blocked. The switch still works for this visit.
    }
  };

  // Both labels are rendered and CSS picks one, so there is no hydration mismatch.
  return (
    <button onClick={toggle} className="min-h-11 px-1 font-pen text-[17px]">
      <span className="dark:hidden">Black paper</span>
      <span className="hidden dark:inline">White paper</span>
    </button>
  );
}
