import { Link, type LinkProps } from "@tanstack/react-router";
import type { ReactNode } from "react";
import {
	LEGAL_UPDATED,
	type LegalBlock,
	type LegalSection,
	legalDate,
} from "../../lib/legal";
import { Eyebrow } from "../site";

/* The Privacy Policy and the Terms of Service share one layout: the title, the
   date they last changed, a contents list of anchor links, then the sections.
   Nothing here needs JavaScript (no reveal-on-scroll), because Google's OAuth
   review and search engines read these pages as plain HTML. */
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
			<section className="wrap page-head">
				<div className="max-w-[46rem]">
					<span className="pill">
						<span className="spark" />
						Legal
					</span>
					<h1 className="display mt-6 text-[2.6rem] sm:text-[3.4rem]">
						{title}
					</h1>
					<p className="lead mt-6 text-[1.1rem] max-w-[38rem]">{intro}</p>
					<p className="text-[0.88rem] text-mute mt-5">
						Last updated:{" "}
						<time dateTime={LEGAL_UPDATED}>{legalDate(LEGAL_UPDATED)}</time>
					</p>
				</div>
			</section>

			<div className="wrap py-14 grid lg:grid-cols-[15rem_1fr] gap-10 lg:gap-16 items-start">
				<nav aria-label="Contents" className="lg:sticky lg:top-28">
					<Eyebrow variant="plain">Contents</Eyebrow>
					<ol className="mt-4 grid gap-2.5">
						{sections.map((s) => (
							<li key={s.id}>
								<a href={`#${s.id}`} className="view-link text-[0.92rem]">
									{s.t}
								</a>
							</li>
						))}
					</ol>
				</nav>

				<div className="grid gap-12 max-w-[44rem]">
					{sections.map((s) => (
						<section key={s.id} id={s.id} className="scroll-mt-28">
							<h2 className="display text-[1.55rem] sm:text-[1.8rem]">{s.t}</h2>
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
		<ul className="lead mt-4 grid gap-2 list-disc pl-5 marker:text-mute-2">
			{block.ul.map((item) => (
				<li key={item}>{inline(item)}</li>
			))}
		</ul>
	);
}

/* the three bits of inline markdown lib/legal.ts uses: links, bold, code */
const INLINE = /\[([^\]]+)\]\(([^)\s]+)\)|\*\*([^*]+)\*\*|`([^`]+)`/g;

const linkClass = "text-ink underline underline-offset-[3px] break-words";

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
					className="font-mono text-[0.85em] break-all bg-paper-2 px-1 rounded"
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
				<a
					key={at}
					href={href}
					target="_blank"
					rel="noreferrer"
					className={linkClass}
				>
					{words}
				</a>,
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
