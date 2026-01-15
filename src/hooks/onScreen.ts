/*
 * Building a component that will check if it is in VIEW
 * https://developer.mozilla.org/en-US/docs/Web/API/Intersection_Observer_API
 * https://developers.google.com/web/updates/2016/04/intersectionobserver
 * Need a Polyfill for IE -> https://caniuse.com/#feat=intersectionobserver
 */
import { useState, useEffect, useRef, useCallback, RefObject } from "react";

function buildThresholdList() {
  const thresholds = [];
  const numSteps = 50;

  for (let i = 1.0; i <= numSteps; i++) {
    const ratio = i / numSteps;
    thresholds.push(ratio);
  }

  thresholds.push(0);
  return thresholds;
}

const options = {
  root: null,
  rootMargin: "0px",
  threshold: buildThresholdList(),
};
export default function useOnScreen(
  refElement: RefObject<HTMLDivElement> | null | undefined
) {
  const [isFeatureAvailable] = useState(
    typeof IntersectionObserver !== "undefined"
  );
  const isSetupRef = useRef(false);
  const [isSetup, setIsSetup] = useState(false);
  const [isViewable, setIsViewable] = useState(false);
  const [direction, setDirection] = useState("down");
  const [intersectionRatio, setIntersectionRatio] = useState(0);

  const handleIntersect = useCallback(
    (entries: IntersectionObserverEntry[]) => {
      entries.forEach((entry: IntersectionObserverEntry) => {
        // Convert from 0-1 to Percentage 0-100
        const percentage = Math.round(entry.intersectionRatio * 100);
        setIsViewable(percentage > 0);
        setDirection(percentage >= intersectionRatio ? "up" : "down"); // TODO - try to get working

        setIntersectionRatio(percentage);
      });
    },
    [intersectionRatio]
  );

  useEffect(() => {
    const element = refElement ? refElement.current : null;

    if (element && typeof IntersectionObserver !== "undefined") {
      if (!isSetupRef.current) {
        const observer = new IntersectionObserver(handleIntersect, options);
        observer.observe(element);
        isSetupRef.current = true;
        // Update state asynchronously to avoid synchronous setState in effect
        queueMicrotask(() => {
          setIsSetup(true);
        });
      }
    }
  }, [refElement, handleIntersect]);
  return {
    direction,
    intersectionRatio,
    isFeatureAvailable,
    isSetup,
    isViewable,
  };
}
