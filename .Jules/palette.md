## 2024-05-22 - Login Form Accessibility
**Learning:** Form labels were visually present but not programmatically associated with inputs, making them inaccessible to screen readers and preventing click-to-focus behavior.
**Action:** Always use `htmlFor` on labels and `id` on inputs to create explicit associations. Ensure decorative icons are hidden with `aria-hidden="true"`.
