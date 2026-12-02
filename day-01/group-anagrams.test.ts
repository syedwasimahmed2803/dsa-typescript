import { describe, expect, it } from "vitest";
import { groupAnagrams } from "./group-anagrams";

// Groups and their contents may come back in any order, so sort before comparing.
const normalise = (groups: string[][]) =>
  groups.map((g) => [...g].sort()).sort((a, b) => a.join().localeCompare(b.join()));

describe("groupAnagrams", () => {
  it("groups the example", () => {
    expect(normalise(groupAnagrams(["eat", "tea", "tan", "ate", "nat", "bat"]))).toEqual(
      normalise([["eat", "tea", "ate"], ["tan", "nat"], ["bat"]]),
    );
  });
  it("handles a single empty string", () => {
    expect(groupAnagrams([""])).toEqual([[""]]);
  });
  it("handles a single word", () => {
    expect(groupAnagrams(["a"])).toEqual([["a"]]);
  });
});
