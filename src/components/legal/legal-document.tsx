import { Link, type LinkProps } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
	LEGAL_UPDATED,
	type LegalBlock,
	type LegalSection,
	legalDate,
} from "../../lib/legal";
import { Eyebrow, PageHead } from "../ui/headings";
import { ExternalLink } from "../ui/links";

/* The Privacy Policy and the Terms of Service share one layout: the title, the
   date they last changed, a contents list of anchor links, then the sections.
   Everything renders on the server and nothing here needs JavaScript, because
   Google's OAuth review and search engines read these pages as plain HTML. */
export function LegalDocument({
	title,
	intro,
	sections,
}: {
	title: string;
	intro: string;
	sections: LegalSection[];
}) {
	return (
		<>
			<PageHead eyebrow="Legal" title={title} intro={intro}>
				<p className="muted-note mt-5">
					Last updated:{" "}
					<time dateTime={LEGAL_UPDATED}>{legalDate(LEGAL_UPDATED)}</time>
				</p>
			</PageHead>

			<div className="wrap grid lg:grid-cols-[15rem_1fr] gap-10 lg:gap-16 items-start pb-8">
				<nav aria-label="Contents" className="lg:sticky lg:top-24">
					<Eyebrow>Contents</Eyebrow>
					<ol className="mt-4 grid gap-2 text-[0.95rem]">
						{sections.map((s) => (
							<li key={s.id}>
								<a href={`#${s.id}`} className="view-link">
									{s.t}
								</a>
							</li>
						))}
					</ol>
				</nav>

				<div className="grid gap-12 max-w-[44rem]">
					{sections.map((s) => (
						<section key={s.id} id={s.id} className="scroll-mt-24">
							<h2 className="h3 text-[1.35rem]">{s.t}</h2>
							{s.blocks.map((b, i) => (
								// biome-ignore lint/suspicious/noArrayIndexKey: fixed text
								<Block key={i} block={b} />
							))}
						</section>
					))}
				</div>
			</div>
		</>
	);
}

function Block({ block }: { block: LegalBlock }) {
	if ("p" in block) return <p className="lead mt-4">{inline(block.p)}</p>;
	return (
		<ul className="lead mt-4 grid gap-2 list-disc pl-5 marker:text-[var(--mute-2)]">
			{block.ul.map((item) => (
				<li key={item}>{inline(item)}</li>
			))}
		</ul>
	);
}

/* the three bits of inline markdown lib/legal.ts uses: links, bold, code */
const INLINE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;

const linkClass =
	"text-[var(--accent-ink)] underline underline-offset-[3px] break-words";

function inline(text: string): ReactNode[] {
	const out: ReactNode[] = [];
	let last = 0;
	for (const m of text.matchAll(INLINE)) {
		const at = m.index ?? 0;
		if (at > last) out.push(text.slice(last, at));
		const [, words, href, bold, code] = m;
		if (bold) {
			out.push(
				<strong key={at} className="font-semibold text-ink">
					{bold}
				</strong>,
			);
		} else if (code) {
			out.push(
				<code
					key={at}
					className="font-mono text-[0.85em] break-all bg-[var(--paper-2)] px-1 rounded"
				>
					{code}
				</code>,
			);
		} else if (href.startsWith("/")) {
			/* lib/legal.ts links only to real pages; legal.test.ts checks them */
			out.push(
				<Link key={at} to={href as LinkProps["to"]} className={linkClass}>
					{words}
				</Link>,
			);
		} else if (href.startsWith("https://")) {
			out.push(
				<ExternalLink key={at} href={href} className={linkClass}>
					{words}
				</ExternalLink>,
			);
		} else {
			/* #section, mailto: and tel: */
			out.push(
				<a key={at} href={href} className={linkClass}>
					{words}
				</a>,
			);
		}
		last = at + m[0].length;
	}
	if (last < text.length) out.push(text.slice(last));
	return out;
}
