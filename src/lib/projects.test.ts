import { describe, it, expect } from "vitest";
import { sortByDateDesc, getPrevNext, type ProjectLike } from "./projects";

const proj = (slug: string, dateStr: string): ProjectLike => ({
  slug,
  data: { date: new Date(dateStr) },
});

describe("sortByDateDesc", () => {
  it("returns projects newest-first", () => {
    const input = [proj("a", "2026-01-15"), proj("b", "2026-03-01"), proj("c", "2025-12-01")];
    const out = sortByDateDesc(input);
    expect(out.map((p) => p.slug)).toEqual(["b", "a", "c"]);
  });

  it("does not mutate the input array", () => {
    const input = [proj("a", "2026-01-15"), proj("b", "2026-03-01")];
    const snapshot = input.map((p) => p.slug);
    sortByDateDesc(input);
    expect(input.map((p) => p.slug)).toEqual(snapshot);
  });
});

describe("getPrevNext", () => {
  const sorted = [
    proj("newest", "2026-03-01"),
    proj("middle", "2026-02-01"),
    proj("oldest", "2026-01-01"),
  ];

  it("returns null prev for the newest project", () => {
    const { prev, next } = getPrevNext(sorted, "newest");
    expect(prev).toBeNull();
    expect(next?.slug).toBe("middle");
  });

  it("returns both for a middle project", () => {
    const { prev, next } = getPrevNext(sorted, "middle");
    expect(prev?.slug).toBe("newest");
    expect(next?.slug).toBe("oldest");
  });

  it("returns null next for the oldest project", () => {
    const { prev, next } = getPrevNext(sorted, "oldest");
    expect(prev?.slug).toBe("middle");
    expect(next).toBeNull();
  });

  it("returns both null when slug is unknown", () => {
    const { prev, next } = getPrevNext(sorted, "missing");
    expect(prev).toBeNull();
    expect(next).toBeNull();
  });
});
