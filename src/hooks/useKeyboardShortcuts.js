import { useEffect } from 'react'
import { usePlayerStore } from '../store/usePlayerStore'

export const useKeyboardShortcuts = () => {
  const { togglePlay, playNext, playPrev } = usePlayerStore()

  useEffect(() => {
    const handler = (event) => {
      const targetTag = event.target?.tagName?.toLowerCase()
      if (targetTag === 'input' || targetTag === 'textarea') return

      if (event.code === 'Space') {
        event.preventDefault()
        togglePlay()
      }
      if (event.code === 'ArrowRight' && event.shiftKey) playNext()
      if (event.code === 'ArrowLeft' && event.shiftKey) playPrev()
    }

    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [togglePlay, playNext, playPrev])
}
