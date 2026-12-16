import assert from "node:assert/strict";
import { test } from "node:test";
import { didYouMean, matches, projectResults, skillGroups, terms } from "./serp-data";

const search = (q: string) => {
  const w = terms(q);
  return projectResults.filter((p) => matches(p.search, w)).map((p) => p.name);
};

test("name words are ignored when filtering", () => {
  assert.deepEqual(terms("rishi shah python"), ["python"]);
  assert.deepEqual(terms("Rishabh Shah"), []);
});

test("whole-word match: 'go' does not match 'google' or 'django'", () => {
  const hits = search("go");
  assert.ok(hits.includes("Composur"), "Composur uses Go");
  assert.ok(!hits.includes("CseGraph"), "CseGraph (Django-free) should not match via 'go'");
  // Nothing should match 'go' only because of 'Django' or 'Google Maps'.
  for (const name of hits) {
    const p = projectResults.find((x) => x.name === name)!;
    assert.ok(p.tech.some((t) => t.toLowerCase() === "go"), `${name} should actually list Go`);
  }
});

test("4+ char queries match as a prefix: 'postgres' finds PostgreSQL work", () => {
  const hits = search("postgres");
  assert.ok(hits.length > 0);
  assert.ok(hits.includes("Cerevia"));
});

test("pinned projects come first", () => {
  assert.equal(projectResults[0].slug, "csegraph");
  assert.equal(projectResults[1].slug, "devcode");
});

test("skill usage counts are computed from project/role stacks", () => {
  const all = skillGroups.flatMap((g) => g.items);
  const python = all.find((s) => s.name === "Python");
  assert.ok(python && python.uses >= 3, "Python should be used in several projects");
  const sql = all.find((s) => s.name === "SQL");
  assert.equal(sql?.uses, 0, "SQL is a concept, not listed in any stack");
});

test("did-you-mean suggests the closest known term", () => {
  assert.equal(didYouMean("pyton"), "python");
  assert.equal(didYouMean("postgres"), "postgresql");
  assert.equal(didYouMean("xyzzy"), null);
});
