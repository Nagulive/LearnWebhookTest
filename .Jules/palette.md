## 2024-06-28 - Implicit Label Associations in React Forms
**Learning:** React form inputs without explicit `id` and `htmlFor` attributes break accessibility (screen readers cannot associate the label with the input), even if the visual layout suggests association.
**Action:** Always implement explicit programmatic label associations using `htmlFor` and `id` across all application forms, rather than relying on visual adjacency or nested implicit labels.
