## 2024-06-17 - Authentication Form Accessibility & Feedback Improvement
**Learning:** Found that the main login form was missing programmatic label associations (`htmlFor`/`id`) and an asynchronous loading state. This would negatively impact screen reader users and could allow duplicate submission bugs when API responses are slow. Added `isSubmitting` tracking for cleaner interactive feedback.
**Action:** Always check form labels for programmatic linkage rather than just visual adjacency, and consistently apply disabled/loading states on authentication operations in React forms.
