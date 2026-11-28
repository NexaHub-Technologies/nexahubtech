import { TRACKS } from "../../lib/courses";
import { SLOTS, slotLabel } from "../../lib/timetable";

/* Every session time, one disclosure per track, so the list stays short until
   someone opens the track they care about. */
export function SessionTimes() {
	return (
		<div className="mt-3 grid gap-1">
			{TRACKS.map((t) => (
				<details key={t.id} className="price-times">
					<summary>{t.t}</summary>
					<ul className="mt-2 mb-3 grid gap-1.5">
						{SLOTS.filter((s) => s.family === t.id).map((s) => (
							<li key={s.id} className="text-[0.9rem]">
								<span className="font-semibold">
									{s.delivery === "online" ? "Virtual" : "In-house"}
								</span>{" "}
								· {slotLabel(s)}
							</li>
						))}
					</ul>
				</details>
			))}
		</div>
	);
}
