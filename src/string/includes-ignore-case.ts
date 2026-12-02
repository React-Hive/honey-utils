/**
 * Checks whether a string contains another, whatever the case of either - a search typed in lower
 * case finds a name written in capitals.
 *
 * Both are lower-cased as `String.prototype.toLowerCase` does, the same in every locale. An empty
 * query is found in every string, as `String.prototype.includes` finds it.
 *
 * @param text - The string searched.
 * @param query - The string looked for.
 *
 * @returns `true` if `text` contains `query` ignoring case; otherwise, `false`.
 *
 * @example
 * ```ts
 * includesIgnoreCase('Bambu Lab', 'bambu');
 * // ➜ true
 * includesIgnoreCase('Bambu Lab', 'creality');
 * // ➜ false
 * ```
 */
export const includesIgnoreCase = (text: string, query: string): boolean =>
  text.toLowerCase().includes(query.toLowerCase());
