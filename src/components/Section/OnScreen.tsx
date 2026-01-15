"use client";

import { ReactNode, RefObject, useRef, useEffect } from "react";
import useOnScreen from "@/hooks/onScreen";
import { useOnScreenContext } from "./OnScreenProvider";

type Props = {
  children?: ReactNode;
  sectionId?: string;
};

export default function OnScreen({ children, sectionId }: Props) {
  const onScreenRef = useRef<HTMLDivElement>(null);
  const { intersectionRatio } = useOnScreen(
    onScreenRef as RefObject<HTMLDivElement>
  );
  const { registerSection, unregisterSection, updateSectionVisibility } =
    useOnScreenContext();

  useEffect(() => {
    if (!sectionId) return;

    registerSection(sectionId);

    return () => {
      unregisterSection(sectionId);
    };
  }, [sectionId, registerSection, unregisterSection]);

  useEffect(() => {
    if (!sectionId) return;

    updateSectionVisibility(sectionId, intersectionRatio);
  }, [sectionId, intersectionRatio, updateSectionVisibility]);

  return <div ref={onScreenRef}>{children}</div>;
}
