/** Keep the request and the visible draft in credential order. */
export function previewFields(fields: string[], selected: ReadonlySet<string>) {
  const visible: string[] = [];
  const hidden: string[] = [];
  for (const field of fields) {
    (selected.has(field) ? visible : hidden).push(field);
  }
  return { visible, hidden };
}
