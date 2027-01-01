import { useEffect } from "react";

/* While a full-screen menu is open: lock the page's scroll, and close it on
   Escape or once the window widens to `desktopFrom`, where the menu has no
   reason to exist. Takes the menu's state setter, which React keeps stable,
   so the listeners are bound once per opening. */
export function useMenuLock(
	open: boolean,
	setOpen: (open: boolean) => void,
	desktopFrom = 1024,
) {
	useEffect(() => {
		if (!open) return;
		const onKey = (e: KeyboardEvent) => {
			if (e.key === "Escape") setOpen(false);
		};
		const onResize = () => {
			if (window.innerWidth >= desktopFrom) setOpen(false);
		};
		document.addEventListener("keydown", onKey);
		window.addEventListener("resize", onResize);
		document.body.style.overflow = "hidden";
		return () => {
			document.removeEventListener("keydown", onKey);
			window.removeEventListener("resize", onResize);
			document.body.style.overflow = "";
		};
	}, [open, setOpen, desktopFrom]);
}
