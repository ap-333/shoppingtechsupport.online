const STOP_WORDS = new Set(
  "a an and are be can do does for how i in is it my of on or the to what when where why with you your".split(
    " ",
  ),
);

const normalize = (text: string) =>
  text
    .toLowerCase()
    .replace(/[’']/g, "")
    .replace(/[^a-z0-9]+/g, " ")
    .trim();

/** Local search: every meaningful word typed must start a word in the text. */
export function matchesQuery(query: string, text: string): boolean {
  const all = normalize(query).split(" ").filter(Boolean);
  if (all.length === 0) return true;
  const useful = all.filter((word) => !STOP_WORDS.has(word));
  const terms = useful.length > 0 ? useful : all;
  const haystack = ` ${normalize(text)}`;
  return terms.every((term) => haystack.includes(` ${term}`));
}
