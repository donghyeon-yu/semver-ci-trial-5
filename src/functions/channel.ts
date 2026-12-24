import type { SemVer } from "semver/classes/semver";
import { parse } from "semver/functions/parse";
import type { OptionsOrLoose } from "semver/internal/parse-options";

const DIGITS_ONLY = /^[0-9]+$/;

export const channel = (version: SemVer | string, options?: OptionsOrLoose) => {
  const identifiers = parse(version, options)?.prerelease ?? [];
  const firstNumber = identifiers.findIndex((identifier) => DIGITS_ONLY.test(String(identifier)));
  const name = firstNumber === -1 ? identifiers : identifiers.slice(0, firstNumber);
  return name.length ? name.join(".") : null;
};
