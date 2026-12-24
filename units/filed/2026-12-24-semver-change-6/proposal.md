# Proposal

## Why

Whoever installed a prerelease gets updates from the channel of that version: from `2.0.0-beta.3` the later betas of 2.0.0 and then the release 2.0.0, but no `rc` and no `alpha`. The package names no channel, so its users cut it out of the prerelease with regular expressions of their own, which break on `beta.3.hotfix` and on a timestamp.

## What Changes

- `channel` returns the name of the channel of a version.
- `channelRange` returns, as a text that can be kept, the range that whoever has a version installed follows.
- `newestInChannel` returns the newest version of a list that whoever has a version installed should get.
- The package exports the three from its root.
