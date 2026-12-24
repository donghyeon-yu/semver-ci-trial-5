import assert from "node:assert/strict";
import { test } from "node:test";
import { Comparator } from "semver/classes/comparator";
import { Range } from "semver/classes/range";
import { SemVer } from "semver/classes/semver";
import { cmp } from "semver/functions/cmp";
import { compare } from "semver/functions/compare";
import { compareBuild } from "semver/functions/compare-build";
import { compareIgnoreCase } from "semver/functions/compare-ignore-case";
import { eq } from "semver/functions/eq";
import { gt } from "semver/functions/gt";
import { inc } from "semver/functions/inc";
import { nextInChannel } from "semver/functions/next-in-channel";
import { neq } from "semver/functions/neq";
import { satisfies } from "semver/functions/satisfies";
import { sort } from "semver/functions/sort";
import { valid } from "semver/functions/valid";
import { gtr } from "semver/ranges/gtr";
import { intersects } from "semver/ranges/intersects";
import { ltr } from "semver/ranges/ltr";
import { maxSatisfying } from "semver/ranges/max-satisfying";
import { minSatisfying } from "semver/ranges/min-satisfying";
import { minVersion } from "semver/ranges/min-version";
import { newestInChannel } from "semver/ranges/newest-in-channel";
import { subset } from "semver/ranges/subset";

const options = { ignoreCase: true };

test("Prereleases that differ in case only are equal", () => {
  assert.deepEqual(compare("1.0.0-RC.1", "1.0.0-rc.1", options), 0);
  assert.deepEqual(compare("1.0.0-RC.1", "1.0.0-rc.1"), -1);
  assert.deepEqual(new SemVer("1.0.0-RC.1", options).comparePre("9.9.9-rc.1"), 0);
  assert.deepEqual(compare("1.0.0-Alpha", "1.0.0-alpha.1", options), -1);
});

test("Letters are ordered as small letters", () => {
  assert.deepEqual(compare("1.0.0-RC", "1.0.0-beta", options), 1);
  assert.deepEqual(compare("1.0.0-RC", "1.0.0-beta"), -1);
  assert.deepEqual(compare("1.0.0-beta.2", "1.0.0-BETA.10", options), -1);
  assert.deepEqual(compare("1.0.0-9", "1.0.0-A", options), -1);
});

test("Build metadata is compared without its case", () => {
  assert.deepEqual(compareBuild("1.0.0+ABC", "1.0.0+abc", options), 0);
  assert.deepEqual(compareBuild("1.0.0+B", "1.0.0+a", options), 1);
  assert.deepEqual(compareBuild("1.0.0+B", "1.0.0+a"), -1);
  assert.deepEqual(new SemVer("1.0.0+Sha.2", options).compareBuild("1.0.0+sha.1"), 1);
});

test("Relations hold between versions in two cases", () => {
  assert.deepEqual(eq("1.0.0-RC", "1.0.0-rc", options), true);
  assert.deepEqual(neq("1.0.0-RC", "1.0.0-rc", options), false);
  assert.deepEqual(gt("1.0.0-RC", "1.0.0-beta", options), true);
  assert.deepEqual(cmp("1.0.0-RC", "<=", "1.0.0-rc", options), true);
  assert.deepEqual(cmp("1.0.0-RC", "===", "1.0.0-rc", options), false);
});

test("A text keeps the case it was written in", () => {
  assert.deepEqual(valid("1.0.0-RC.1", options), "1.0.0-RC.1");
  assert.deepEqual(new Comparator(">=1.0.0-RC.1", options).value, ">=1.0.0-RC.1");
  assert.deepEqual(new Range("^1.0.0-RC.1", options).range, ">=1.0.0-RC.1 <2.0.0-0");
});

test("A comparator tests a version in another case", () => {
  assert.deepEqual(new Comparator("=1.0.0-RC.1", options).test("1.0.0-rc.1"), true);
  assert.deepEqual(new Comparator("=1.0.0-RC.1").test("1.0.0-rc.1"), false);
  assert.deepEqual(new Comparator(">1.0.0-RC.1", options).test("1.0.0-rc.1"), false);
  assert.deepEqual(new Comparator("<1.0.0-rc", options).test("1.0.0-BETA"), true);
});

test("A range admits a version in another case", () => {
  assert.deepEqual(satisfies("1.0.0-BETA.2", ">=1.0.0-beta.1 <1.0.0", options), true);
  assert.deepEqual(satisfies("1.0.0-BETA.2", ">=1.0.0-beta.1 <1.0.0"), false);
  assert.deepEqual(satisfies("1.0.0-rc.1", "1.0.0-RC.1", options), true);
  assert.deepEqual(satisfies("1.0.0-Alpha", "^1.0.0-beta", options), false);
  assert.deepEqual(satisfies("1.0.0-rc.1", ">=1.0.0-beta !=1.0.0-RC.1", options), false);
  assert.deepEqual(satisfies("1.0.0-rc.2", ">=1.0.0-beta !=1.0.0-RC.1", options), true);
  assert.deepEqual(satisfies("1.0.0-rc.2", "1.0.0-RC.*", options), true);
});

