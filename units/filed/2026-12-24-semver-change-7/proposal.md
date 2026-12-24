# Proposal

## Why

The advisories of GitHub write the affected versions as `>= 1.2.0, < 1.2.5`, and the manifests of Cargo join their requirements with commas. semver does not read the comma, so each caller replaces it, and a caller that forgets gets an error. What the advisory is read for is a policy file: the range of a dependency without its affected published versions, such as `^1.0.0 !=1.2.0 !=1.2.4`, with the rest of the range as its author wrote it.

## What Changes

- A comma between two comparators of a part of a range is read as a space, with the whitespace around it. `raw` keeps the comma, and a comma without a comparator on each side is still an error.
- `excludeAffected(versions, range, affected, options)` returns the text of a range with `!=` and the version written after each part, for each affected published version that the part admits. The package exports it from its root.
- `semver/internal/re` names the expression of the comma, `COMMA`.
