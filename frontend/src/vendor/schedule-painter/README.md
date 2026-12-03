# Schedule Painter week editor (vendored)

These files are an unchanged copy from
[PXLJAKE/ha-schedule-painter](https://github.com/PXLJAKE/ha-schedule-painter),
version 0.2.2, commit `445f09b`, licensed under Apache-2.0 like Heizzentrale.

Heizzentrale only uses the editor element (`schedule-painter-editor.ts` with
`model.ts`, `styles.ts`, `i18n.ts`, `types.ts`), not the card. The element
knows nothing about Home Assistant: it gets a week and returns a changed week.

Do not edit the files here. Heizzentrale adapts the editor in
`src/week-editor.ts` (own element name, own texts). To update, copy the five
files from a newer version of the repository over these, set version and
commit above, then run `npm run check`.
