# Proposal

## Why

A range has `1.2.x` and `*` for the numbers of a version and nothing for its prerelease, so `2.0.0-beta.*` throws. A test machine that follows one channel of prereleases needs `>=2.0.0-beta.0 <2.0.0-rc.0`, which also admits `2.0.0-nightly.5`.

## What Changes

- A comparator of a range may end its prerelease with `*`: `2.0.0-beta.*` stands for every prerelease that begins with `beta.`, and `2.0.0-*` for every prerelease of `2.0.0`.
- The wildcard is read alone and after `<`, `>`, `<=`, `>=`, `=`, `~`, `~>` and `^`.
- `semver/internal/re` names two more expressions, PRERELEASEWILDCARD and PRERELEASEWILDCARDLOOSE.
