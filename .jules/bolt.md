## 2024-05-24 - Avoid `forceUpdate` in `useEffect` fetching logic
**Learning:** Calling `forceUpdate()` (or updating state dependency) inside a function called by `useEffect` creates an infinite rendering/fetching loop if that same update dependency is in the `useEffect` array.
**Action:** Remove state update triggers from initial data fetching functions used in `useEffect` and ensure `useEffect` hooks include a proper dependency array (e.g., `[]` for mount-only execution).
