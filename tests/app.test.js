const test = require("node:test");
const assert = require("node:assert");
const { getGreeting } = require("../site/app.js");

test("вранці", () => {
  assert.strictEqual(getGreeting(5), "Доброго ранку!");
  assert.strictEqual(getGreeting(11), "Доброго ранку!");
});

test("вдень", () => {
  assert.strictEqual(getGreeting(12), "Доброго дня!");
  assert.strictEqual(getGreeting(17), "Доброго дня!");
});

test("ввечері", () => {
  assert.strictEqual(getGreeting(18), "Доброго вечора!");
  assert.strictEqual(getGreeting(22), "Доброго вечора!");
});

test("вночі", () => {
  assert.strictEqual(getGreeting(23), "Доброї ночі!");
  assert.strictEqual(getGreeting(0), "Доброї ночі!");
  assert.strictEqual(getGreeting(4), "Доброї ночі!");
});
