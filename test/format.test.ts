import assert from "node:assert/strict";
import test from "node:test";

const { formatCurrency, formatDate } =
  await import("../src/index.js");

test("formatCurrency renders Indian digit grouping with 2 decimal places", () => {
  assert.equal(formatCurrency(123456), "₹1,23,456.00");
  assert.equal(formatCurrency(500), "₹500.00");
});

test("formatCurrency renders a magnitude, not a signed number", () => {
  assert.equal(
    formatCurrency(-500),
    "₹500.00",
    "direction is conveyed by surrounding UI, not a leading minus sign",
  );
});

test("formatCurrency treats non-finite input as zero rather than throwing or printing NaN", () => {
  assert.equal(formatCurrency(NaN), "₹0.00");
  assert.equal(formatCurrency(undefined), "₹0.00");
  assert.equal(formatCurrency("not a number"), "₹0.00");
});

test("formatDate renders day-first en-IN order", () => {
  // Noon UTC, not midnight, so this assertion holds regardless of which
  // timezone the test runner's machine is in.
  assert.equal(formatDate("2026-01-05T12:00:00.000Z"), "5 Jan 2026");
});

test("formatDate returns an empty string for an invalid date rather than 'Invalid Date'", () => {
  assert.equal(formatDate("not a date"), "");
});
