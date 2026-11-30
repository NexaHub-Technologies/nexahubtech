import { useRouterState } from "@tanstack/react-router";

/* the current page's path, re-rendering when it changes */
export function usePathname(): string {
	return useRouterState({ select: (s) => s.location.pathname });
}
