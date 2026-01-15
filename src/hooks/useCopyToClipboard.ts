import { useCallback } from "react";

export default function useCopyToClipboard() {
  const copy = useCallback(async (text: string) => {
    await navigator.clipboard.writeText(text);
  }, []);

  return { copy };
}
