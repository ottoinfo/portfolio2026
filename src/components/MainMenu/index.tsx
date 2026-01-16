"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { useOnScreenContext } from "@/components/Section/OnScreenProvider";
import MainMenuLink from "./MainMenuLink";

const myCallbackFunction = (
  element: HTMLElement | null,
  callback: () => void
) => {
  console.log("Scroll has finished!");
  // Manage focus for accessibility
  element?.setAttribute("tabindex", "-1");
  element?.focus();

  // Remove tabindex after blur to avoid tab order issues
  element?.addEventListener(
    "blur",
    () => {
      element?.removeAttribute("tabindex");
    },
    { once: true }
  );
  document.documentElement.removeEventListener("scrollend", callback);
};

const scrollTo = (id: string) => {
  if (!id) return;

  if (id === "about" || id === "top") {
    const element = document.getElementById("about");
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
    const scrollEndCallback = () =>
      myCallbackFunction(element, scrollEndCallback);
    document.documentElement.addEventListener("scrollend", scrollEndCallback);
  } else {
    const element = document.getElementById(id);
    if (!element) return;
    const scrollEndCallback = () =>
      myCallbackFunction(element, scrollEndCallback);
    document.documentElement.addEventListener("scrollend", scrollEndCallback);

    element?.scrollIntoView({
      behavior: "smooth",
    });
  }
};

const calculateLineWidth = (
  ratio: number,
  min: number = 0,
  max: number = 100,
  reset: boolean = false
): number => {
  const defaultWidth = 35;
  const maxWidth = 75;

  // If reset is true, return default width
  if (reset) {
    return defaultWidth;
  }

  // If ratio is below min threshold, return default width
  if (ratio < min) {
    return defaultWidth;
  }

  // If ratio is at or above max, return max width
  if (ratio >= max) {
    return maxWidth;
  }

  // Scale from defaultWidth to maxWidth based on ratio between min and max
  const scale = (ratio - min) / (max - min);
  return defaultWidth + scale * (maxWidth - defaultWidth);
};

export default function MainMenu() {
  const pathname = usePathname();
  const { getSectionRatio } = useOnScreenContext();

  useEffect(() => {
    const currentId = pathname.replace("/", "");
    scrollTo(currentId);
  }, [pathname]);

  const aboutRatio = getSectionRatio("about");
  const timelineRatio = getSectionRatio("timeline");
  const personalRatio = getSectionRatio("personal");

  return (
    <nav
      className="nav hidden lg:flex flex-col grow"
      aria-label="In-page jump links"
      role="navigation"
    >
      <ul className="flex flex-col pt-16 w-max h-full gap-4">
        <li>
          <MainMenuLink
            href="/about"
            className="flex items-center gap-2"
            aria-label="Navigate to About section"
          >
            <span
              className="h-px bg-current transition-all duration-300"
              style={{
                width: `${calculateLineWidth(aboutRatio, 20, 100, false)}px`,
              }}
              aria-hidden="true"
            />
            <span>About</span>
          </MainMenuLink>
        </li>

        <li>
          <MainMenuLink
            href="/timeline"
            className="flex items-center gap-2"
            aria-label="Navigate to Timeline section"
          >
            <span
              className="h-px bg-current transition-all duration-300"
              style={{
                width: `${calculateLineWidth(timelineRatio, 40, 50, false)}px`,
              }}
              aria-hidden="true"
            />
            <span>Timeline</span>
          </MainMenuLink>
        </li>

        <li>
          <MainMenuLink
            href="/personal"
            className="flex items-center gap-2"
            aria-label="Navigate to Personal and Interests section"
          >
            <span
              className="h-px bg-current transition-all duration-300"
              style={{
                width: `${calculateLineWidth(personalRatio, 20, 50, false)}px`,
              }}
              aria-hidden="true"
            />
            <span>Personal / Interest</span>
          </MainMenuLink>
        </li>
      </ul>
    </nav>
  );
}
