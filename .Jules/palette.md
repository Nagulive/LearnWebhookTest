## 2024-06-23 - Form Accessibility and Async Button States
**Learning:** Found a pattern in this application's forms (e.g., login, register) where inputs lack programmatic association with their labels (`htmlFor` / `id`), and submit buttons do not provide visual feedback or prevent multiple submissions during async API calls.
**Action:** Consistently apply `htmlFor` and `id` pairings to form fields, and use `isLoading` states to disable buttons, update text, and apply `aria-busy` when interacting with the API.
