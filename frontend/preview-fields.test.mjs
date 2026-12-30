import test from "node:test";
import assert from "node:assert/strict";
import { previewFields } from "./src/lib/preview-fields.ts";

const fields = ["course", "level", "term"];
test("preview uses credential order and ignores obsolete selections", () => {
  const choice = new Set(["term", "retired", "course"]);
  const draft = previewFields(fields, choice);
  assert.deepEqual(draft, { visible: ["course", "term"], hidden: ["level"] });
  assert.equal(choice.size, 3);
  console.log("Included:", draft.visible.join(", "), "| Omitted:", draft.hidden.join(", "));
});

test("clear, select all and empty credential", () => {
  assert.deepEqual(previewFields(fields, new Set()), { visible: [], hidden: fields });
  assert.deepEqual(previewFields(fields, new Set(fields)), { visible: fields, hidden: [] });
  assert.deepEqual(previewFields([], new Set(fields)), { visible: [], hidden: [] });
});