test("The highest and the lowest version are found in any case", () => {
  const versions = ["1.0.0-RC.1", "1.0.0-beta.2", "1.0.0-rc.1"];
  assert.deepEqual(maxSatisfying(versions, ">=1.0.0-alpha", options), "1.0.0-RC.1");
  assert.deepEqual(minSatisfying(versions, ">=1.0.0-alpha", options), "1.0.0-beta.2");
  assert.deepEqual(maxSatisfying(["1.0.0-RC.2", "1.0.0-beta.2"], ">=1.0.0-alpha"), "1.0.0-beta.2");
  assert.deepEqual(newestInChannel(["1.0.0-RC.2", "1.0.0-beta.2"], "1.0.0-rc.1", options), "1.0.0-RC.2");
});

test("A list is sorted without regard to case", () => {
  const list = ["1.0.0-RC.1", "1.0.0-beta.2", "1.0.0-Alpha"];
  assert.deepEqual([...list].sort(compareIgnoreCase), ["1.0.0-Alpha", "1.0.0-beta.2", "1.0.0-RC.1"]);
  assert.deepEqual(sort([...list], { ignoreCase: true }), ["1.0.0-Alpha", "1.0.0-beta.2", "1.0.0-RC.1"]);
  assert.deepEqual(compareIgnoreCase("1.0.0-RC", "1.0.0-rc"), 0);
  assert.throws(() => compareIgnoreCase("=1.0.0", "1.0.0"), { name: "TypeError", message: "Invalid Version: =1.0.0" });
});

test("An increment goes on with an identifier in another case", () => {
  assert.deepEqual(inc("1.0.0-RC.1", "prerelease", options, "rc"), "1.0.0-RC.2");
  assert.deepEqual(inc("1.0.0-RC.1", "prerelease", "rc"), "1.0.0-rc.0");
  assert.deepEqual(inc("1.0.0-Alpha.Beta.1", "prerelease", options, "alpha.beta"), "1.0.0-Alpha.Beta.2");
  assert.deepEqual(inc("1.0.0-RC.1", "prerelease", options, "beta"), "1.0.0-beta.0");
  assert.deepEqual(inc("1.0.0-RC.x", "prerelease", options, "rc"), "1.0.0-RC.0");
  assert.deepEqual(inc("1.0.0-RC.1", "prerelease", options, "rc", 5), "1.0.0-RC.5");
  assert.deepEqual(nextInChannel(["1.0.0-RC.7"], "1.0.0-rc.1", options), "1.0.0-rc.8");
});

test("An identifier that is there in another case exists already", () => {
  assert.throws(() => new SemVer("1.0.0-DEV", { ignoreCase: true }).inc("prerelease", "dev", false), {
    name: "Error",
    message: "invalid increment argument: identifier already exists",
  });
  assert.deepEqual(new SemVer("1.0.0-DEV").inc("prerelease", "dev", false).version, "1.0.0-dev");
});

test("The lowest version of a range is found in any case", () => {
  assert.deepEqual(minVersion(">=1.0.0-beta >=1.0.0-RC", options).version, "1.0.0-RC");
  assert.deepEqual(minVersion(">=1.0.0-beta >=1.0.0-RC").version, "1.0.0-beta");
  assert.deepEqual(minVersion("1.0.0-RC || 1.0.0-beta", options).version, "1.0.0-beta");
  assert.deepEqual(minVersion("1.0.0-RC || 1.0.0-beta").version, "1.0.0-RC");
});

test("A version in another case is not outside a range", () => {
  assert.deepEqual(gtr("1.0.0-rc", "1.0.0-RC", options), false);
  assert.deepEqual(gtr("1.0.0-rc", "1.0.0-RC"), true);
  assert.deepEqual(ltr("1.0.0-beta", "1.0.0-RC", options), true);
  assert.deepEqual(ltr("1.0.0-beta", "1.0.0-RC"), false);
});

test("Ranges that differ in case only meet", () => {
  assert.deepEqual(intersects("<=1.0.0-RC", ">=1.0.0-rc", options), true);
  assert.deepEqual(intersects("<=1.0.0-RC", ">=1.0.0-rc"), false);
  assert.deepEqual(subset("1.0.0-RC", ">=1.0.0-rc", options), true);
  assert.deepEqual(subset("1.0.0-RC", ">=1.0.0-rc"), false);
  assert.deepEqual(subset("1.0.0-RC 1.0.0-rc", "2.0.0", options), false);
});

test("The options for the case and for build metadata hold together", () => {
  const both = { ignoreCase: true, includeBuild: true };
  assert.deepEqual(compare("1.0.0-RC+B", "1.0.0-rc+b", both), 0);
  assert.deepEqual(compare("1.0.0-RC+B", "1.0.0-rc+a", both), 1);
  assert.deepEqual(satisfies("1.0.0+abc", "1.0.0+ABC", both), true);
  assert.deepEqual(satisfies("1.0.0+abc", "1.0.0+ABC", { includeBuild: true }), false);
  assert.deepEqual(minVersion(">=1.0.0+b >=1.0.0+C", both).version, "1.0.0+C");
});
