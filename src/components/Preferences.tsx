import { useId, useState } from "react"
import { createPortal } from "react-dom"
import { useFocusTrap } from "../hooks/useFocusTrap"
import { setAccessibility, useAccessibility, type Accessibility } from "../lib/accessibility"
import type { ThemePreference } from "../lib/theme"
import { CloseIcon, ThemeAutoIcon } from "./icons"

const THEMES: { value: ThemePreference; label: string }[] = [
  { value: 'system', label: 'Auto' },
  { value: 'light', label: 'Clair' },
  { value: 'dark', label: 'Sombre' },
]

const OPTIONS: { key: keyof Accessibility; label: string }[] = [
  { key: 'largeText', label: 'Texte plus grand' },
  { key: 'highContrast', label: 'Contraste élevé' },
  { key: 'reduceMotion', label: 'Réduire les animations' },
]

interface Props {
  theme: ThemePreference
  onThemeChange: (next: ThemePreference) => void
}

function PreferencesModal({ theme, onThemeChange, onClose }: Props & { onClose: () => void }) {
  const titleId = useId()
  const themeName = useId()
  const panelRef = useFocusTrap<HTMLDivElement>()
  const value = useAccessibility()

  return (
    <div
      className="modal-overlay"
      onClick={onClose}
      onKeyDown={(e) => {
        if (e.key === 'Escape') onClose()
      }}
    >
      <div
        ref={panelRef}
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        <div className="modal-panel-header">
          <h2 id={titleId}>Apparence et accessibilité</h2>
          <button className="modal-close" onClick={onClose} aria-label="Fermer" title="Fermer">
            <CloseIcon />
          </button>
        </div>
        <div className="theme-segments" role="radiogroup" aria-label="Thème">
          {THEMES.map(({ value: option, label }) => (
            <label key={option} className="theme-segment">
              <input type="radio" name={themeName} checked={theme === option} onChange={() => onThemeChange(option)} />
              <span>{label}</span>
            </label>
          ))}
        </div>
        <ul className="accessibility-options">
          {OPTIONS.map(({ key, label }) => (
            <li key={key}>
              <label className="accessibility-option">
                <input
                  type="checkbox"
                  checked={value[key]}
                  onChange={(e) => setAccessibility({ ...value, [key]: e.target.checked })}
                />
                <span>
                  <strong>{label}</strong>
                </span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}

/** Le bouton des réglages, en haut à droite de chaque écran, et son panneau. */
export function PreferencesButton(props: Props) {
  const [open, setOpen] = useState(false)
  return (
    <>
      <button
        className="icon-btn prefs-btn"
        onClick={() => setOpen(true)}
        aria-haspopup="dialog"
        aria-label="Apparence et accessibilité"
        title="Apparence et accessibilité"
      >
        <ThemeAutoIcon />
      </button>
      {open && createPortal(<PreferencesModal {...props} onClose={() => setOpen(false)} />, document.body)}
    </>
  )
}
