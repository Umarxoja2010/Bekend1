## 2024-05-15 - Infinite Loop in Data Fetching
**Learning:** Calling a state updater (like forceUpdate) inside a fetch function that is triggered by a useEffect dependent on that state causes an infinite loop of network requests and re-renders.
**Action:** Never call the useEffect dependency trigger inside the function it triggers. Only use it for mutations.
