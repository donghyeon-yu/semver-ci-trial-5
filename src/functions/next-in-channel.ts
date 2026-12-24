import type { SemVer } from "semver/classes/semver";
import { channel } from "semver/functions/channel";
import { parse } from "semver/functions/parse";
import { foldCase } from "semver/internal/fold-case";
import { parseOptions } from "semver/internal/parse-options";
import type { OptionsOrLoose } from "semver/internal/parse-options";

const numberAfter = (channelOfVersion: string, version: SemVer) => {
  const number = version.prerelease[channelOfVersion.split(".").length];
  return number === undefined ? undefined : BigInt(number);
};

export const nextInChannel = (
  versions: readonly (SemVer | string)[],
  version: SemVer | string,
  options?: OptionsOrLoose
) => {
  const parsed = parse(version, options);
  const wanted = parsed && channel(parsed, options);
  if (!parsed || !wanted) {
    return null;
  }

  const { ignoreCase } = parseOptions(options);
  const isWanted = (name: string | null) => foldCase(name, ignoreCase) === foldCase(wanted, ignoreCase);

  let next = numberAfter(wanted, parsed) ?? 0n;
  for (const text of versions) {
    const published = parse(text, options);
    if (!published || published.compareMain(parsed) !== 0 || !isWanted(channel(published, options))) {
      continue;
    }
    const taken = numberAfter(wanted, published);
    if (taken !== undefined && taken >= next) {
      next = taken + 1n;
    }
  }
  return `${parsed.major}.${parsed.minor}.${parsed.patch}-${wanted}.${next}`;
};
