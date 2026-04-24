const PL_UPPER = "ĄĆĘŁŃÓŚŹŻ";
const PL_LATIN = "ACELNOSZZ";

/** Pierwsza litera „kubełka” A–Z dla filtra alfabetycznego (polskie znaki → łaciński odpowiednik). */
export function glossaryLetterBucket(term: string): string {
  const t = term.trim();
  if (!t) return "INNE";
  const ch = t[0].toUpperCase();
  const idx = PL_UPPER.indexOf(ch);
  const bucket = idx >= 0 ? PL_LATIN[idx]! : ch;
  if (bucket >= "A" && bucket <= "Z") return bucket;
  return "INNE";
}
