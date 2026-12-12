import { afterEach, describe, expect, it, vi } from 'vitest'
import { act, fireEvent, render, screen } from '@testing-library/react'
import { ACCESSIBILITY_KEY, applyAccessibility, parseAccessibility, setAccessibility } from '../lib/accessibility'
import { AccessibilityModal } from './AccessibilityModal'

const OFF = { largeText: false, highContrast: false, reduceMotion: false }

afterEach(() => {
  vi.restoreAllMocks()
  window.localStorage.clear()
})

describe('parseAccessibility', () => {
  it.each([null, 'illisible', 'null', '{"largeText":"oui"}'])('ne règle rien pour %s', (raw) => {
    expect(parseAccessibility(raw)).toEqual(OFF)
  })

  it('relit les trois réglages', () => {
    const on = { largeText: true, highContrast: true, reduceMotion: true }
    expect(parseAccessibility(JSON.stringify(on))).toEqual(on)
  })
})

describe('applyAccessibility', () => {
  it('pose un attribut par réglage et le retire', () => {
    const root = document.documentElement
    applyAccessibility({ largeText: true, highContrast: false, reduceMotion: true })
    expect(root).toHaveAttribute('data-large-text')
    expect(root).not.toHaveAttribute('data-high-contrast')
    expect(root).toHaveAttribute('data-reduce-motion')
    applyAccessibility(OFF)
    expect(root).not.toHaveAttribute('data-large-text')
    expect(root).not.toHaveAttribute('data-reduce-motion')
  })
})

describe('AccessibilityModal', () => {
  const box = (name: RegExp) => screen.getByRole('checkbox', { name })

  it('enregistre chaque choix sans toucher aux autres', () => {
    render(<AccessibilityModal onClose={() => {}} />)
    fireEvent.click(box(/Texte plus grand/))
    fireEvent.click(box(/Contraste élevé/))
    expect(box(/Texte plus grand/)).toBeChecked()
    expect(box(/Réduire les animations/)).not.toBeChecked()
    expect(parseAccessibility(window.localStorage.getItem(ACCESSIBILITY_KEY))).toEqual({
      ...OFF,
      largeText: true,
      highContrast: true,
    })
    fireEvent.click(box(/Contraste élevé/))
    expect(box(/Contraste élevé/)).not.toBeChecked()
  })

  it('suit un réglage changé ailleurs, puis cesse d’écouter', () => {
    const remove = vi.spyOn(window, 'removeEventListener')
    const { unmount } = render(<AccessibilityModal onClose={() => {}} />)
    act(() => {
      window.localStorage.setItem(ACCESSIBILITY_KEY, JSON.stringify({ reduceMotion: true }))
      window.dispatchEvent(new StorageEvent('storage'))
    })
    expect(box(/Réduire les animations/)).toBeChecked()
    unmount()
    expect(remove).toHaveBeenCalledWith('storage', expect.any(Function))
    act(() => setAccessibility(OFF))
  })

  it('garde le réglage pour la visite quand le stockage est refusé', () => {
    vi.spyOn(Storage.prototype, 'getItem').mockImplementation(() => {
      throw new Error('refusé')
    })
    vi.spyOn(Storage.prototype, 'setItem').mockImplementation(() => {
      throw new Error('refusé')
    })
    render(<AccessibilityModal onClose={() => {}} />)
    fireEvent.click(box(/Texte plus grand/))
    expect(box(/Texte plus grand/)).toBeChecked()
    act(() => setAccessibility(OFF))
  })

  it('se ferme par la croix, par Échap et par un clic à côté, pas par un clic dedans', () => {
    const onClose = vi.fn()
    const { unmount } = render(<AccessibilityModal onClose={onClose} />)
    fireEvent.click(screen.getByRole('dialog'))
    fireEvent.keyDown(document, { key: 'a' })
    expect(onClose).not.toHaveBeenCalled()
    fireEvent.click(screen.getByRole('button', { name: 'Fermer' }))
    fireEvent.keyDown(document, { key: 'Escape' })
    fireEvent.click(document.querySelector('.modal-overlay')!)
    expect(onClose).toHaveBeenCalledTimes(3)
    unmount()
    fireEvent.keyDown(document, { key: 'Escape' })
    expect(onClose).toHaveBeenCalledTimes(3)
  })
})
