/** A meta description: the text on one line. No automatic cut: BaseLayout fails the build above 155 characters, so a
 *  long one gets a hand-written short version (e.g. `seoDescription` in a Markdown article's frontmatter). */
export function metaDescription(text: string): string {
  return text.replace(/\s+/g, ' ').trim();
}
