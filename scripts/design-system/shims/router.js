/* Preview stand-ins for @tanstack/react-router: a card has no router. Links are
   plain anchors that do not navigate, and the current path is PREVIEW_PATH — a
   page outside the Academy's section (build.ts checks). */
const R = window.React;
const PATH = PREVIEW_PATH;

/* the address a real Link would point at: "/courses/$slug" with params, then
   ?search and #hash */
function hrefFor(to, params, search, hash) {
	let href = String(to).replace(/\$(\w+)/g, (_, k) =>
		encodeURIComponent(params?.[k] ?? `$${k}`),
	);
	if (search && Object.keys(search).length) {
		href += `?${new URLSearchParams(search)}`;
	}
	if (hash) href += `#${hash}`;
	return href;
}

export function Link({
	to,
	params,
	search,
	hash,
	className,
	activeProps,
	onClick,
	children,
	/* router-only options: an <a> has no such attributes */
	activeOptions,
	inactiveProps,
	preload,
	replace,
	resetScroll,
	...rest
}) {
	const active = to === PATH && activeProps?.className;
	return R.createElement(
		"a",
		{
			...rest,
			href: hrefFor(to, params, search, hash),
			className: active || className,
			onClick: (e) => {
				e.preventDefault();
				onClick?.(e);
			},
		},
		children,
	);
}

/* createLink(Comp): a Link that renders Comp in place of the <a> — Comp
   receives the resolved href, as it would from the router */
export function createLink(Comp) {
	return function CreatedLink({
		to,
		params,
		search,
		hash,
		onClick,
		activeProps,
		activeOptions,
		inactiveProps,
		preload,
		replace,
		resetScroll,
		...rest
	}) {
		return R.createElement(Comp, {
			...rest,
			href: hrefFor(to, params, search, hash),
			onClick: (e) => {
				e.preventDefault();
				onClick?.(e);
			},
		});
	};
}

export function useRouterState({ select } = {}) {
	const state = { location: { pathname: PATH } };
	return select ? select(state) : state;
}

export function useRouter() {
	return { navigate() {} };
}
