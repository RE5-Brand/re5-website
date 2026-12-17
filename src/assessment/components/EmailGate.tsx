import React, { useEffect, useRef, useState } from "react";
import guideCover from "../brand/guide-cover.jpg";

// Batch 3 §5, as ruled 2026-11-04: a consent line under the button, no newsletter box.
// 2026-12-17, his second notes: the guide's cover on this screen, so the reader sees what the email brings.

export function EmailGate({ onSubmit }: { onSubmit: (email: string) => void }) {
  const [email, setEmail] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => ref.current?.focus(), []);
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  return (
    <section className="email-gate">
      <div className="gate-top">
        <div>
          <div className="eyebrow">Self-check complete</div>
          <h2 className="gate-title">Your result is ready.</h2>
          <p className="body">Enter your email to see it. The Hair Loss Kickstart Guide comes with it, free.</p>
        </div>
        <img className="gate-cover" src={guideCover} alt="The Hair Loss Kickstart Guide, cover" />
      </div>

      <ul className="gate-inside">
        <li>Your drivers, explained</li>
        <li>The natural tools, 1 page each: the form, the dose, the time of day</li>
        <li>A full week, laid out</li>
      </ul>

      <form
        className="email-form"
        onSubmit={(e) => {
          e.preventDefault();
          if (valid) onSubmit(email.trim());
        }}
      >
        <input
          ref={ref}
          className="email-input"
          type="email"
          autoComplete="email"
          placeholder="Email address"
          aria-label="Email address"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <button className="pill pill-sun" type="submit" disabled={!valid}>
          Show my drivers
        </button>
      </form>

      <p className="consent">
        I&rsquo;ll send you the guide, then a short series, 1 email per driver. Unsubscribe in 1 click. Kept with your
        email: your top drivers, your stage, male or female, and where you stand on the drugs. Nothing else, and never
        sold. <a href="/privacy">Privacy</a>
      </p>
    </section>
  );
}
