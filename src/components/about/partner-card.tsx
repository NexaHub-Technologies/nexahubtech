import { ExternalLinkIcon } from "lucide-react";
import type { Partner } from "../../lib/company";
import { Eyebrow } from "../ui/headings";
import { Arrow, ExternalLink } from "../ui/links";

export function PartnerCard({ partner }: { partner: Partner }) {
	return (
		<div className="card card-lift p-8 flex flex-col justify-between">
			<div>
				<div className="flex items-center justify-between gap-4">
					<Eyebrow>{partner.kind}</Eyebrow>
					<ExternalLinkIcon className="w-4 h-4 text-mute" aria-hidden="true" />
				</div>
				<h3 className="h3 text-[1.4rem] mt-4">{partner.name}</h3>
				<p className="lead mt-3 text-[0.95rem]">{partner.d}</p>
			</div>
			<div className="mt-6 pt-5 border-t border-[var(--line-soft)]">
				<ExternalLink href={partner.href} className="view-link">
					Visit {partner.site} <Arrow />
				</ExternalLink>
			</div>
		</div>
	);
}
