# 02 · Roam design system

Status: done

## Goal

Create a reusable mobile NativeWind design system matching the attached Roam reference: system sans typography, the yellow/lavender palette, shared spacing and radius scales, and reusable UI for all 15 pictured component families. Show the system in a scrollable gallery in the current placeholder home screen.

## Decisions

- Extend the existing NativeWind v5 / Tailwind CSS v4 theme in `src/global.css`; do not create a parallel token system.
- Use NativeWind's platform system sans on iOS and Android, as selected by the user. Remove the Manrope dependency; runtime loading failed in Expo Go's asset registry.
- Keep this work mobile-focused. Add no web-specific font or styling setup, and leave the existing web target/configuration untouched.
- Match the reference light palette: primary `#FFC629`, lavender `#C9B4FF`, primary text `#0B0B1A`, secondary text `#6B7280`, white surface `#FFFFFF`, gray surface `#F4F5F7`, border `#E5E7EB`, and glass white at 70% opacity.
- Use a 4-point spacing scale (4, 8, 12, 16, 20, 24, 32, 40, 48) and radii of 12, 16, 24, and 9999 for capsules. Use the reference type sizes/line heights with system sans: display 56–64 / 1.0, heading 28–32 / 1.2, body 16 / 1.5, caption 14, and button 17–18.
- Use installed `expo-symbols` for platform-native icon names and `expo-glass-effect` for the iOS liquid-glass treatment; retain a translucent non-glass surface elsewhere.
- Build reusable, typed, accessible components. The listing card accepts an optional image source and falls back to a symbol placeholder; no property imagery is present in the repository.
- Preserve the existing automatic system appearance setting; only the supplied light palette is specified, so a separate dark palette is out of scope.
- Keep current unrelated worktree changes intact.

## Out of scope

- Adding real authentication, search, booking, profile, or policy behavior to the sample UI.
- Changing the existing Expo/NativeWind setup or adding icon libraries.
- Creating or editing generated native projects.

## Steps

### 1. Add the design tokens and system font setup

Remove the unused Manrope package and font-loading code. Use NativeWind's built-in system sans family for mobile. Define semantic palette, named type sizes, spacing, and radii in the existing `src/global.css` using NativeWind v5 / Tailwind v4 `@theme` tokens. Do not add web-specific setup.

### 2. Implement the shared reference components

Create a design-system component module under `src/components/design-system/` and export it through one barrel. Cover the 15 reference families: brand lockup, palette/type token samples, buttons and icon buttons, search/form/password fields, filter chips, listing card, policy card, profile row, liquid-glass bottom navigation, native symbols, segmented control, toggle and stepper, success/error alerts, and tags/badges. Reuse theme tokens, use Expo symbols for icons, add touch/accessibility states, and keep components content-composable.

### 3. Showcase the system

Replace the NativeWind setup placeholder in `src/app/index.tsx` with a scrollable mobile-sized gallery of the reusable components. The gallery uses sample text only; it does not pretend to implement real app flows.

### 4. Record the conventions

Update the relevant Expo/styling and design sections of `AGENTS.md` to identify `src/global.css` as the token source, system sans as the app font, and `src/components/design-system/` as the shared component location. Preserve other existing content.

## Verification

- `npx expo lint`
- `npx tsc --noEmit`
- `npx expo export --platform ios`
- `npx expo export --platform android`
- Open the gallery in the iOS simulator, capture a screenshot, and compare the palette, system typography, spacing, radii, and shared components with the reference. Confirm the full component gallery scrolls and touch controls expose accessible roles/states.

## AGENTS.md updates

Record the NativeWind token source, system sans mobile font convention, and design-system component location under Expo / styling. No other lasting decisions.

## Result

Implemented the mobile design tokens, shared component families, and gallery. Lint, type-check, and iOS/Android exports passed. Simulator screenshot comparison remains unverified because Expo Go could not connect to Metro, and the denied local connectivity check was not retried.
