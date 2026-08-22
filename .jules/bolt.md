## 2024-05-18 - [Remove forceUpdate Infinite Render/Fetch Loop]
**Learning:** Several React components were using a `forceUpdate` useReducer hook placed inside API fetching functions, which were triggered by a `useEffect` depending on that hook. This created an infinite re-render and continuous polling loop.
**Action:** Replaced `forceUpdate` with explicit manual data refetching only after mutation operations (e.g. create/update/delete) and corrected `useEffect` dependencies to `[]` for mount-only execution.
