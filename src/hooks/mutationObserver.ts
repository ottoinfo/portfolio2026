/*
 * Use the MutationObserver API for monitoring DOM updates
 */
import { useEffect, useState } from 'react'
let observer
const OPTIONS = {
  attributeFilter: ['style'],
  attributes: true,
  characterData: true,
  childList: true,
  subtree: true,
}

// TODO - Come back and FIX for Collabsable Component
// Not used anywhere currently
const useMutationObserver = (refElement: Record<string, any>): Record<string, any> => {
  const [dimensions, handleDimensions] = useState({
    width: null,
    height: null,
  })

  const setDimensions = () => {
    if (refElement.current) {
      const { scrollHeight, scrollWidth } = refElement.current
      handleDimensions({
        height: scrollHeight || 0,
        width: scrollWidth || 0,
      })
    }
  }

  useEffect(() => {
    const ObserverClass = window.MutationObserver || window.WebKitMutationObserver
    const element = refElement ? refElement.current : null

    if (element) {
      observer = new ObserverClass(setDimensions)
      observer.observe(element, OPTIONS)
      window.addEventListener('resize', setDimensions)
      setDimensions()
    }

    return () => {
      window.removeEventListener('resize', setDimensions)

      if (observer) {
        observer.disconnect()
      }
    }
  })
  return {
    dimensions,
  }
}

export default useMutationObserver
