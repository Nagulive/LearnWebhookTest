## 2024-07-03 - Form Accessibility and Asynchronous Operations
**Learning:** Found that visual association between labels and inputs is insufficient for accessibility, and failing to handle the disabled/loading state of asynchronous forms allows duplicate API requests.
**Action:** Ensure React forms implement explicit programmatic label associations (using `htmlFor` matching the input `id`). Additionally, asynchronous form submission buttons must include disabled/loading visual states to provide UI feedback and block multiple requests.
