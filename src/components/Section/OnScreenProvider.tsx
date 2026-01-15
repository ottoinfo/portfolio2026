"use client";

import {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from "react";

type OnScreenSections = Record<string, number>;

type OnScreenContextType = {
  sections: OnScreenSections;
  registerSection: (id: string) => void;
  unregisterSection: (id: string) => void;
  updateSectionVisibility: (id: string, intersectionRatio: number) => void;
  getVisibleSections: () => string[];
  getSectionRatio: (id: string) => number;
};

const OnScreenContext = createContext<OnScreenContextType | undefined>(
  undefined
);

type Props = {
  children: ReactNode;
};

export function OnScreenProvider({ children }: Props) {
  const [sections, setSections] = useState<OnScreenSections>({});

  const registerSection = useCallback((id: string) => {
    setSections((prev) => {
      if (prev[id] !== undefined) {
        return prev;
      }
      return { ...prev, [id]: 0 };
    });
  }, []);

  const unregisterSection = useCallback((id: string) => {
    setSections((prev) => {
      const { [id]: _, ...rest } = prev;
      return rest;
    });
  }, []);

  const updateSectionVisibility = useCallback(
    (id: string, intersectionRatio: number) => {
      setSections((prev) => {
        if (prev[id] === intersectionRatio) {
          return prev;
        }
        return { ...prev, [id]: intersectionRatio };
      });
    },
    []
  );

  const getVisibleSections = useCallback(() => {
    return Object.entries(sections)
      .filter(([_, ratio]) => ratio > 0)
      .map(([id]) => id);
  }, [sections]);

  const getSectionRatio = useCallback(
    (id: string) => {
      return sections[id] ?? 0;
    },
    [sections]
  );

  const value: OnScreenContextType = {
    sections,
    registerSection,
    unregisterSection,
    updateSectionVisibility,
    getVisibleSections,
    getSectionRatio,
  };

  return (
    <OnScreenContext.Provider value={value}>
      {children}
    </OnScreenContext.Provider>
  );
}

export function useOnScreenContext() {
  const context = useContext(OnScreenContext);
  if (context === undefined) {
    throw new Error(
      "useOnScreenContext must be used within an OnScreenProvider"
    );
  }
  return context;
}
