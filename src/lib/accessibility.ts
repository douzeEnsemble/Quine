/** Réglages d'accessibilité de la famille douzeEnsemble : trois choix
 * indépendants, gardés sur l'appareil et reflétés par des attributs sur
 * <html>, que lisent les feuilles de style. */
import { useSyncExternalStore } from 'react'

export interface Accessibility {
  largeText: boolean
  highContrast: boolean
  reduceMotion: boolean
}

export const ACCESSIBILITY_KEY = 'bingo.a11y.v1'

const ATTRIBUTES: Record<keyof Accessibility, string> = {
  largeText: 'data-large-text',
  highContrast: 'data-high-contrast',
  reduceMotion: 'data-reduce-motion',
}

// Repli quand le stockage est refusé : le réglage vaut pour la visite.
let memory: string | null = null
const listeners = new Set<() => void>()

function readRaw(): string | null {
  try {
    return window.localStorage.getItem(ACCESSIBILITY_KEY)
  } catch {
    return memory
  }
}

export function parseAccessibility(raw: string | null): Accessibility {
  let saved: Partial<Record<keyof Accessibility, unknown>> | null = null
  try {
    saved = JSON.parse(raw as string)
  } catch {
    // contenu illisible : aucun réglage
  }
  return {
    largeText: saved?.largeText === true,
    highContrast: saved?.highContrast === true,
    reduceMotion: saved?.reduceMotion === true,
  }
}

export function setAccessibility(next: Accessibility) {
  memory = JSON.stringify(next)
  try {
    window.localStorage.setItem(ACCESSIBILITY_KEY, memory)
  } catch {
    // stockage indisponible : voir `memory`
  }
  for (const listener of listeners) listener()
}

export function applyAccessibility(value: Accessibility) {
  for (const key of Object.keys(ATTRIBUTES) as (keyof Accessibility)[]) {
    document.documentElement.toggleAttribute(ATTRIBUTES[key], value[key])
  }
}

function subscribe(listener: () => void) {
  listeners.add(listener)
  // Réglage changé dans un autre onglet.
  window.addEventListener('storage', listener)
  return () => {
    listeners.delete(listener)
    window.removeEventListener('storage', listener)
  }
}

export function useAccessibility(): Accessibility {
  return parseAccessibility(useSyncExternalStore(subscribe, readRaw))
}
