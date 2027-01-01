import type {
	InputHTMLAttributes,
	ReactNode,
	TextareaHTMLAttributes,
} from "react";

/* The form controls the enrol and contact forms share. Each text control is
   wrapped in its own <label>, with an id that doubles as its name. */

const fieldsetStyle = {
	border: 0,
	padding: 0,
	margin: "0 0 1.1rem",
} as const;

const legendStyle = {
	fontWeight: 600,
	fontSize: "0.9rem",
	marginBottom: "0.4rem",
} as const;

/* a group of controls under one question, styled like a single field */
export function FieldGroup({
	legend,
	children,
}: {
	legend: ReactNode;
	children: ReactNode;
}) {
	return (
		<fieldset className="field" style={fieldsetStyle}>
			<legend style={legendStyle}>{legend}</legend>
			{children}
		</fieldset>
	);
}

/* The site's pill-shaped choices, driving real radio inputs. The input is the
   control — it brings required-ness, arrow-key navigation and the correct
   announcement for free — and the label carries the `.choice` styling. */
export function ChoiceGroup<T extends string>({
	name,
	label,
	options,
	value,
	onChange,
}: {
	name: string;
	label: string;
	options: readonly T[];
	value: T | "";
	onChange: (v: T) => void;
}) {
	return (
		<FieldGroup legend={label}>
			<div className="choice-row">
				{options.map((o) => (
					<label key={o} className="choice" data-on={value === o}>
						<input
							type="radio"
							name={name}
							value={o}
							checked={value === o}
							onChange={() => onChange(o)}
						/>
						{o}
					</label>
				))}
			</div>
		</FieldGroup>
	);
}

export function TextField({
	id,
	label,
	...input
}: { id: string; label: ReactNode } & InputHTMLAttributes<HTMLInputElement>) {
	return (
		<label className="field" htmlFor={id}>
			<span>{label}</span>
			<input id={id} name={id} className="input" {...input} />
		</label>
	);
}

export function TextArea({
	id,
	label,
	...input
}: {
	id: string;
	label: ReactNode;
} & TextareaHTMLAttributes<HTMLTextAreaElement>) {
	return (
		<label className="field" htmlFor={id}>
			<span>{label}</span>
			<textarea id={id} name={id} className="textarea" {...input} />
		</label>
	);
}

/* a heading that opens one part of a long form, with a line on what it asks */
export function FormSection({ title, note }: { title: string; note: string }) {
	return (
		<div className="mt-9 mb-5 pt-7 border-t border-[var(--line-soft)] first:mt-0 first:pt-0 first:border-t-0">
			<h2 className="display text-[1.2rem]">{title}</h2>
			<p className="text-[0.88rem] text-mute mt-1">{note}</p>
		</div>
	);
}
