import { useEffect, useState } from "react";

export default function CopyEmail({ email }) {
  const [status, setStatus] = useState("Copy email");
  useEffect(() => {
    if (status === "Copy email") return;
    const timer = setTimeout(() => setStatus("Copy email"), 2500);
    return () => clearTimeout(timer);
  }, [status]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setStatus("Copied");
    } catch {
      setStatus("Couldn’t copy. Select the address above.");
    }
  };

  return (
    <button type="button" className="btn" onClick={copy} aria-live="polite">
      {status}
    </button>
  );
}
