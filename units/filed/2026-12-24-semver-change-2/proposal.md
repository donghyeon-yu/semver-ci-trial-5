# Proposal

## Why

NuGet compares the labels of a prerelease without regard to case, so `1.0.0-RC.1` and `1.0.0-rc.1` are one version there. semver takes them for two and orders capital letters first. A mirror of both registries downloads packages twice, `satisfies` turns down versions that NuGet accepts, and `inc` starts again at `rc.0` when the label was written `RC`.

## What Changes

- An option `ignoreCase` that versions, ranges, the comparators made with it and the functions on them follow. The texts keep the case in which they were written.
- `compareIgnoreCase(a, b)`, a function to hand to `sort`.
- Without the option, versions compare as before.
