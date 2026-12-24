# Proposal

## Why

Firmware is often built again from the same version with a new toolchain, as `1.4.0+7` and then `1.4.0+8`. Build metadata does not count for precedence in Semantic Versioning, so an update server that has to tell the two apart cannot do it with `compare`, `maxSatisfying` or a range, and `valid` drops the build.

## What Changes

- An option `includeBuild`, beside `includePrerelease`, with which build metadata counts wherever a version, a comparator or a range is read with it.
- A version that is incremented or truncated under the option has no build metadata.
- Without the option nothing changes.
