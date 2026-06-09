# Task Counter Pro 📱

A production-ready React Native + Expo starter template, built with TypeScript and clean architecture.

---

## Quick Start

```bash
npm install
npm start
```

| Platform | Command after `npm start` |
|---|---|
| iOS Simulator | Press `i` |
| Android Emulator | Press `a` |
| Web browser | Press `w` |
| Expo Go (phone) | Scan the QR code |

**Prerequisites:** Node.js 18+, Expo CLI (`npm install -g expo-cli`)

---

## Project Structure

```
TaskCounterPro/
├── App.tsx                     # Navigation root (entry point)
├── app.json                    # Expo configuration
├── tsconfig.json               # TypeScript config
├── babel.config.js             # Babel config
├── package.json
└── src/
    ├── components/
    │   ├── Button.tsx          # Reusable button (solid / outline / ghost)
    │   └── CounterCard.tsx     # Counter display card
    ├── screens/
    │   └── HomeScreen.tsx      # Main screen (state lives here)
    ├── constants/
    │   ├── colors.ts           # Design tokens – all colors
    │   ├── spacing.ts          # Spacing scale, font sizes, border radii
    │   └── strings.ts          # All user-facing strings
    └── utils/
        └── helpers.ts          # Pure functions: increment, decrement, reset
```

---

## Architecture Decisions

| Decision | Why |
|---|---|
| Constants for everything | One place to change colors, strings, spacing |
| Pure utils in `helpers.ts` | Business logic stays testable and separate from UI |
| `Button` is fully generic | Variant + size + color props – no one-off styled buttons |
| `CounterCard` is presentational | It only receives `count`, no state or side effects |
| `HomeScreen` owns state | Single source of truth; easy to lift if needed |
| `headerShown: false` | Screen controls its own header for full design control |

---

## Extending the App

**Add a new screen:**
1. Create `src/screens/YourScreen.tsx`
2. Add it to `RootStackParamList` in `App.tsx`
3. Register it with `<Stack.Screen name="Your" component={YourScreen} />`
4. Navigate with `navigation.navigate('Your')`

**Add a new color:**
- Open `src/constants/colors.ts` and add your token

**Add new strings:**
- Open `src/constants/strings.ts` and add under the relevant section

---

## Tech Stack

| Library | Version | Purpose |
|---|---|---|
| Expo | ~51 | Toolchain & dev server |
| React Native | 0.74 | Mobile framework |
| TypeScript | ^5.3 | Type safety |
| React Navigation | ^6 | Stack navigation |
