# Design

- `SemVer` writes its build metadata into `version` under the flag, so `valid`, `clean`, the `value` of a comparator and the text of a range carry it without a change of their own. `compare` goes on with `compareBuild` under the flag, and takes two equal `version`s as equal only without it, because a `SemVer` read without the flag has a `version` that leaves its build out.
- `Range` keeps the build of a full version, and removes that of a partial version from each text of a part before the part is rewritten, so that `1.4+7` is read as `1.4`. The key of the cache of sets has a bit for the flag.
- `minVersion` reads the versions of the comparators with the flag alone, so that a `SemVer` that it returns without the flag is as before. The lowest build above a build is the one with the identifier `0` added.
- `outside` hands its options to each comparison.
