/**
 * iOS launch images, one per iPhone screen size we support.
 *
 * iPad is deliberately absent: its home-screen layout is far less common for a
 * portfolio and each size adds an asset that is never fetched by the browser
 * (iOS pulls them from the manifest link, so they are not precached either).
 *
 * `media` is the device query Safari uses to pick the right file; the `sizes`
 * must match the file exactly or the image is stretched.
 */
export const appleSplashScreens = [
    {
        url: "/splash/apple-splash-1320x2868.png",
        media: "(device-width: 440px) and (device-height: 956px) and (-webkit-device-pixel-ratio: 3)",
    },
    {
        url: "/splash/apple-splash-1290x2796.png",
        media: "(device-width: 430px) and (device-height: 932px) and (-webkit-device-pixel-ratio: 3)",
    },
    {
        url: "/splash/apple-splash-1284x2778.png",
        media: "(device-width: 428px) and (device-height: 926px) and (-webkit-device-pixel-ratio: 3)",
    },
    {
        url: "/splash/apple-splash-1179x2556.png",
        media: "(device-width: 393px) and (device-height: 852px) and (-webkit-device-pixel-ratio: 3)",
    },
    {
        url: "/splash/apple-splash-1170x2532.png",
        media: "(device-width: 390px) and (device-height: 844px) and (-webkit-device-pixel-ratio: 3)",
    },
    {
        url: "/splash/apple-splash-1125x2436.png",
        media: "(device-width: 375px) and (device-height: 812px) and (-webkit-device-pixel-ratio: 3)",
    },
    {
        url: "/splash/apple-splash-828x1792.png",
        media: "(device-width: 414px) and (device-height: 896px) and (-webkit-device-pixel-ratio: 2)",
    },
    {
        url: "/splash/apple-splash-750x1334.png",
        media: "(device-width: 375px) and (device-height: 667px) and (-webkit-device-pixel-ratio: 2)",
    },
] satisfies { url: string; media: string }[];
