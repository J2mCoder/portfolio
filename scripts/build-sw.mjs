/**
 * Bundles `lib/sw.ts` into `public/sw.js` after `next build`.
 *
 * The worker has to know the hash of every asset produced by the build, so it
 * cannot be built before Next.js runs and it cannot be committed. That is the
 * one generated file in the project; icons are committed instead (see ADR-0001).
 */
import { createHash } from "node:crypto";
import { readdir, readFile, stat } from "node:fs/promises";
import { extname, join, relative, sep } from "node:path";
import esbuild from "esbuild";

const ROOT = process.cwd();
const BUILD_ID = Date.now().toString(36);
const posix = (value) => value.split(sep).join("/");

async function walk(directory) {
    let entries;
    try {
        entries = await readdir(directory, { withFileTypes: true });
    } catch {
        return [];
    }
    const files = await Promise.all(
        entries.map((entry) => {
            const full = join(directory, entry.name);
            return entry.isDirectory() ? walk(full) : Promise.resolve([full]);
        }),
    );
    return files.flat();
}

const revision = async (file) =>
    createHash("md5").update(await readFile(file)).digest("hex");

const sizeOf = async (file) => (await stat(file)).size;

/**
 * Every prerendered page becomes an offline document. The prerender manifest,
 * not the HTML layout, is the source of truth: with an adapter (Vercel), Next.js
 * writes the HTML under hashed names and not in `.next/server/app`, but the
 * manifest keeps the public URL of every prerender in both layouts.
 */
const MANIFEST = join(ROOT, ".next", "prerender-manifest.json");
let prerenderManifest;
try {
    prerenderManifest = JSON.parse(await readFile(MANIFEST, "utf8"));
} catch (error) {
    throw new Error(
        `Unable to read ${posix(relative(ROOT, MANIFEST))}. ` +
            "`next build` must complete before the service worker is assembled.",
        { cause: error },
    );
}

const documents = Object.entries(prerenderManifest.routes)
    .filter(([route, meta]) => meta.routeType === "page" && !route.startsWith("/_"))
    .map(([route]) => route)
    .sort();

if (documents.length < 6) {
    throw new Error(
        `Only ${documents.length} prerendered pages found in .next/prerender-manifest.json. ` +
            "Offline navigation would be incomplete; check the build output layout.",
    );
}

if (!prerenderManifest.routes["/cv.pdf"]) {
    throw new Error("/cv.pdf is no longer prerendered; the offline CV would be missing.");
}

// Pre-rendered documents get a revision that changes on every build, so a new
// worker re-downloads them instead of serving HTML frozen at first install.
const entries = [
    ...documents.map((url) => ({ url, revision: BUILD_ID })),
    // Generated on demand by a route handler, so it has no build output file.
    { url: "/cv.pdf", revision: BUILD_ID },
];

const STATIC_EXTENSIONS = new Set([".js", ".css", ".woff2", ".png", ".svg"]);
const NEXT_STATIC = join(ROOT, ".next", "static");
for (const file of await walk(NEXT_STATIC)) {
    if (!STATIC_EXTENSIONS.has(extname(file))) continue;
    entries.push({
        url: `/_next/${posix(relative(join(ROOT, ".next"), file))}`,
        revision: await revision(file),
    });
}

const PUBLIC_EXTENSIONS = new Set([".jpg", ".jpeg", ".png", ".svg", ".ico", ".webp"]);
const PUBLIC = join(ROOT, "public");
/** Never shown in the interface, never needed offline. */
const PUBLIC_IGNORED = new Set(["og.png", "screenshot fullpage.jpg", "sw.js"]);
for (const file of await walk(PUBLIC)) {
    if (!PUBLIC_EXTENSIONS.has(extname(file))) continue;
    const path = posix(relative(PUBLIC, file));
    if (PUBLIC_IGNORED.has(path) || path.startsWith("splash/")) continue;
    entries.push({ url: `/${path}`, revision: await revision(file) });
}

const unique = [...new Map(entries.map((entry) => [entry.url, entry])).values()].sort((a, b) =>
    a.url.localeCompare(b.url),
);

let bytes = 0;
for (const entry of unique) {
    const file = entry.url.startsWith("/_next/")
        ? join(ROOT, ".next", entry.url.slice("/_next".length))
        : join(ROOT, "public", entry.url.slice(1));
    const info = await stat(file).catch(() => null);
    if (info?.isFile()) bytes += info.size;
}

await esbuild.build({
    entryPoints: [join(ROOT, "lib", "sw.ts")],
    outfile: join(ROOT, "public", "sw.js"),
    bundle: true,
    // A classic worker script: Safari did not support module service workers
    // until late, and the bundle is a single file anyway.
    format: "iife",
    platform: "browser",
    target: "es2020",
    minify: true,
    legalComments: "none",
    logLevel: "warning",
    define: { "self.__SW_MANIFEST": JSON.stringify(unique) },
});

const worker = await sizeOf(join(ROOT, "public", "sw.js"));
console.log(
    `sw: ${unique.length} entrées précachées (~${Math.round(bytes / 1024)} Kio), ` +
        `worker ${(worker / 1024).toFixed(1)} Kio`,
);
