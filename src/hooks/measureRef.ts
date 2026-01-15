/* https://developer.mozilla.org/en-US/docs/Web/API/ResizeObserverEntry/contentRect */
import { useEffect, useState, useRef, RefObject } from "react";

const useMeasureRef = (
  refElement: RefObject<HTMLElement> | null | undefined
) => {
  const [isSetup, setIsSetup] = useState(false);
  const [dimensions, setDimensions] = useState({
    width: 0,
    height: 0,
  });
  const observerRef = useRef<ResizeObserver | null>(null);
  const isSetupRef = useRef(false);

  function handleResize(entries: ResizeObserverEntry[]) {
    entries.forEach((entry: ResizeObserverEntry) => {
      // Currently we don't want to deal with Padding/Margin
      const { height, width } = entry.contentRect;
      setDimensions({
        height,
        width,
      });
    });
  }

  useEffect(() => {
    const element = refElement ? refElement.current : null;

    if (element && !isSetupRef.current) {
      observerRef.current = new ResizeObserver(handleResize);
      observerRef.current.observe(element);
      isSetupRef.current = true;
      // Update state asynchronously to avoid synchronous setState in effect
      queueMicrotask(() => {
        setIsSetup(true);
      });
    }

    return () => {
      if (observerRef.current) {
        observerRef.current.disconnect();
        observerRef.current = null;
        isSetupRef.current = false;
      }
    };
  }, [refElement]);
  return {
    isSetup,
    ...dimensions,
  };
};

export default useMeasureRef;
