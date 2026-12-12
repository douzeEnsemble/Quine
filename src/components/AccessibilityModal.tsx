import { useEffect, useId } from 'react'
import { useFocusTrap } from '../hooks/useFocusTrap'
import { setAccessibility, useAccessibility, type Accessibility } from '../lib/accessibility'
import { CloseIcon } from './icons'

const OPTIONS: { key: keyof Accessibility; label: string; detail: string }[] = [
  { key: 'largeText', label: 'Texte plus grand', detail: 'Agrandit textes, icônes et zones cliquables.' },
  { key: 'highContrast', label: 'Contraste élevé', detail: 'Renforce le contraste des textes et des bordures.' },
  { key: 'reduceMotion', label: 'Réduire les animations', detail: 'Coupe les transitions et les animations.' },
]

export function AccessibilityModal({ onClose }: { onClose: () => void }) {
  const titleId = useId()
  const panelRef = useFocusTrap<HTMLDivElement>()
  const value = useAccessibility()

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose()
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [onClose])

  return (
    <div className="modal-overlay" onClick={onClose}>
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
          <h2 id={titleId}>Accessibilité</h2>
          <button className="modal-close" onClick={onClose} aria-label="Fermer" title="Fermer">
            <CloseIcon />
          </button>
        </div>
        <ul className="accessibility-options">
          {OPTIONS.map(({ key, label, detail }) => (
            <li key={key}>
              <label className="accessibility-option">
                <input
                  type="checkbox"
                  checked={value[key]}
                  onChange={(e) => setAccessibility({ ...value, [key]: e.target.checked })}
                />
                <span>
                  <strong>{label}</strong>
                  <small>{detail}</small>
                </span>
              </label>
            </li>
          ))}
        </ul>
      </div>
    </div>
  )
}
