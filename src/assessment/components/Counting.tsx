import React, { useEffect } from "react";

// Batch 3 §6: 1 second, no fake analysis.
export function Counting({ onDone }: { onDone: () => void }) {
  useEffect(() => {
    const t = window.setTimeout(onDone, 1000);
    return () => window.clearTimeout(t);
  }, [onDone]);
  return (
    <section className="counting">
      <p className="mono-line">Counting your ticks.</p>
    </section>
  );
}
