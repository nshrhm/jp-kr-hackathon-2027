import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";

// Load the same plain script used by the browser, including when opened as a file.
const source = readFileSync(new URL("../templates/pwa/data.js", import.meta.url), "utf8");
const { places, tripTimes } = runInNewContext(source + "\n;({ places, tripTimes })");
const expectedTotals = [26, 39, 44];
assert.equal(places.length, expectedTotals.length);
for (const [index, place] of places.entries()) {
  for (const meeting of [30, 45, 60]) {
    for (const buffer of [0, 5, 10]) {
      const result = tripTimes(place, meeting, buffer);
      assert.equal(result.total, expectedTotals[index]);
      assert.equal(result.untilMeeting, meeting - expectedTotals[index]);
      assert.equal(result.untilTarget, meeting - buffer - expectedTotals[index]);
    }
  }
}
const market = places[1];
assert.equal(tripTimes(market, 44, 5).untilTarget, 0);
assert.equal(tripTimes(market, 39, 5).untilMeeting, 0);
console.log("Harbor walk: all 27 combinations and both exact return times passed.");
