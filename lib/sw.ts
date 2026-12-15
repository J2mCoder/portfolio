import type { PrecacheEntry, RuntimeCaching, SerwistPlugin } from "serwist";
import {
    CacheFirst,
    ExpirationPlugin,
    NetworkFirst,
    RangeRequestsPlugin,
    Serwist,
    setCacheNameDetails,
} from "serwist";

/**
 * Worker source. `scripts/build-sw.mjs` bundles it into `public/sw.js` after
 * `next build`, replacing `self.__SW_MANIFEST` with the list of files to
 * precache. It is a build artifact: never hand-edited, never committed.
 */
declare const self: typeof globalThis & {
    __SW_MANIFEST: (PrecacheEntry | string)[];
};

const DAY = 60 * 60 * 24;
const NAVIGATION_TIMEOUT_SECONDS = 3;

/** Every cache this worker owns is named `j2m-*`. */
setCacheNameDetails({ prefix: "j2m" });

/**
 * Structural guard applied to every runtime response we consider storing: only
 * successful, same-origin, non-private bodies ever reach a cache. This is a rule
 * about responses, not a list of URLs, so it keeps holding when routes are added.
 *
 * It is deliberately absent from the precache: there, a rejected response would
 * silently drop a page from the offline set.
 */
const responsePolicy: SerwistPlugin = {
    cacheWillUpdate: async ({ response }) => {
        if (!response) return null;
        if (
            response.type === "opaque" ||
            response.type === "opaqueredirect" ||
            response.type === "error"
        ) {
            return null;
        }
        if (response.status !== 200 && response.status !== 206) return null;
        const cacheControl = response.headers.get("Cache-Control") ?? "";
        if (/(?:^|,)\s*(?:no-store|private)\b/i.test(cacheControl)) return null;
        if (response.headers.has("Set-Cookie")) return null;
        return response;
    },
};

const runtimeCaching: RuntimeCaching[] = [
    // App Router RSC payloads.
    {
        matcher: ({ request, url, sameOrigin }) =>
            sameOrigin &&
            !url.pathname.startsWith("/api/") &&
            request.headers.get("RSC") === "1" &&
            request.headers.get("Next-Router-Prefetch") === "1",
        handler: new NetworkFirst({
            cacheName: "rsc-prefetch",
            networkTimeoutSeconds: NAVIGATION_TIMEOUT_SECONDS,
            plugins: [
                responsePolicy,
                new ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: DAY }),
            ],
        }),
    },
    {
        matcher: ({ request, url, sameOrigin }) =>
            sameOrigin && !url.pathname.startsWith("/api/") && request.headers.get("RSC") === "1",
        handler: new NetworkFirst({
            cacheName: "rsc",
            networkTimeoutSeconds: NAVIGATION_TIMEOUT_SECONDS,
            plugins: [
                responsePolicy,
                new ExpirationPlugin({ maxEntries: 32, maxAgeSeconds: DAY }),
            ],
        }),
    },
    // Optimized images. The URL is stable when the source file changes, so the
    // window stays short enough that a new portrait shows up within a week.
    {
        matcher: ({ url, sameOrigin }) => sameOrigin && url.pathname === "/_next/image",
        handler: new CacheFirst({
            cacheName: "next-image",
            plugins: [
                responsePolicy,
                new ExpirationPlugin({ maxEntries: 60, maxAgeSeconds: 7 * DAY }),
            ],
        }),
    },
    // Hashed build assets. Almost all of them come from the precache list; this
    // route only catches files added after the worker was built.
    {
        matcher: ({ url, sameOrigin }) => sameOrigin && url.pathname.startsWith("/_next/static/"),
        handler: new CacheFirst({
            cacheName: "next-static",
            plugins: [
                responsePolicy,
                new ExpirationPlugin({ maxEntries: 96, maxAgeSeconds: 30 * DAY }),
            ],
        }),
    },
    // Documents that are not precached: unknown URLs, assets, future routes.
    {
        matcher: ({ request, url, sameOrigin }) =>
            sameOrigin && request.destination === "document" && !url.pathname.startsWith("/api/"),
        handler: new NetworkFirst({
            cacheName: "pages",
            networkTimeoutSeconds: NAVIGATION_TIMEOUT_SECONDS,
            plugins: [
                responsePolicy,
                new ExpirationPlugin({ maxEntries: 16, maxAgeSeconds: DAY }),
            ],
        }),
    },
];

const serwist = new Serwist({
    precacheEntries: self.__SW_MANIFEST,
    // A new worker waits until every tab is closed, then takes over and drops
    // the previous precache. No surprise reloads, no stale-chunk mismatch.
    skipWaiting: false,
    clientsClaim: false,
    navigationPreload: false,
    precacheOptions: {
        cleanupOutdatedCaches: true,
        concurrency: 8,
        // The CV document is precached and opened in a PDF viewer, which asks
        // for byte ranges; the plugin slices the cached body into a 206.
        plugins: [new RangeRequestsPlugin()],
    },
    runtimeCaching,
    fallbacks: {
        entries: [
            {
                url: "/offline",
                matcher: ({ request }) => request.destination === "document",
            },
        ],
    },
});

serwist.addEventListeners();
