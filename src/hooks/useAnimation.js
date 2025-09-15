import { useState, useEffect } from 'react'

export const useAnimation = () => {
  const [isAnimating, setIsAnimating] = useState(false)

  // Keyboard control for accessibility
  useEffect(() => {
    const handleKeyPress = (event) => {
      // Space bar or Enter to toggle animation
      if (event.code === 'Space' || event.code === 'Enter') {
        event.preventDefault()
        setIsAnimating(prev => !prev)
      }
    }

    window.addEventListener('keydown', handleKeyPress)

    return () => {
      window.removeEventListener('keydown', handleKeyPress)
    }
  }, [])

  const toggleAnimation = () => {
    setIsAnimating(prev => !prev)
  }

  return {
    isAnimating,
    toggleAnimation
  }
}