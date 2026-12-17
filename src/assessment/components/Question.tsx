import React, { useEffect, useRef, useState } from "react";
import { Answer, Question as Q } from "../../../lib/assessment/types";
import { NONE } from "../../../lib/assessment/questions";
import { figure, stagePhoto, typePhoto } from "../stagePhotos";

interface Props {
  question: Q;
  answer: Answer | undefined;
  onAnswer: (v: Answer) => void;
  onContinue: () => void;
  onBack: () => void;
}

/** [GUIDE] ch 9's opening instruction, on every tick screen (batch 1, Part 2). */
const TICK_LINE = "Tick every statement that is true for you.";

export function Question({ question, answer, onAnswer, onContinue, onBack }: Props) {
  return (
    <section className="question">
      {/* 2026-12-17, his second note: the question is the title, the instruction sits under it. */}
      <h2 className="question-title">{question.prompt}</h2>
      {question.part === 2 && question.kind === "multi" && !question.steps && <p className="subtitle">{TICK_LINE}</p>}
      {question.helper && <p className={question.steps ? "subtitle" : "helper"}>{question.helper}</p>}
      {question.steps && <TryIt question={question} />}

      {question.kind === "number" && <NumberInput question={question} answer={answer} onAnswer={onAnswer} onContinue={onContinue} />}
      {question.kind === "single" && <Single question={question} answer={answer} onAnswer={onAnswer} onContinue={onContinue} />}
      {question.kind === "multi" && <Multi question={question} answer={answer} onAnswer={onAnswer} onContinue={onContinue} />}

      <button className="back" onClick={onBack}>
        ← Back
      </button>
    </section>
  );
}

type Part = Pick<Props, "question" | "answer" | "onAnswer" | "onContinue">;

function NumberInput({ question, answer, onAnswer, onContinue }: Part) {
  const [value, setValue] = useState(typeof answer === "number" ? String(answer) : "");
  const [error, setError] = useState("");
  const ref = useRef<HTMLInputElement>(null);
  useEffect(() => ref.current?.focus(), []);

  const submit = () => {
    const n = parseInt(value, 10);
    if (isNaN(n)) return setError("Type your age as a number.");
    if (question.validation && n < question.validation.min) return setError("This self-check is for 16 and over.");
    if (question.validation && n > question.validation.max) return setError("Type your age as a number.");
    setError("");
    onAnswer(n);
    onContinue();
  };

  return (
    <div className="number">
      <div className="number-row">
        <input
          ref={ref}
          className="number-input"
          type="text"
          inputMode="numeric"
          maxLength={2}
          value={value}
          aria-label="Your age"
          onChange={(e) => {
            setValue(e.target.value.replace(/\D/g, ""));
            setError("");
          }}
          onKeyDown={(e) => e.key === "Enter" && submit()}
        />
        <span className="number-unit">years</span>
      </div>
      {error && <p className="error">{error}</p>}
      <button className="pill pill-ink" onClick={submit} disabled={!value}>
        Next
      </button>
    </div>
  );
}

function Single({ question, answer, onAnswer, onContinue }: Part) {
  const pick = (id: string) => {
    onAnswer(id);
    window.setTimeout(onContinue, 220);
  };
  if (question.photos) {
    return (
      <div className="scale">
        {question.options!.map((o) => {
          const photo = stagePhoto(question.id, o.id);
          return (
            <button key={o.id} className={`scale-card ${answer === o.id ? "selected" : ""}`} onClick={() => pick(o.id)}>
              {photo && <img className="scale-photo" src={photo} alt={`${question.id === "Q03_SCALE_M" ? "Norwood" : "Ludwig"} stage ${o.text}, seen from above`} />}
              <span className={/^[IVX]+$/.test(o.text) ? "scale-level" : "scale-level word"}>{o.text}</span>
              {o.caption && <span className="scale-caption">{o.caption}</span>}
            </button>
          );
        })}
      </div>
    );
  }
  return (
    <div className="options">
      {question.options!.map((o) => (
        <button key={o.id} className={`option ${answer === o.id ? "selected" : ""}`} onClick={() => pick(o.id)}>
          {o.text}
        </button>
      ))}
    </div>
  );
}

function Multi({ question, answer, onAnswer, onContinue }: Part) {
  // 2026-12-17, his second note: "None of these" is 1 of the choices, in the list, on every screen. It clears the
  // other ticks, and a tick clears it. Next moves on once there is either.
  const given = Array.isArray(answer) ? answer : [];
  const noneOn = given.includes(NONE);
  const picked = new Set(given.filter((x) => x !== NONE));
  const ticks = question.options!.filter((o) => !o.none);
  const noneText = question.noneText ?? "None of these";

  const toggle = (id: string) => {
    const next = new Set(picked);
    next.has(id) ? next.delete(id) : next.add(id);
    onAnswer([...next]);
  };

  return (
    <div className="multi">
      {question.steps && <p className="tick-ask">{TICK_LINE}</p>}
      <div className="options">
        {ticks.map((o) => (
          <button
            key={o.id}
            role="checkbox"
            aria-checked={picked.has(o.id)}
            className={`option tick ${o.photo ? "has-photo" : ""} ${picked.has(o.id) ? "selected" : ""}`}
            onClick={() => toggle(o.id)}
          >
            {o.photo && typePhoto(o.photo) && <img className="option-photo" src={typePhoto(o.photo)!} alt={o.photoAlt ?? ""} />}
            <span className="box" aria-hidden="true" />
            <span className="option-text">{o.text}</span>
          </button>
        ))}
        <button
          role="checkbox"
          aria-checked={noneOn}
          className={`option tick option-none ${noneOn ? "selected" : ""}`}
          onClick={() => onAnswer(noneOn ? [] : [NONE])}
        >
          <span className="box" aria-hidden="true" />
          <span className="option-text">{noneText}</span>
        </button>
      </div>
      <div className="multi-actions">
        <button className="pill pill-ink" disabled={!noneOn && picked.size === 0} onClick={onContinue}>
          Next
        </button>
      </div>
      {question.credit && <p className="credit">{question.credit}</p>}
    </div>
  );
}

/** A screen that asks the reader to try something: the drawing, the steps, then what each result feels like. */
function TryIt({ question }: { question: Q }) {
  const src = question.figure ? figure(question.figure) : null;
  return (
    <div className="tryit">
      {src && <img className="tryit-figure" src={src} alt={question.figureAlt ?? ""} />}
      <ol className="tryit-steps">
        {question.steps!.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ol>
      {question.feel && (
        <div className="tryit-feel">
          {question.feel.map((f) => (
            <div key={f.label} className="feel">
              <span className="feel-label">{f.label}</span>
              <p>{f.text}</p>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
