import assert from "node:assert/strict";
import test from "node:test";
import { isSafeLink } from "./links.ts";

test("keeps links to web pages, email addresses and this site", () => {
  for (const href of ["https://example.com", "HTTP://example.com", "mailto:a@example.com", "/blogs", "#top"]) {
    assert.equal(isSafeLink(href), true, href);
  }
});

test("refuses links that can run code", () => {
  for (const href of [
    "javascript:alert(1)",
    "JavaScript:alert(1)",
    " javascript:alert(1)",
    "java\nscript:alert(1)",
    "javascript&colon;alert(1)",
    "data:text/html,<script>alert(1)</script>",
    "vbscript:msgbox(1)",
  ]) {
    assert.equal(isSafeLink(href), false, href);
  }
});
