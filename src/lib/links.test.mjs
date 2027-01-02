import assert from "node:assert/strict";
import test from "node:test";
import { isSafeLink, linkTarget } from "./links.ts";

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

test("opens other websites in a new tab", () => {
  for (const href of ["https://example.com", "HTTP://example.com", "https://first.kumarsomesh.com", "https://kumarsomesh.com.example.com"]) {
    assert.equal(linkTarget(href), "_blank", href);
  }
});

test("opens this site, email addresses and places on the page in the same tab", () => {
  for (const href of ["/blogs", "#top", "mailto:a@example.com", "https://kumarsomesh.com", "https://www.kumarsomesh.com/blogs"]) {
    assert.equal(linkTarget(href), undefined, href);
  }
});
