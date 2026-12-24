# Design

- `foldCase(text, ignoreCase)` of `src/internal/fold-case.ts` gives the text in small letters when the flag is set, and any other value as it is. The parts of a version hold ASCII only, so `toLowerCase` changes the letters `A` to `Z` alone.
- `SemVer` folds the identifiers where it compares them, in `comparePre` and `compareBuild`, as `incrementPrerelease` does, and not where it reads them, so `version` keeps its case. `compareIdentifiers` stays as it is, because it takes no options.
- When `inc` writes the prerelease anew after it found the identifier in another case, it writes the identifiers that the prerelease had.
- `SemVer` and `Range` hold the flag and are read again when it differs. The key of the cache of sets has a bit for it, because the comparators in a set hold the options.
- `minVersion` and `outside` compared without the options in some places, and now hand them on.
- `subset` tells the versions of comparators without an operator apart by the folded text, and `Comparator.intersects` finds two versions the same by it.
- A `Comparator` given to `new Comparator` is returned by its flag `loose` alone, as its requirement says; the requirement is not changed here.
