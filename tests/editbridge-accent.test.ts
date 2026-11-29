// @vitest-environment jsdom
/**
 * Typing beside an accented word keeps the accent. The values are the site's own stored copy (home.nt26.heading and the mission
 * line): the teal "Bible" and the teal italic "meet" are the only styled marks the copy carries. Any other style is dropped.
 */
import { describe, it, expect } from "vitest";
import { sanitizeHtml } from "@/components/cms/EditBridge";

const NT26 = 'Have you read your <span style="color:#1cc3af">Bible</span> today?';
const EM = 'We exist to <em style="color:#1cc3af;font-style:italic">meet</em> Him';

describe("the editor keeps the site's accent marks", () => {
  it("keeps the teal span and the teal italic em exactly", () => {
    expect(sanitizeHtml(NT26)).toBe(NT26);
    expect(sanitizeHtml(NT26 + "!")).toBe(NT26 + "!");
    expect(sanitizeHtml(EM)).toBe(EM);
  });
  it("writes the same accent in its one form however the browser spells it", () => {
    expect(sanitizeHtml('<span style="color: rgb(28, 195, 175);">Bible</span>')).toBe('<span style="color:#1cc3af">Bible</span>');
  });
  it("drops any other style, and anything riding on an accent tag", () => {
    expect(sanitizeHtml('<span style="color:red">Bible</span>')).toBe("Bible");
    expect(sanitizeHtml('<span style="color:#1cc3af;background:url(x)">Bible</span>')).toBe("Bible");
    expect(sanitizeHtml('<em style="color:red">meet</em>')).toBe("<em>meet</em>");
    expect(sanitizeHtml('<span style="color:#1cc3af" onclick="x()">Bible</span>')).toBe('<span style="color:#1cc3af">Bible</span>');
  });
});
