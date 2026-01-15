/*
 * Use the MutationObserver API for monitoring DOM updates
 */
import { useEffect, useState, RefObject } from "react";
let observer: MutationObserver | null = null;
const OPTIONS = {
  attributeFilter: ["style"],
  attributes: true,
  characterData: true,
  childList: true,
  subtree: true,
};

// TODO - Come back and FIX for Collapsable Component
// Not used anywhere currently
const useMutationObserver = (
  refElement: RefObject<HTMLElement> | null | undefined
): { dimensions: { width: number | null; height: number | null } } => {
  const [dimensions, handleDimensions] = useState<{
    width: number | null;
    height: number | null;
  }>({
    width: null,
    height: null,
  });

  const setDimensions = () => {
    if (refElement?.current) {
      const { scrollHeight, scrollWidth } = refElement.current;
      handleDimensions({
        height: scrollHeight || 0,
        width: scrollWidth || 0,
      });
    }
  };

  useEffect(() => {
    const ObserverClass =
      window.MutationObserver ||
      (
        window as typeof window & {
          WebKitMutationObserver?: typeof MutationObserver;
        }
      ).WebKitMutationObserver;
    const element = refElement ? refElement.current : null;

    if (!ObserverClass) {
      return;
    }

    if (element && ObserverClass) {
      observer = new ObserverClass(setDimensions);
      observer.observe(element, OPTIONS);
      window.addEventListener("resize", setDimensions);
      // Update state asynchronously to avoid synchronous setState in effect
      queueMicrotask(() => {
        setDimensions();
      });
    }

    return () => {
      window.removeEventListener("resize", setDimensions);

      if (observer) {
        observer.disconnect();
      }
    };
  });
  return {
    dimensions,
  };
};

export default useMutationObserver;
