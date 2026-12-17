# 01 · NativeWind setup

Status: done

## Goal

Configure NativeWind in the Expo app so React Native components accept Tailwind `className` styles on native and web, and verify it on the existing home screen.

## Decisions

- Use NativeWind v5.0.0-rc.0 with `react-native-css` v3.1.0-rc.0 and Tailwind CSS v4.1.12, following the v5 installation guide.
- NativeWind v5 is a pre-release and its documented test target is Expo SDK 57 / React Native 0.86.3. This app uses SDK 58 / React Native 0.88.2; verify locally without claiming official SDK 58 support.
- Reuse the app's existing Reanimated, Worklets, Safe Area Context, Expo System UI, and Expo Router dependencies.
- Keep the styling smoke test on the existing placeholder home screen; do not introduce design tokens or refactor other screens.
- This revision follows the user's selection of NativeWind v5 RC and still requires approval before dependency changes.

## Out of scope

- Using stable NativeWind v4 or mixing v4 configuration with the v5 RC setup.
- Applying NativeWind styles throughout the app or creating a design system.
- Editing generated native projects.

## Steps

### 1. Configure NativeWind v5

Add the exact NativeWind / `react-native-css` RC pair, Tailwind CSS v4, PostCSS integration, and the documented Lightning CSS override. Configure PostCSS, add the v5 CSS entry point, wrap Metro with `withNativewind`, include the v5 TypeScript declarations, and import the CSS from the root Expo Router layout. Do not add a v4 Babel preset or Tailwind config.

### 2. Verify className styling

Use a small set of NativeWind classes on the existing home-screen placeholder, then run lint, type-check, and Expo bundling checks for native and web.

### 3. Record the setup convention

Document NativeWind as the app's styling system in `AGENTS.md` without changing unrelated existing content.

## Verification

- `npx expo lint`
- `npx tsc --noEmit`
- `npx expo export --platform ios`
- `npx expo export --platform web`
- Confirm the home screen's `className` utilities are included in the Tailwind configuration and the root CSS import is present.

## AGENTS.md updates

Add NativeWind v5 RC and Tailwind CSS v4 as the app styling system under Expo; identify its prerelease status and point future configuration or styling changes to the v5 setup.

## Result

NativeWind v5 RC is configured for the Expo app. Lint and type-check pass; iOS, Android, and web exports succeed, and the web CSS contains every smoke-test utility. The setup runs locally on SDK 58 / RN 0.88.2, but the upstream v5 guide documents testing on SDK 57 / RN 0.86.3.
