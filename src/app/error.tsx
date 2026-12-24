"use client";
import Recovery from "./recovery";
export default function ErrorBoundary({ reset }: { reset: () => void }) {
  return <Recovery reset={reset} />;
}
