import assert from "node:assert/strict";
import { readFileSync } from "node:fs";
import { createHash } from "node:crypto";
import test from "node:test";
import { validateValues } from "../implementation/web/index.ts";

test("custom validation sees an immutable complete set without disabled values", () => {
  const fields = [
    { name: "first", label: "First", validate(value: string, values: Readonly<Record<string, string>>) {
      assert.equal(value, "example");
      assert.deepEqual(values, { first: "example", second: "other" });
      assert.ok(Object.isFrozen(values));
      return values.second === "other" ? null : "Different";
    } },
    { name: "second", label: "Second" },
    { name: "private", label: "Private", disabled: true },
  ];
  assert.equal(validateValues(fields, { first: "example", second: "other", private: "excluded" }).valid, true);
});

test("validation gives required and format errors before custom validation", () => {
  let called = 0;
  const fields = [{ name: "email", label: "Email", type: "email" as const, required: true,
    validate() { called++; return null; } }];
  assert.equal(validateValues(fields, { email: "" }).valid, false);
  assert.equal(validateValues(fields, { email: "wrong" }).valid, false);
  assert.equal(called, 0);
  assert.equal(validateValues(fields, { email: "example@example.test" }).valid, true);
  assert.equal(called, 1);
});

test("bundled renderer and retained source lock match their assessed digests", () => {
  const proof = JSON.parse(readFileSync(new URL("fixtures/vendor-proof.json", import.meta.url), "utf8"));
  const hash = (path: string) => createHash("sha256").update(readFileSync(new URL(path, import.meta.url))).digest("hex");
  assert.equal(hash("../implementation/web/form.mjs"), proof.bundleDigest);
  assert.equal(hash("fixtures/form-source.lock.json"), proof.sourceLockDigest);
  const inputs = JSON.parse(readFileSync(new URL("fixtures/vendor-inputs.json", import.meta.url), "utf8"));
  assert.equal(inputs.length, proof.compiledInputs);
  assert.ok(inputs.some((entry: any) => entry.package === "react" && entry.version === "19.2.4"));
  assert.ok(inputs.some((entry: any) => entry.package === "react-dom" && entry.version === "19.2.4"));
  assert.equal(new Set(inputs.map((entry: any) => entry.package)).size, proof.packages);
});
