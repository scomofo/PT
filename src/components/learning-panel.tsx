import type { Dispatch, SetStateAction } from "react";
import { ArrowLeft, ArrowRight, Check, BookOpen } from "lucide-react";
import { LESSONS } from "@/lib/chemistry-learning";
import { ELEMENT_BY_Z } from "@/lib/elements";
import { cn } from "@/lib/utils";

type Props = {
  index: number;
  onIndex: (index: number) => void;
  onSelect: (z: number) => void;
  answers: Record<string, number>;
  setAnswers: Dispatch<SetStateAction<Record<string, number>>>;
};

export function LearningPanel({ index, onIndex, onSelect, answers, setAnswers }: Props) {
  const lesson = LESSONS[index];
  const answer = answers[lesson.id];
  const answered = answer !== undefined;
  const correct = answer === lesson.answer;
  const completed = LESSONS.filter((l) => answers[l.id] === l.answer).length;
  return (
    <section className="learning-panel" aria-labelledby="learning-title">
      <div className="lesson-nav">
        <div className="eyebrow flex items-center gap-2">
          <BookOpen size={14} /> FIELD NOTES{" "}
          <span className="ml-auto">{completed}/4 understood</span>
        </div>
        {LESSONS.map((l, i) => (
          <button
            key={l.id}
            type="button"
            onClick={() => onIndex(i)}
            aria-current={i === index ? "step" : undefined}
            className={cn("lesson-step", i === index && "is-active")}
          >
            <span className="step-number">
              {answers[l.id] === l.answer ? (
                <Check size={14} aria-label="Completed" />
              ) : (
                `0${i + 1}`
              )}
            </span>
            <span>{l.title}</span>
          </button>
        ))}
      </div>
      <div className="lesson-copy">
        <p className="eyebrow">LESSON 0{index + 1} · ABOUT 2 MINUTES</p>
        <h2 id="learning-title">{lesson.takeaway}</h2>
        <p>{lesson.explanation}</p>
        <p className="lesson-caveat">
          <strong>Keep in mind.</strong> {lesson.caveat}
        </p>
        <div className="flex flex-wrap gap-2">
          {lesson.examples.map((z) => (
            <button className="sample-button" key={z} type="button" onClick={() => onSelect(z)}>
              <strong>{ELEMENT_BY_Z[z].symbol}</strong>
              <span>{ELEMENT_BY_Z[z].name}</span>
              <ArrowRight size={14} />
            </button>
          ))}
        </div>
      </div>
      <div className="lesson-check">
        <p className="eyebrow">CHECK YOUR UNDERSTANDING</p>
        <h3>{lesson.question}</h3>
        <div className="flex flex-col gap-2">
          {lesson.options.map((option, i) => (
            <button
              key={option}
              className={cn(
                "answer-button",
                answer === i && "chosen",
                answered && i === lesson.answer && "correct",
              )}
              disabled={answered}
              type="button"
              onClick={() => setAnswers((prev) => ({ ...prev, [lesson.id]: i }))}
            >
              {option}
              {answered && i === lesson.answer && <Check size={16} aria-hidden="true" />}
            </button>
          ))}
        </div>
        {answered && (
          <div className="answer-feedback" role="status">
            <strong>{correct ? "That’s it." : "A useful distinction."}</strong> {lesson.feedback}
            {!correct && (
              <button
                type="button"
                className="text-action"
                onClick={() =>
                  setAnswers((prev) => {
                    const next = { ...prev };
                    delete next[lesson.id];
                    return next;
                  })
                }
              >
                Try again
              </button>
            )}
          </div>
        )}
        <div className="lesson-pagination">
          <button
            type="button"
            className="icon-button"
            aria-label="Previous lesson"
            disabled={index === 0}
            onClick={() => onIndex(index - 1)}
          >
            <ArrowLeft size={16} />
          </button>
          <span>
            {index + 1} of {LESSONS.length}
          </span>
          <button
            type="button"
            className="icon-button"
            aria-label="Next lesson"
            disabled={index === LESSONS.length - 1}
            onClick={() => onIndex(index + 1)}
          >
            <ArrowRight size={16} />
          </button>
        </div>
      </div>
    </section>
  );
}
