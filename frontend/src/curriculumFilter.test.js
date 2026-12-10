import { readCurriculumFilter, matchesCurriculum, filterByCurriculum } from "./curriculumFilter";
import { filterByBranch } from "./branchFilter";

const params = (search) => new URLSearchParams(search);

const OPENINGS = [
  { id: 1, position: "TGT - Maths", branch: "DPS Nacharam", curriculum: "CBSE" },
  { id: 2, position: "PRT - English", branch: "DPS Nacharam", curriculum: "CIE" },
  { id: 3, position: "Accountant", branch: "DPS Nacharam", curriculum: null },
  { id: 4, position: "PGT - Physics", branch: "DPS Mahendra Hills", curriculum: "CBSE" },
];

describe("reading the curriculum off a link", () => {
  test("?curriculum=<value> is read and trimmed", () => {
    expect(readCurriculumFilter(params("?curriculum=CBSE"))).toBe("CBSE");
    expect(readCurriculumFilter(params("?curriculum=%20cie%20"))).toBe("cie");
  });

  test("no curriculum on the link means no filter", () => {
    expect(readCurriculumFilter(params(""))).toBe("");
    expect(readCurriculumFilter(params("?branch=nacharam&utm_source=meta"))).toBe("");
  });
});

describe("narrowing the openings", () => {
  test("only the named curriculum survives, ignoring case", () => {
    expect(filterByCurriculum(OPENINGS, "cbse").map((o) => o.id)).toEqual([1, 4]);
    expect(filterByCurriculum(OPENINGS, "CIE").map((o) => o.id)).toEqual([2]);
  });

  test("roles without a curriculum are excluded when one is named", () => {
    expect(matchesCurriculum(OPENINGS[2], "CBSE")).toBe(false);
  });

  test("no curriculum reaches everything", () => {
    expect(filterByCurriculum(OPENINGS, "")).toHaveLength(4);
  });

  test("an unknown curriculum comes back empty, not unfiltered", () => {
    expect(filterByCurriculum(OPENINGS, "IB")).toEqual([]);
  });

  test("combines with the branch filter", () => {
    const reachable = filterByCurriculum(filterByBranch(OPENINGS, "nacharam"), "CBSE");
    expect(reachable.map((o) => o.id)).toEqual([1]);
  });
});
