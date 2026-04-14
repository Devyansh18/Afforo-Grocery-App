# Grocery Cart App

A React Native shopping cart application built with Redux Toolkit for state management. The app lets users browse products, select variants, manage their cart, and view related product suggestions.

This project was bootstrapped using [`@react-native-community/cli`](https://github.com/react-native-community/cli).

---

## Tech Stack

- **React Native** (with TypeScript)
- **Redux Toolkit** – cart state management
- **React Navigation** – stack-based navigation
- **React Native Safe Area Context**
- **Lucide React Native** – icons

---

## Project Structure

```
src/
├── assets/
│   └── icons/          # SVG icon components (ArrowDown, FiftyOffIcon, etc.)
├── components/
│   ├── CartItem.tsx                   # Individual cart row with quantity controls
│   ├── ForgetSection.tsx              # Horizontal product suggestion carousel
│   ├── ProductVariantBottomSheet.tsx  # Modal for selecting product variants
│   └── QuantitySelector.tsx           # Reusable +/- quantity control
├── data/
│   └── dummy.ts        # Mock product data
├── navigation/
│   └── AppNavigator.tsx   # Stack navigator setup
├── screens/
│   ├── CartScreen.tsx              # Cart summary and checkout
│   └── ProductDetailsScreen.tsx   # Product detail with image carousel
├── store/
│   ├── index.ts        # Redux store config
│   └── cartSlice.ts    # Cart slice (add, remove, delete, clear)
├── theme/
│   └── theme.ts        # Colors, spacing, font sizes, border radii
└── types/
    └── index.ts        # Shared TypeScript types (ProductType, CartItemType)
```

---

## Getting Started

> **Note**: Make sure you have completed the [Set Up Your Environment](https://reactnative.dev/docs/set-up-your-environment) guide before proceeding.

### Installation

```sh
# Clone the repository
git clone <your-repo-url>
cd grocery-cart-app

# Install dependencies
npm install
# OR
yarn install
```

### Step 1: Start Metro

Run **Metro**, the JavaScript build tool for React Native, from the root of the project:

```sh
npm start
# OR
yarn start
```

### Step 2: Build and Run

With Metro running, open a new terminal and run one of the following:

**Android**

```sh
npm run android
# OR
yarn android
```

**iOS**

On first clone, or after updating native dependencies, install CocoaPods:

```sh
bundle install          # only needed once, installs CocoaPods itself
bundle exec pod install # run this whenever native deps change
```

Then start the app:

```sh
npm run ios
# OR
yarn ios
```

If everything is set up correctly, you should see the app running in your emulator, simulator, or connected device. You can also build directly from Android Studio or Xcode.

### Step 3: Making Changes

Open any file in your editor and save — [Fast Refresh](https://reactnative.dev/docs/fast-refresh) will reflect changes instantly.

To force a full reload:

- **Android**: Press <kbd>R</kbd> twice, or open the Dev Menu with <kbd>Ctrl</kbd> + <kbd>M</kbd> (Windows/Linux) or <kbd>Cmd ⌘</kbd> + <kbd>M</kbd> (macOS) and select **Reload**.
- **iOS**: Press <kbd>R</kbd> in the iOS Simulator.

---

## Implementation Approach

### Navigation

The app uses a two-screen stack: `ProductDetails` as the entry point and `Cart` as the secondary screen. Both are reachable from the cart badge in the header, the floating "View Cart" bar, and the variant bottom sheet.

### State Management

Cart state lives in a single Redux slice (`cartSlice.ts`) with four actions:

| Action | Behavior |
|---|---|
| `addToCart` | Adds product or increments quantity if already in cart |
| `removeFromCart` | Decrements quantity; removes item when quantity reaches 0 |
| `deleteFromCart` | Removes item immediately regardless of quantity |
| `clearCart` | Empties the entire cart |

### Product Variants

`ProductVariantBottomSheet` handles variant selection. It accepts an optional `variants` array — if not provided, it falls back to the base product as a single option, keeping the component flexible for both single and multi-variant flows.

### ForgetSection / Suggestions

`ForgetSection` is a reusable horizontal carousel used in two contexts on the product detail screen: *Similar products* and *Customers also bought*. It reads cart state directly to show inline quantity controls for items already in the cart, and falls back to an options button for new items.

### Image Carousel

The product detail screen implements a manual image carousel using a horizontal `ScrollView` with `pagingEnabled`. Dot indicators are updated by tracking the scroll offset against the measured item width via `onLayout`.

---

## Key Design Decisions

- **No external UI library** – all components are built with core React Native primitives and a shared theme file, keeping the bundle lean.
- **Optimistic UI** – cart counts and totals update instantly via Redux; no async calls needed for local cart operations.
- **Flexible ForgetSection** – accepts an `onProductPress` override so it works on both the detail and cart screens with different navigation behaviors.
- **TypeScript throughout** – all components and Redux state are fully typed using shared types from `src/types/index.ts`.

---

## Troubleshooting

If you run into issues getting the app to run, refer to the official [Troubleshooting](https://reactnative.dev/docs/troubleshooting) page.

---

## Learn More

- [React Native Docs](https://reactnative.dev/docs/getting-started)
- [Environment Setup](https://reactnative.dev/docs/set-up-your-environment)
- [Learn the Basics](https://reactnative.dev/docs/getting-started)
- [React Native Blog](https://reactnative.dev/blog)
- [`@facebook/react-native`](https://github.com/facebook/react-native) – GitHub repository
