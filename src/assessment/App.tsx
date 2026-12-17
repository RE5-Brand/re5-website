import React, { useCallback, useEffect, useMemo, useRef, useState } from "react";
import { Answer, Answers, Sex } from "../../lib/assessment/types";
import { questionsFor } from "../../lib/assessment/questions";
import { read } from "../../lib/assessment/profile";
import { subscribeToKit } from "../../lib/assessment/kit";
import { trackEvent } from "../../lib/assessment/analytics";
import { Landing } from "./components/Landing";
import { ProgressBar } from "./components/ProgressBar";
import { Question } from "./components/Question";
import { Checkpoint } from "./components/Checkpoint";
import { EmailGate } from "./components/EmailGate";
import { Counting } from "./components/Counting";
import { Wordmark } from "./components/Marks";
import { ResultsPage } from "./results/ResultsPage";

type Screen =
  | { type: "landing" }
  | { type: "question"; index: number }
  | { type: "checkpoint"; afterPart: 1 | 2 }
  | { type: "email" }
  | { type: "counting" }
  | { type: "result" };

export function App() {
  const [screen, setScreen] = useState<Screen>({ type: "landing" });
  const [answers, setAnswers] = useState<Answers>({});
  const [email, setEmail] = useState("");
  const resultTracked = useRef(false);

  const sex = answers["Q02_SEX"] as Sex | undefined;
  const questions = useMemo(() => questionsFor(sex), [sex]);

  useEffect(() => {
    window.scrollTo(0, 0);
    if (screen.type === "result" && !resultTracked.current) {
      resultTracked.current = true;
      trackEvent("result_viewed");
    }
  }, [screen]);

  useEffect(() => {
    const onLeave = () => {
      if (screen.type === "question" || screen.type === "checkpoint" || screen.type === "email") {
        trackEvent("selfcheck_abandoned", { last_screen: screen.type });
      }
    };
    window.addEventListener("beforeunload", onLeave);
    return () => window.removeEventListener("beforeunload", onLeave);
  }, [screen]);

  const setAnswer = useCallback((id: string, value: Answer) => {
    setAnswers((prev) => ({ ...prev, [id]: value }));
  }, []);

  const advance = useCallback(
    (index: number) => {
      const q = questions[index];
      trackEvent("screen_answered", { screen_id: q.id, screen_index: index });
      const next = questions[index + 1];
      if (!next) return setScreen({ type: "email" });
      if (q.part !== next.part) return setScreen({ type: "checkpoint", afterPart: q.part as 1 | 2 });
      setScreen({ type: "question", index: index + 1 });
    },
    [questions]
  );

  const back = useCallback(() => {
    if (screen.type !== "question") return;
    if (screen.index === 0) setScreen({ type: "landing" });
    else setScreen({ type: "question", index: screen.index - 1 });
  }, [screen]);

  const continueFrom = useCallback(
    (afterPart: 1 | 2) => {
      trackEvent("checkpoint_reached", { part_completed: afterPart });
      const idx = questions.findIndex((q) => q.part === afterPart + 1);
      if (idx >= 0) setScreen({ type: "question", index: idx });
    },
    [questions]
  );

  const submitEmail = useCallback(
    (value: string) => {
      setEmail(value);
      subscribeToKit(value, read(answers));
      trackEvent("email_submitted");
      setScreen({ type: "counting" });
    },
    [answers]
  );

  const current = screen.type === "question" ? questions[screen.index] : null;
  // 2026-12-17, his second notes: every screen on a light ground; the Solar field is gone from the opening.
  const onLanding = screen.type === "landing";

  return (
    <div className={`surface surface-light ${onLanding ? "on-landing" : ""} ${screen.type === "result" ? "on-result" : ""}`}>
      <nav className="top-nav">
        <a href="/" className="nav-mark" aria-label="SŮNH">
          <Wordmark />
        </a>
        {onLanding && <span className="nav-line">Hair, re-engineered.</span>}
      </nav>

      {onLanding && (
        <Landing
          onStart={() => {
            trackEvent("selfcheck_started");
            setScreen({ type: "question", index: 0 });
          }}
        />
      )}

      {screen.type !== "result" && !onLanding && (
      <main className="shell">

        {current && screen.type === "question" && (
          <>
            <ProgressBar questions={questions} current={current} />
            <Question
              key={current.id}
              question={current}
              answer={answers[current.id]}
              onAnswer={(v) => setAnswer(current.id, v)}
              onContinue={() => advance(screen.index)}
              onBack={back}
            />
          </>
        )}

        {screen.type === "checkpoint" && (
          <Checkpoint afterPart={screen.afterPart} onContinue={() => continueFrom(screen.afterPart)} />
        )}

        {screen.type === "email" && <EmailGate onSubmit={submitEmail} />}

        {screen.type === "counting" && <Counting onDone={() => setScreen({ type: "result" })} />}
      </main>
      )}

      {screen.type === "result" && <ResultsPage reading={read(answers)} email={email} />}
    </div>
  );
}
