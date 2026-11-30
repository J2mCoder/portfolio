"use client";
import { useCallback, useEffect, useRef, useState } from "react";
import Link from "next/link";
import { nav } from "@/lib/site";
const FOCUSABLE = 'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])';
export function MobileNav() {
    const [open, setOpen] = useState(false);
    const buttonRef = useRef<HTMLButtonElement>(null);
    const containerRef = useRef<HTMLDivElement>(null);
    const close = useCallback((restoreFocus = true) => {
        setOpen(false);
        if (restoreFocus)
            buttonRef.current?.focus();
    }, []);
    useEffect(() => {
        if (!open)
            return;
        const container = containerRef.current;
        function onKeyDown(event: KeyboardEvent) {
            if (event.key === "Escape") {
                event.preventDefault();
                close(true);
                return;
            }
            if (event.key === "Tab" && container) {
                const items = Array.from(container.querySelectorAll<HTMLElement>(FOCUSABLE)).filter((el) => !el.hasAttribute("disabled"));
                if (items.length === 0)
                    return;
                const first = items[0];
                const last = items[items.length - 1];
                const active = document.activeElement as HTMLElement | null;
                if (event.shiftKey && (active === first || !container.contains(active))) {
                    event.preventDefault();
                    last.focus();
                }
                else if (!event.shiftKey && active === last) {
                    event.preventDefault();
                    first.focus();
                }
            }
        }
        function onPointerDown(event: PointerEvent) {
            const target = event.target as Node;
            if (container?.contains(target))
                return;
            close(false);
        }
        document.addEventListener("keydown", onKeyDown);
        document.addEventListener("pointerdown", onPointerDown);
        const firstLink = container?.querySelector<HTMLAnchorElement>("a");
        firstLink?.focus();
        return () => {
            document.removeEventListener("keydown", onKeyDown);
            document.removeEventListener("pointerdown", onPointerDown);
        };
    }, [open, close]);
    return (<div ref={containerRef} className="relative sm:hidden">
      <button ref={buttonRef} type="button" onClick={() => (open ? close(true) : setOpen(true))} aria-expanded={open} aria-controls="mobile-menu" aria-label={open ? "Fermer le menu" : "Ouvrir le menu"} className="inline-flex size-9 items-center justify-center rounded-md text-foreground transition-colors hover:bg-accent hover:text-accent-foreground">
        {open ? (<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256" className="size-5">
            <path d="M205.66,194.34a8,8,0,0,1-11.32,11.32L128,139.31,61.66,205.66a8,8,0,0,1-11.32-11.32L116.69,128,50.34,61.66A8,8,0,0,1,61.66,50.34L128,116.69l66.34-66.35a8,8,0,0,1,11.32,11.32L139.31,128Z"/>
          </svg>) : (<svg aria-hidden="true" xmlns="http://www.w3.org/2000/svg" width="24" height="24" fill="currentColor" viewBox="0 0 256 256" className="size-5">
            <path d="M224,128a8,8,0,0,1-8,8H40a8,8,0,0,1,0-16H216A8,8,0,0,1,224,128ZM40,72H216a8,8,0,0,0,0-16H40a8,8,0,0,0,0,16ZM216,184H40a8,8,0,0,0,0,16H216a8,8,0,0,0,0-16Z"/>
          </svg>)}
      </button>

      {open ? (<nav id="mobile-menu" aria-label="Navigation mobile" className="absolute right-0 top-full z-50 mt-2 min-w-48 rounded-md border border-border bg-card p-2 shadow-lg">
          <ul className="flex flex-col gap-1">
            {nav.map((item) => (<li key={item.href}>
                <Link href={item.href} onClick={() => close(false)} className="block rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground">
                  {item.label}
                </Link>
              </li>))}
          </ul>
        </nav>) : null}
    </div>);
}
