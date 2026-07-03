import { describe, expect, it } from "vitest";

import {
  buildSearchHref,
  getSkipOffset,
  getTotalPages,
  parseSearchParams,
} from "./search-params";

describe("parseSearchParams", () => {
  it("applies defaults when params are missing", () => {
    expect(parseSearchParams({})).toEqual({
      limit: 5,
      page: 1,
    });
  });

  it("parses limit, page, q, and category", () => {
    expect(
      parseSearchParams({
        limit: "10",
        page: "2",
        q: "phone",
        category: "laptops",
      }),
    ).toEqual({
      limit: 10,
      page: 2,
      q: "phone",
      category: "laptops",
    });
  });

  it("uses the first value when a param is an array", () => {
    expect(parseSearchParams({ limit: ["10", "20"] })).toEqual({
      limit: 10,
      page: 1,
    });
  });

  it("falls back to defaults for invalid values", () => {
    expect(parseSearchParams({ limit: "0", page: "-1" })).toEqual({
      limit: 5,
      page: 1,
    });
  });
});

describe("getSkipOffset", () => {
  it("returns 0 for the first page", () => {
    expect(getSkipOffset({ limit: 5, page: 1 })).toBe(0);
  });

  it("calculates skip from page and limit", () => {
    expect(getSkipOffset({ limit: 5, page: 3 })).toBe(10);
  });
});

describe("buildSearchHref", () => {
  it("returns the base path when only defaults are used", () => {
    expect(buildSearchHref("/products", { limit: 5, page: 1 }, 1)).toBe(
      "/products",
    );
  });

  it("builds a href with filters and page", () => {
    expect(
      buildSearchHref(
        "/products",
        { limit: 10, page: 1, q: "phone", category: "laptops" },
        2,
      ),
    ).toBe("/products?limit=10&page=2&q=phone&category=laptops");
  });
});

describe("getTotalPages", () => {
  it("returns at least one page", () => {
    expect(getTotalPages(0, 5)).toBe(1);
  });

  it("calculates total pages from total and limit", () => {
    expect(getTotalPages(12, 5)).toBe(3);
  });
});
