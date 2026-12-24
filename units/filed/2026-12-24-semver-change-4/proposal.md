# Proposal

## Why

A release tool that adds release types of its own needs the arithmetic of `inc`. All of it is inside the method `inc` of `SemVer`, which calls itself and writes the text of the version again at each step, so none of it can be called alone.

## What Changes

- `incrementRelease` of `semver/internal/increment-release` raises the numbers of a version for `major`, `minor`, `patch` and `release`.
- `incrementPrerelease` of `semver/internal/increment-prerelease` raises the prerelease of a version.
- `inc` checks the identifier, calls the two functions and writes the text of the version once. What a caller of `inc` sees stays the same, the errors included.
