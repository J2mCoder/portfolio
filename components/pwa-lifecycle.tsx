"use client";

import { useEffect } from "react";

const SW_URL = "/sw.js";

/**
 * Registers the service worker and keeps it current without ever reloading the
 * page. A new worker installs in the background, waits for every tab to close,
 * and takes over on the next launch — see ADR-0001.
 *
 * Development is skipped on purpose: `public/sw.js` is a build artifact and a
 * stale worker would serve outdated chunks to `next dev`.
 */
export function PwaLifecycle() {
    useEffect(() => {
        if (process.env.NODE_ENV !== "production") return;
        if (!("serviceWorker" in navigator)) return;

        if (navigator.storage) {
            void navigator.storage.persist().catch(() => {
                /* granted on Android, ignored on iOS: never surface it */
            });
        }

        let cancelled = false;
        const register = async () => {
            try {
                await navigator.serviceWorker.register(SW_URL, {
                    scope: "/",
                    updateViaCache: "none",
                });
            } catch {
                /* Offline support is an enhancement: never break the page for it. */
            }
        };

        if (document.readyState === "complete") void register();
        else window.addEventListener("load", register, { once: true });

        const checkForUpdate = () => {
            if (document.visibilityState !== "visible" || cancelled) return;
            void navigator.serviceWorker
                .getRegistration()
                .then((registration) => registration?.update().catch(() => {}))
                .catch(() => {});
        };

        document.addEventListener("visibilitychange", checkForUpdate);

        return () => {
            cancelled = true;
            window.removeEventListener("load", register);
            document.removeEventListener("visibilitychange", checkForUpdate);
        };
    }, []);

    return null;
}
