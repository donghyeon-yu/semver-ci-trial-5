# Design

- `SemVer.inc` checks the base, and not `incrementPrerelease`, beside the identifier, before it changes the version, so a wrong base leaves the version as it was. Only the release types that start with `pre` read the base, so only they check it.
- The number of a prerelease becomes the higher one of itself plus one and the base. A pipeline can therefore pass the same base at each release.
- `nextInChannel` takes the channel of each version from `channel`, so that it groups versions as the other functions on channels do.
- The numbers are compared and raised as `BigInt`, because a prerelease number such as a timestamp can be larger than a safe integer, and a version keeps such a number as a text.
