import type { NextConfig } from "next";

const nextConfig: NextConfig = {
    cacheComponents: true,
    partialPrefetching: true,
    turbopack: {
        rules: {
            "*.css": {
                loaders: ["@tailwindcss/turbopack"],
                as: "*.css",
            },
        },
    },
    outputFileTracingIncludes: {
        "/cv.pdf": ["./public/avatar.jpg"],
    },
    async headers() {
        return [
            {
                source: "/:path*",
                headers: [
                    { key: "X-Content-Type-Options", value: "nosniff" },
                    { key: "X-Frame-Options", value: "DENY" },
                    { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
                    {
                        key: "Permissions-Policy",
                        value: "camera=(), microphone=(), geolocation=(), browsing-topics=()",
                    },
                ],
            },
            {
                // The worker script is the one file that must never come from an
                // HTTP cache: a stale copy would pin the whole install to an old
                // build. It sits at the origin root, so it controls every path.
                source: "/sw.js",
                headers: [
                    { key: "Cache-Control", value: "no-store, must-revalidate" },
                    {
                        key: "Content-Security-Policy",
                        // The worker is bundled into a single module and only
                        // talks to this origin, so nothing else is needed.
                        value: "default-src 'self'; connect-src 'self'; img-src 'self' data:",
                    },
                ],
            },
        ];
    },
};

export default nextConfig;
