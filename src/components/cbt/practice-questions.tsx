import { useState } from "react";
import { SAMPLE_CBT_QUESTIONS } from "../../lib/cbt";

type Choice = "A" | "B" | "C" | "D";

/* a few sample questions that answer with the same keys the exam uses.
   The keys only work once focus is inside the card, so typing elsewhere on
   the page is never hijacked. */
export function PracticeQuestions() {
	const [index, setIndex] = useState(0);
	const [answers, setAnswers] = useState<Record<number, Choice>>({});

	const q = SAMPLE_CBT_QUESTIONS[index];
	const total = SAMPLE_CBT_QUESTIONS.length;
	const picked = answers[q.id];
	const answered = Object.keys(answers).length;
	const correct = SAMPLE_CBT_QUESTIONS.filter(
		(item) => answers[item.id] === item.correct,
	).length;

	const pick = (choice: Choice) => {
		if (picked) return;
		setAnswers((prev) => ({ ...prev, [q.id]: choice }));
	};
	const next = () => setIndex((i) => Math.min(i + 1, total - 1));
	const prev = () => setIndex((i) => Math.max(i - 1, 0));
	const restart = () => {
		setAnswers({});
		setIndex(0);
	};

	const onKeyDown = (e: React.KeyboardEvent) => {
		if (e.ctrlKey || e.metaKey || e.altKey) return;
		const key = e.key.toUpperCase();
		if (key === "A" || key === "B" || key === "C" || key === "D") {
			e.preventDefault();
			pick(key);
		} else if (key === "N") {
			e.preventDefault();
			next();
		} else if (key === "P") {
			e.preventDefault();
			prev();
		}
	};

	return (
		// biome-ignore lint/a11y/noStaticElementInteractions: shortcuts for the buttons inside, which stay clickable
		<div className="card p-6 sm:p-8" onKeyDown={onKeyDown}>
			<div className="flex flex-wrap items-center justify-between gap-2 text-[0.85rem] text-mute">
				<span className="font-semibold text-[var(--ink)]">
					Question {index + 1} of {total} · {q.subject}
				</span>
				{answered > 0 && (
					<span>
						{correct} of {answered} correct
					</span>
				)}
			</div>

			<p className="display text-[1.15rem] sm:text-[1.25rem] leading-snug mt-5">
				{q.question}
			</p>

			<div className="mt-6 grid gap-2.5">
				{q.options.map((opt) => {
					const isPicked = picked === opt.key;
					const isAnswer = picked && opt.key === q.correct;
					const state = isAnswer
						? "border-green-600 bg-green-50 text-[var(--ink)]"
						: isPicked
							? "border-rose-500 bg-rose-50 text-[var(--ink)]"
							: "border-[var(--line)] bg-[var(--card)] text-[var(--ink-soft)]";
					return (
						<button
							key={opt.key}
							type="button"
							onClick={() => pick(opt.key)}
							aria-disabled={Boolean(picked)}
							className={`text-left p-3.5 rounded-xl border flex items-center gap-3 transition-colors ${state} ${picked ? "cursor-default" : "hover:bg-[var(--paper-2)]"}`}
						>
							<kbd className="inline-grid place-items-center w-7 h-7 rounded-lg text-[0.85rem] font-bold font-mono bg-[var(--paper-2)] text-[var(--ink)] shrink-0">
								{opt.key}
							</kbd>
							<span className="text-[0.95rem]">{opt.text}</span>
						</button>
					);
				})}
			</div>

			{picked && (
				<p
					className="text-[0.9rem] text-[var(--ink-soft)] mt-4"
					aria-live="polite"
				>
					<strong>
						{picked === q.correct ? "Correct." : `The answer is ${q.correct}.`}
					</strong>{" "}
					{q.explanation}
				</p>
			)}

			<div className="mt-6 pt-5 border-t border-[var(--line-soft)] flex flex-wrap items-center justify-between gap-3">
				<div className="flex gap-2">
					<button
						type="button"
						onClick={prev}
						disabled={index === 0}
						className="btn btn-ghost !py-2 !px-4 text-[0.86rem] disabled:opacity-40"
					>
						<kbd className="font-mono mr-1.5">P</kbd> Previous
					</button>
					{index < total - 1 ? (
						<button
							type="button"
							onClick={next}
							className="btn btn-ghost !py-2 !px-4 text-[0.86rem]"
						>
							Next <kbd className="font-mono ml-1.5">N</kbd>
						</button>
					) : (
						answered === total && (
							<button
								type="button"
								onClick={restart}
								className="btn btn-ghost !py-2 !px-4 text-[0.86rem]"
							>
								Try again
							</button>
						)
					)}
				</div>
				<span className="text-[0.82rem] text-mute">
					Click an answer, then try the keys.
				</span>
			</div>
		</div>
	);
}
