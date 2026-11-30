/* The NexaHubTech mark and wordmark. The design-system build (scripts/
   design-system/build.ts) checks the bundle still loads /logo-main.svg. */
export function Logo({
	height = 26,
	wordmark = "1.12rem",
}: {
	height?: number;
	wordmark?: string;
}) {
	return (
		<span className="flex items-center gap-2.5">
			<img
				src="/logo-main.svg"
				alt=""
				height={height}
				style={{ height, width: "auto" }}
				className="site-logo"
			/>
			<span className="display site-wordmark" style={{ fontSize: wordmark }}>
				NexaHubTech
			</span>
		</span>
	);
}
