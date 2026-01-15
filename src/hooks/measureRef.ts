/* https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserverEntry/contentRect */
import { useEffect, useState } from 'react'

let observer

const useMeasureRef = (refElement: Record<string, any>) => {
  const [isSetup, setIsSetup] = useState(false)
  const [dimensions, setDimensions] = useState({
    width: 0,
    height: 0,
  })

  function handleResize(entries) {
    entries.forEach((entry: Record<string, any>) => {
      // Currently we don't want to deal with Padding/Margin
      const { height, width } = entry.contentRect
      setDimensions({
        height,
        width,
      })
    })
  }

  useEffect(() => {
    const element = refElement ? refElement.current : null

    if (element) {
      if (!isSetup) {
        observer = new ResizeObserver(handleResize)
        observer.observe(element)
        setIsSetup(true)
      }
    } // Cleanup
  })
  return {
    isSetup,
    ...dimensions,
  }
}

export default useMeasureRef
