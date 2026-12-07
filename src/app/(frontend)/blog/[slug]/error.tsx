"use client";

import { useEffect } from "react";

export default function Error({
  error,
}: {
  error: Error & { digest?: string };
}) {
  useEffect(() => {
    console.error("BlogPost error:", error);
  }, [error]);

  return (
    <pre className="p-6 whitespace-pre-wrap">
      {error.message}
      {error.digest && `\nDigest: ${error.digest}`}
    </pre>
  );
}
