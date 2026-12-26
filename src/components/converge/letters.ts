/** The wordmark cut into its eight letters. Each image is as wide as the whole wordmark. */
export const LETTERS = Object.entries(
  import.meta.glob<string>("../../assets/converge/letter-*.webp", { eager: true, import: "default" }),
)
  .sort(([a], [b]) => a.localeCompare(b))
  .map(([, src]) => src);
