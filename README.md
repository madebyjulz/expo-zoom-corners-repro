# expo-router `Link.AppleZoom`: destination stays rounded after the zoom, then snaps square

Minimal reproduction for an iOS bug in `Link.AppleZoom` (expo-router).

When you tap the source card, the destination screen zooms in and reaches full size. It then **stays a rounded card (corner radius ≈ 50 pt) for about 0.5 s** before the transition completes. During that time the previous (light) screen shows through the corners. When the transition completes, the corners **snap square**. With a dark top on the destination screen, the light wedges are clearly visible.

It also happens **without `Link.AppleZoomTarget`**, when the whole screen zooms from the source, so it doesn't depend on the alignment rect.

## Steps to reproduce

```sh
npm install
npx expo run:ios          # development build on an iOS simulator
```

1. On the **List** screen, tap **"Tap me (with Link.AppleZoomTarget)"**. For the variant, tap **"Variant: without Link.AppleZoomTarget"**.
2. Watch the top corners of the destination screen as the zoom finishes.

## Expected

Once the zoomed screen reaches full size, its corners match the screen and nothing from the previous screen shows.

## Actual

The destination reaches full size about 0.5 s before the transition completes. For that time it stays rounded, and the light list screen behind shows through the corners. When the transition completes, the corners snap square. All four corners are rounded; the bottom ones just don't stand out over light content.

| | |
|---|---|
| Real speed | [`media/zoom-realtime.mp4`](media/zoom-realtime.mp4) |
| 4× slow motion | [`media/zoom-4x-slow.mp4`](media/zoom-4x-slow.mp4) |
| Without `AppleZoomTarget` (real speed) | [`media/zoom-realtime-without-zoom-target.mp4`](media/zoom-realtime-without-zoom-target.mp4) |
| Side by side, with vs without `AppleZoomTarget` (1× then 4× slow) | [`media/compare-with-vs-without-zoom-target.mp4`](media/compare-with-vs-without-zoom-target.mp4) |

![with vs without AppleZoomTarget](media/compare-with-vs-without-zoom-target.gif)

Top-left corner, one frame per tile at 30 fps. Tiles marked **ROUNDED** are frames where the destination is already at full size (its top edge is dark) but the corner still shows the light list screen:

![corner frames](media/corner-frames.png)

Without `Link.AppleZoomTarget`:

![corner frames without zoom target](media/corner-frames-without-zoom-target.png)

Measured over three runs, the window was 14–17 frames at 30 fps (≈0.47–0.57 s).

## Setup

- [`src/app/index.tsx`](src/app/index.tsx): **List screen** with a light background. The card image is wrapped in
  `<Link href="/detail" asChild><Link.Trigger><Pressable><Link.AppleZoom><View collapsable={false}>…</View></Link.AppleZoom></Pressable></Link.Trigger></Link>`.
- [`src/components/DetailContent.tsx`](src/components/DetailContent.tsx): **Detail screen** with a dark full-bleed backdrop (`#2a2118`) at the top that extends under the status bar. A centred square image is wrapped in `<Link.AppleZoomTarget><View collapsable={false}>…</View></Link.AppleZoomTarget>` and light content sits below. `detail-no-target` renders the same screen without `Link.AppleZoomTarget`.
- [`src/app/_layout.tsx`](src/app/_layout.tsx): Stack with detail options `headerShown: true`, `headerTransparent: true`, `headerStyle: { backgroundColor: "transparent" }`, `title: ""`. The navigation theme is `DefaultTheme` with `colors.background: "transparent"`.

No patches. The image is a generated gradient placeholder.

## Versions

| package | version |
|---|---|
| expo | 58.1.0 |
| expo-router | 58.0.33 |
| react-native | 0.88.1 |
| react-native-screens | 4.30.1 |
| react-native-reanimated | 4.8.0 |
| react-native-worklets | 0.14.0 (required by reanimated 4.8.0) |

Reproduced on the iPhone 18 Pro Max simulator, iOS 27.2 (Xcode 27.2), with a development build.

`react-native-reanimated` / `react-native-worklets` are pinned above the SDK's recommended versions to match the app where this was first seen. They are listed in `expo.install.exclude` so `expo-doctor` passes.

Possibly related: software-mansion/react-native-screens#3768 (sharp corners on the source screen during the zoom pushback).
