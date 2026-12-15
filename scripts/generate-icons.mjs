/**
 * Rasterises the J2M monogram into every PNG the PWA needs.
 *
 * The vector sources in `assets/` are the single source of truth; the generated
 * files are committed so that neither `next build` nor the deployment depends on
 * this script. Run `pnpm icons` only after editing a `.svg`.
 */
import { mkdir, readFile, writeFile } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import sharp from "sharp";

const root = join(dirname(fileURLToPath(import.meta.url)), "..");
const BACKGROUND = { r: 0x1c, g: 0x1c, b: 0x1c, alpha: 1 };
const DENSITY = 384;

const source = (name) => readFile(join(root, "assets", name));

async function raster(svg, size, output, { opaque = false } = {}) {
    let image = sharp(svg, { density: DENSITY }).resize(size, size, { fit: "cover" });
    if (opaque) image = image.flatten({ background: BACKGROUND });
    await mkdir(dirname(join(root, output)), { recursive: true });
    await image.png({ compressionLevel: 9 }).toFile(join(root, output));
}

const standard = await source("j2m.svg");
const maskable = await source("j2m-maskable.svg");
const mark = await source("j2m-mark.svg");

await raster(standard, 192, "public/icons/icon-192.png");
await raster(standard, 512, "public/icons/icon-512.png");
await raster(maskable, 192, "public/icons/icon-maskable-192.png");
await raster(maskable, 512, "public/icons/icon-maskable-512.png");
// iOS composites transparency onto black, so the Apple icon must be opaque.
await raster(standard, 180, "app/apple-icon.png", { opaque: true });

await writeFile(join(root, "app/icon.svg"), standard);

const SPLASH = [
    [1320, 2868],
    [1290, 2796],
    [1284, 2778],
    [1179, 2556],
    [1170, 2532],
    [1125, 2436],
    [828, 1792],
    [750, 1334],
];

for (const [width, height] of SPLASH) {
    const monogram = await sharp(mark, { density: DENSITY })
        .resize({ width: Math.round(width * 0.28) })
        .png()
        .toBuffer();
    await mkdir(join(root, "public/splash"), { recursive: true });
    await sharp({ create: { width, height, channels: 4, background: BACKGROUND } })
        .composite([{ input: monogram, gravity: "centre" }])
        .png({ compressionLevel: 9 })
        .toFile(join(root, `public/splash/apple-splash-${width}x${height}.png`));
}

console.log(`icons: 5 PNG + app/icon.svg · splash: ${SPLASH.length} PNG`);
