# Bolt's Journal

## 2024-05-22 - Initial Setup
**Learning:** Starting a new optimization journey on this codebase.
**Action:** Identify and implement one small performance improvement.

## 2024-05-22 - Context Value Stability
**Learning:** The `AppContext` handles transient UI state (toasts) alongside global configuration. Since the context value wasn't memoized, toast updates caused the entire app to re-render.
**Action:** Memoize context values to isolate state updates. In the future, consider splitting transient UI state (like toasts) into a separate context to avoid unrelated re-renders.
