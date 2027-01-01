const test = require("node:test");
const assert = require("node:assert");
const { checkApplication, nextFollowUp, isDue, sorted } = require("../js/followup.js");

const first = { company: "Example Ltd", role: "Tester", status: "Applied", lastNews: "2027-01-01" };

test("due after seven days, not after six", () => {
  assert.strictEqual(isDue(first, "2027-01-07"), false);
  assert.strictEqual(isDue(first, "2027-01-08"), true);
});

test("a follow-up moves the next date", () => {
  assert.strictEqual(nextFollowUp({ ...first, lastNews: "2027-01-08" }), "2027-01-15");
});

test("an offer or a rejection is never due", () => {
  for (const status of ["Offer", "Rejected"]) assert.strictEqual(isDue({ ...first, status }, "2027-12-31"), false);
});

test("the oldest comes first and closed ones come last", () => {
  const closed = { ...first, company: "Closed", status: "Rejected" };
  const later = { ...first, company: "Later", lastNews: "2027-01-05" };
  assert.deepStrictEqual(sorted([closed, later, first]).map((a) => a.company), ["Example Ltd", "Later", "Closed"]);
});

test("a future date and the same role are refused", () => {
  assert.strictEqual(checkApplication({ ...first, lastNews: "2027-01-03" }, [], "2027-01-02"), "Enter a date that is not in the future.");
  assert.strictEqual(checkApplication({ ...first, role: "tester" }, [first], "2027-01-02"), "This role at this company is already in the list.");
});
