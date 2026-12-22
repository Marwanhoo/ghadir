"use client";

import { useLayoutEffect } from "react";
import { Moon, Sun } from "lucide-react";
import { cn } from "@/lib/utils";

type Theme = "light" | "dark";

const current = (): Theme => (document.documentElement.dataset.theme === "dark" ? "dark" : "light");

function apply(theme: Theme) {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {}
}

export function ThemeToggle({ labels, className }: { labels: { toLight: string; toDark: string }; className?: string }) {
  // The inline script in <head> sets the theme before paint; React's dev-mode remount can clear it, so re-apply.
  useLayoutEffect(() => {
    try {
      const stored = localStorage.getItem("theme");
      const theme: Theme =
        stored === "light" || stored === "dark"
          ? stored
          : window.matchMedia("(prefers-color-scheme: dark)").matches
            ? "dark"
            : "light";
      document.documentElement.dataset.theme = theme;
    } catch {}
  }, []);

  function toggle(event: React.MouseEvent<HTMLButtonElement>) {
    const next: Theme = current() === "dark" ? "light" : "dark";
    const root = document.documentElement;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!document.startViewTransition || reduce) {
      apply(next);
      return;
    }
    // Circular reveal that grows from the toggle itself.
    const rect = event.currentTarget.getBoundingClientRect();
    const x = rect.left + rect.width / 2;
    const y = rect.top + rect.height / 2;
    const radius = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
    root.dataset.themeSwitch = "";
    const transition = document.startViewTransition(() => apply(next));
    transition.ready
      .then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${radius}px at ${x}px ${y}px)`] },
          { duration: 750, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
        );
      })
      .catch(() => {});
    transition.finished.finally(() => {
      delete root.dataset.themeSwitch;
    });
  }

  return (
    <button
      type="button"
      onClick={toggle}
      className={cn(
        "group relative grid size-10 place-items-center rounded-full border border-line text-ink transition-colors duration-300 hover:border-accent hover:text-accent-ink",
        className,
      )}
    >
      <span className="sr-only dark:hidden">{labels.toDark}</span>
      <span className="sr-only hidden dark:inline">{labels.toLight}</span>
      <Moon aria-hidden strokeWidth={1.5} className="size-[1.05rem] transition-transform duration-500 ease-expo group-hover:-rotate-12 dark:hidden" />
      <Sun aria-hidden strokeWidth={1.5} className="hidden size-[1.05rem] transition-transform duration-500 ease-expo group-hover:rotate-45 dark:block" />
    </button>
  );
}
