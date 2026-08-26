## 2024-05-24 - Infinite Fetch Loops in useEffect
**Learning:** Calling a state updater (like `forceUpdate` or any state setter that is used as a dependency in `useEffect`) inside a function that is triggered by that same `useEffect` creates an infinite loop of network requests. This anti-pattern was found across multiple admin components.
**Action:** Always ensure that data-fetching functions called by `useEffect` only update the actual data state, not the dependency variables (like `ignore` or `forceUpdate`) that trigger the effect.
