import { readFileSync } from "node:fs";
import { runInNewContext } from "node:vm";
import { expect, it } from "vitest";
import { routes } from "../src/app/constants/routes";

const code = readFileSync("deployment/cloudfront-redirects.js", "utf8");
const { redirects, handler } = runInNewContext(
  code + ";({redirects,handler})",
) as {
  redirects: Record<string, string>;
  handler: (event: { request: object }) => unknown;
};
it("redirects legacy pages once to a canonical destination in the original language", () => {
  expect(Object.keys(redirects)).toHaveLength(20);
  for (const [path, destination] of Object.entries(redirects)) {
    if (!path.endsWith(".xml")) {
      const lang = path.startsWith("/en/") ? "en" : "it";
      expect(Object.values(routes).map((pair) => pair[lang])).toContain(
        destination,
      );
    }
    expect(redirects[destination]).toBeUndefined();
    for (const uri of [path, path + "/"]) {
      const request = {
        uri,
        method: "GET",
        querystring: {
          a: {
            value: "a%20b",
            multiValue: [{ value: "a%20b" }, { value: "2" }],
          },
        },
      };
      expect(handler({ request })).toMatchObject({
        statusCode: 301,
        headers: { location: { value: destination + "?a=a%20b&a=2" } },
      });
    }
  }
});
it("passes through unmapped paths and submissions", () => {
  for (const uri of [
    "/",
    "/privacy-policy-2/",
    "/en/privacy-policy/",
    "/api/inquiry",
    "/unknown",
    "/prodotti/",
  ]) {
    const request = { uri, method: uri === "/prodotti/" ? "POST" : "GET" };
    expect(handler({ request })).toBe(request);
  }
});
