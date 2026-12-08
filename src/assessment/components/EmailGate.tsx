import React, { useEffect, useRef, useState } from "react";
import { Headline } from "./Marks";
import { GUIDE } from "../../../lib/assessment/copy";

// Batch 3 §5, as ruled 2026-11-04: a consent line under the button, no newsletter box.

export function EmailGate({ onSubmit }: { onSubmit: (email: string) => void }) {
  const [email, setEmail] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => ref.current?.focus(), []);
  const valid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  return (
    <section className="email-gate">
      <Headline text="Your result is ready." word="ready" as="h2" />
      <p className="body">Enter your email to see it. The guide comes with it.</p>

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
        <button className="pill pill-ink" type="submit" disabled={!valid}>
          Show my drivers
        </button>
      </form>

      <p className="consent">
        I&rsquo;ll send you the guide, then a short series, 1 email per driver. Unsubscribe in 1 click. Kept with your
        email: your top drivers, your stage, male or female, and where you stand on the drugs. Nothing else, and never
        sold. <a href="/privacy">Privacy</a>
      </p>
      <p className="fine">No fake before-and-afters. My own photos are in chapter {GUIDE.ch.photos}, dated.</p>
    </section>
  );
}
