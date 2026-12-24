import type { SemVer } from "semver/classes/semver";
import { channel } from "semver/functions/channel";
import { parse } from "semver/functions/parse";
import type { OptionsOrLoose } from "semver/internal/parse-options";

export const channelRange = (version: SemVer | string, options?: OptionsOrLoose) => {
  const installed = parse(version, options);
  if (!installed) {
    return null;
  }

  const release = `${installed.major}.${installed.minor}.${installed.patch}`;
  if (!installed.prerelease.length) {
    return `^${release}`;
  }

  const name = channel(installed);
  const prereleases = name === null ? "*" : `${name}.*`;
  return `>=${installed.version} ${release}-${prereleases} || ${release}`;
};
