# Design

- `Range` takes the exclusions out of a part and reads the rest with `parseRange`, as before. Each exclusion then splits each set in two, by the comparators that `<` and `>` with its partial version are read into. A set of comparators means that all of them hold, so a gap needs two sets; the operator `!=` on a `Comparator` was left out because `subset`, `outside`, `minVersion` and `intersects` read bounds, and would each need a case for it.
- The text for `<` and `>` is written again from the captured parts, without the prefix. `!==1.2.3` has the prefix `=`, which after `<` would become the operator `<=`.
- A set is reduced to one exact version or to its tightest bounds, and dropped when no version meets it. `outside` and `intersects` would otherwise read bounds that contradict each other.
- The two tokens come after the existing ones, so that the numbers of those stay.
- The split sets are not cached; the rest of the part and the bounds are read through `parseRange`, which caches them as any part.
