# Proposal

## Why

Several pipelines publish prereleases of the same version, and `inc` only knows the version that it is given, so two of them can take the same number. The base that is given to `inc` counts only as `0` or `1`, so a channel whose numbers ended at 41 in another registry cannot go on at 42.

## What Changes

- The base of a prerelease is any whole number below `MAX_SAFE_INTEGER`, as a number or as a text of digits. A number that a prerelease has already goes up to the base at least.
- `SemVer.inc` throws when the base is not such a number, and `inc` returns `null`.
- `nextInChannel(versions, version, options)` returns the next free version of the channel of `version` in a list of published versions.
