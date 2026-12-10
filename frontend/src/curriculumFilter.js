// The curriculum filter that campaign links carry, e.g. /dps?curriculum=CBSE.
//
// Like the branch filter, it comes from the link rather than the visitor: a
// campaign for CBSE teachers should only put CBSE openings in front of the
// candidate, in the listing AND in the application form's position dropdown.
// Both read it through here so they cannot disagree.
//
// Openings carry CBSE, CIE or nothing (non-academic roles). A curriculum on the
// link is strict: roles without one are not shown.

export const readCurriculumFilter = (searchParams) =>
  (searchParams.get("curriculum") || "").trim();

// Exact, case-insensitive: ?curriculum=cbse matches "CBSE", not "CBSE-X"
export const matchesCurriculum = (opening, curriculumFilter) =>
  !curriculumFilter ||
  (opening.curriculum || "").toLowerCase() === curriculumFilter.toLowerCase();

export const filterByCurriculum = (openings, curriculumFilter) =>
  curriculumFilter
    ? openings.filter((o) => matchesCurriculum(o, curriculumFilter))
    : openings;
