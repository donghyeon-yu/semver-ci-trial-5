# Design

- `src/functions/channel.ts` takes the identifiers of `parse` before the first one made of digits only. It tests the text of the identifier and not its type, because a number that is not a safe integer stays a text in `prerelease`.
- `src/ranges/channel-range.ts` writes the range from the parsed version, so that build metadata and a loose prefix do not reach the text. The range names the prereleases of a channel with the wildcard `M.m.p-<channel>.*`, or `M.m.p-*`, which `Range` has to read.
- `src/ranges/newest-in-channel.ts` gives that range to `maxSatisfying`, so that the order of versions and the choice between equal ones stay in one place.
- `src/index.ts` exports the three by name.
