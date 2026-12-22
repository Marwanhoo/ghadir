"use client";

import { useSyncExternalStore } from "react";
import {
  DEFAULT_IDENTITY,
  DEFAULT_LOGO,
  STORAGE_IDENTITY,
  STORAGE_LOGO,
  identityIds,
  logoIds,
  type IdentityId,
  type LogoId,
} from "@/content/identities";

/**
 * The identity direction and logo concept currently shown. The source of truth is the pair of attributes
 * on <html> (set before first paint by the boot script in components/layout/Chrome.tsx); this module
 * changes them, remembers the choice and tells subscribed components.
 */

const listeners = new Set<() => void>();
const subscribe = (listener: () => void) => {
  listeners.add(listener);
  return () => {
    listeners.delete(listener);
  };
};
const emit = () => listeners.forEach((listener) => listener());

const root = () => document.documentElement;

const readIdentity = (): IdentityId => {
  const value = root().dataset.identity as IdentityId | undefined;
  return value && identityIds.includes(value) ? value : DEFAULT_IDENTITY;
};

const readLogo = (): LogoId => {
  const value = root().dataset.logo as LogoId | undefined;
  return value && logoIds.includes(value) ? value : DEFAULT_LOGO;
};

const remember = (key: string, value: string) => {
  try {
    localStorage.setItem(key, value);
  } catch {
    /* private mode: the choice simply lasts for this page */
  }
};

/**
 * Runs `change` inside a view transition that spreads from the point that was clicked, when the browser
 * supports it and the visitor has not asked for reduced motion. Otherwise the change is immediate.
 */
function spreadFrom(point: { x: number; y: number } | undefined, change: () => void) {
  const doc = document as Document & { startViewTransition?: (callback: () => void) => { ready: Promise<void>; finished: Promise<void> } };
  const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  if (!point || !doc.startViewTransition || reduce) {
    change();
    return;
  }
  const html = root();
  html.dataset.identitySwitch = "";
  const transition = doc.startViewTransition(change);
  transition.ready
    .then(() => {
      const radius = Math.hypot(Math.max(point.x, window.innerWidth - point.x), Math.max(point.y, window.innerHeight - point.y));
      html.animate(
        { clipPath: [`circle(0px at ${point.x}px ${point.y}px)`, `circle(${radius}px at ${point.x}px ${point.y}px)`] },
        { duration: 950, easing: "cubic-bezier(0.65, 0, 0.35, 1)", pseudoElement: "::view-transition-new(root)" },
      );
    })
    .catch(() => {});
  transition.finished.finally(() => {
    delete html.dataset.identitySwitch;
  });
}

export function setIdentity(id: IdentityId, from?: { x: number; y: number }) {
  if (id === readIdentity()) return;
  spreadFrom(from, () => {
    root().dataset.identity = id;
    remember(STORAGE_IDENTITY, id);
    emit();
  });
}

export function setLogo(id: LogoId) {
  root().dataset.logo = id;
  remember(STORAGE_LOGO, id);
  emit();
}

export function resetStudio(from?: { x: number; y: number }) {
  setLogo(DEFAULT_LOGO);
  setIdentity(DEFAULT_IDENTITY, from);
}

/** Plays the opening curtain again. */
export function replayIntro() {
  const html = root();
  delete html.dataset.intro;
  void html.offsetWidth; // let the browser notice the attribute went away, so the animations restart
  html.dataset.intro = "play";
}

export const useIdentity = (): IdentityId => useSyncExternalStore(subscribe, readIdentity, () => DEFAULT_IDENTITY);
export const useLogo = (): LogoId => useSyncExternalStore(subscribe, readLogo, () => DEFAULT_LOGO);
