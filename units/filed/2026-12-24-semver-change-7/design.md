# Design

- `COMMA` is the last token of `src/internal/re.ts`. It captures the character before the comma and looks ahead at the one after it, so that in `a,b,c` both commas match.
- `Range` replaces the commas of a part once the part is split from `raw` and trimmed, before exclusions, build metadata and hyphen ranges are read. So the bars bound a comma as the ends of the text do, and the cache of the parts holds one entry for a part written with commas and with spaces.
- `src/ranges/exclude-affected.ts` works on the text of `raw`, split at `||`, and not on `set`, because `set` no longer holds what the author wrote.
- Whether a part admits a version is asked with `satisfies` on the part alone. In loose mode a part can be unreadable by itself in a range that is read, and `satisfies` answers `false` for it where `new Range` throws.
- The versions are written as exclusions, and the bounds of the range are not moved, so that the policy file shows which versions were left out.
