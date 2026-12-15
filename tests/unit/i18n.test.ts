import { describe, it, expect } from "vitest";
import { te } from "@/i18n/te";
import { en } from "@/i18n/en";
import {
  getLocaleFromPath,
  localizePath,
  switchLocalePath,
} from "@/i18n/config";

describe("Bilingual i18n Configuration", () => {
  it("has identical top-level and nested keys in te and en dictionaries", () => {
    expect(Object.keys(en).sort()).toEqual(Object.keys(te).sort());
    expect(Object.keys(en.nav).sort()).toEqual(Object.keys(te.nav).sort());
    expect(Object.keys(en.header).sort()).toEqual(Object.keys(te.header).sort());
    expect(Object.keys(en.footer).sort()).toEqual(Object.keys(te.footer).sort());
    expect(Object.keys(en.donate).sort()).toEqual(Object.keys(te.donate).sort());
    expect(Object.keys(en.pages).sort()).toEqual(Object.keys(te.pages).sort());
  });

  it("detects locale from pathname", () => {
    expect(getLocaleFromPath("/")).toBe("te");
    expect(getLocaleFromPath("/donate")).toBe("te");
    expect(getLocaleFromPath("/en")).toBe("en");
    expect(getLocaleFromPath("/en/")).toBe("en");
    expect(getLocaleFromPath("/en/donate")).toBe("en");
  });

  it("localizes and switches paths between te and en", () => {
    expect(localizePath("/donate", "en")).toBe("/en/donate");
    expect(localizePath("/", "en")).toBe("/en");
    expect(localizePath("/en/donate", "te")).toBe("/donate");
    expect(switchLocalePath("/about", "en")).toBe("/en/about");
    expect(switchLocalePath("/en/about", "te")).toBe("/about");
  });
});
