# Design

`Range` rewrites a comparator with a prerelease wildcard into comparators without one, before it rewrites carets, tildes and x-ranges. `Comparator` and the functions on ranges read the result and need no change.

- The lowest version of a wildcard has `0` in place of the `*`, because `0` is the lowest identifier.
- The upper bound is the first version past the wildcard. An identifier of digits is raised by one, as a `BigInt` so that a long one stays exact. Any other gets a `-` at its end, because `-` is the lowest character of an identifier: `beta-` comes after `beta.1` and before `beta2`.
- With a caret or a tilde only the lowest version is put in, and the rewriting of carets and tildes gives the upper bound.
- The expressions of a hyphen range do not match a version with such a wildcard, so they stay as they are.
- The two expressions come after the others in `semver/internal/re`, so the numbers of the others stay.
