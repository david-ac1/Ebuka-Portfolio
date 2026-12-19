"use client";

import { useEffect, useState } from "react";
import { Mail } from "lucide-react";

export function CopyEmailButton({
  email,
  className,
}: {
  email: string;
  className: string;
}) {
  const [status, setStatus] = useState<"idle" | "copied" | "failed">("idle");

  useEffect(() => {
    if (status !== "copied") return;

    const timeout = window.setTimeout(() => setStatus("idle"), 3000);
    return () => window.clearTimeout(timeout);
  }, [status]);

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("copied");
    } catch {
      setStatus("failed");
    }
  }

  return (
    <button
      className={className}
      type="button"
      onClick={copyEmail}
      aria-label="Copy email address"
      aria-live="polite"
    >
      <Mail className="size-4" aria-hidden />
      {status === "copied" ? "Copied" : status === "failed" ? "Copy failed" : "Email"}
    </button>
  );
}
