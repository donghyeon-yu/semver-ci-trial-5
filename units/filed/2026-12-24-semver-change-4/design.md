# Design

- Both functions change the `SemVer` that they receive and return nothing. They leave `version`, `raw` and `build` alone, so that a caller chooses when the text is written.
- `inc` keeps the check of the identifier, because it has to come before any change and depends on the mode of the version.
- `premajor`, `preminor` and `prepatch` empty the prerelease first. `incrementRelease` then raises a version without a prerelease, which always raises the number, and `incrementPrerelease` adds the prerelease.
- `incrementRelease` throws for every release type that it does not know, and `inc` hands it each type that is not one of a prerelease, so the message for a wrong release type is written in one place.
- The two files import `SemVer` as a type only, so no import goes in a circle when the code runs.
- The comparison of a prerelease with an identifier moves to `increment-prerelease`, its only user.
