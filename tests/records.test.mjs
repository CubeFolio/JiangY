import assert from "node:assert/strict";
import fs from "node:fs";
import test from "node:test";
import {
  analyzeAttempts,
  annotateBreakthroughs,
  computeBestsBySource,
  computeCityVisits,
  extractRecordMedals,
  formatCentis,
  getEventTiers,
  summarizeMedals,
} from "../src/lib/records.mjs";

const data = JSON.parse(fs.readFileSync(new URL("../public/jiangy-results.json", import.meta.url), "utf8"));

test("formats centiseconds cleanly", () => {
  assert.equal(formatCentis(-1), "DNF");
  assert.equal(formatCentis(-2), "DNS");
  assert.equal(formatCentis(0), "—");
  assert.equal(formatCentis(6797), "1:07.97");
  assert.equal(formatCentis(650), "6.50s");
});

test("keeps all 7 governing systems strictly separated for JiangY", () => {
  const { records } = annotateBreakthroughs(data.records);
  const bySource = computeBestsBySource(records);
  for (const required of ["WCA", "CCS", "CCA", "中匈赛", "SSL", "地方赛", "线上赛"]) {
    assert.ok(bySource.some((g) => g.source === required), `Missing source ${required}`);
  }
  const wca = bySource.find((g) => g.source === "WCA");
  const ccs = bySource.find((g) => g.source === "CCS");
  const cca = bySource.find((g) => g.source === "CCA");
  assert.equal(wca.bests.find((b) => b.event === "333").bestAverage, 650);
  assert.equal(ccs.bests.find((b) => b.event === "333").bestAverage, 631);
  assert.equal(cca.bests.find((b) => b.event === "333").bestAverage, 631);
  assert.ok(data.onecube?.competitions?.length >= 9);
  assert.ok(data.cca?.calendar?.refreshedMonth);
  assert.ok(computeCityVisits(records).length >= 10);
  assert.ok(getEventTiers("333").length >= 5);
});

test("counts JiangY medals strictly across WCA, CCA, and OneCube podiums", () => {
  assert.equal(extractRecordMedals({ round: "初赛", position: 1, best: 700 }).length, 0);
  assert.equal(extractRecordMedals({ round: "复赛", position: 1, best: 700 }).length, 0);
  const m = summarizeMedals(data.records);
  assert.equal(m.openCount, 22);
  assert.equal(m.groupCount, 1);
});

test("analyzes Ao5 dropped solves including DNF", () => {
  const info = analyzeAttempts({ attempts: [-1, 336, 326, 345, 267], average: 336 });
  assert.equal(info.format, "Ao5");
  assert.equal(info.fastestIndex, 4);
  assert.equal(info.slowestIndex, 0);
});
