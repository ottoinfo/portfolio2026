"use client";

import PageError, { PageErrorProps } from "@/components/PageError";

export default function RootLayoutError({ error, reset }: PageErrorProps) {
  return <PageError error={error} reset={reset} />;
}
