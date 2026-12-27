Use state to report a non-nominal status (done, failed, waiting). Omit it when everything is healthy so problems stand
out.

- **Always pair with text:** never rely on color or mark alone, and use yellow (not orange) for warnings so they stay
  distinct from the accent.
- **One variant per list:** do not mix `mark`, `tag` and `tint` within the same view.
- **Never interactive:** tags are not buttons or filters (use [segmented](../segmented/) to filter by state).
