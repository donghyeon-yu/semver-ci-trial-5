# Proposal

## Why

One broken release has to be left out of a range by hand, as `>=1.0.0 <1.2.3 || >1.2.3 <2.0.0`, which is easy to get wrong and grows with each bad version. pip, Bundler and Composer write it as `!=1.2.3`, for which a range throws `Invalid comparator`. A form that offers the operators of a range has to keep its own list of them.

## What Changes

- `!=` with a partial version in a part of a range leaves that version, or each version of a partial one, out of the part. A part takes several of them.
- The functions on ranges follow it, because they read the sets of a `Range`.
- `EXCLUSION` and `EXCLUSIONLOOSE` are added to the regular expressions.
- `RANGE_OPERATORS`, the list of the operators of a range, is exported from the root.
