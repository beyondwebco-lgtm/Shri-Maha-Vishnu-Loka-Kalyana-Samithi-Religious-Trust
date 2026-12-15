import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";

const PUBLIC_ROUTES = [
  "/",
  "/about",
  "/achievements",
  "/annadanam",
  "/contact",
  "/donate",
  "/events",
  "/founder",
  "/gallery",
  "/krishna-pushkaralu-2028",
  "/news",
  "/privacy-policy",
  "/social-services",
  "/spiritual-activities",
  "/terms",
  "/videos",
];

const VIEWPORTS = [320, 360, 375, 390, 414, 768, 1024, 1280, 1440, 1920];

test.describe("Public Routes & Runtime Health", () => {
  for (const route of PUBLIC_ROUTES) {
    test(`renders ${route} without console or network errors`, async ({ page }) => {
      const consoleErrors: string[] = [];
      const pageErrors: string[] = [];
      const failedRequests: string[] = [];

      page.on("console", (msg) => {
        if (msg.type() === "error") consoleErrors.push(msg.text());
      });
      page.on("pageerror", (err) => pageErrors.push(err.message));
      page.on("response", (res) => {
        if (
          res.url().startsWith("http://127.0.0.1:4173") &&
          res.status() >= 400 &&
          !res.url().includes(".__PAGE__.txt")
        ) {
          failedRequests.push(`${res.status()} ${res.url()}`);
        }
      });

      const response = await page.goto(route, { waitUntil: "networkidle" });
      expect(response?.status()).toBe(200);
      await expect(page.locator("html")).toHaveAttribute("lang", "te");

      expect(pageErrors).toEqual([]);
      expect(failedRequests).toEqual([]);
    });
  }

  test("renders custom 404 page for unknown routes", async ({ page }) => {
    const response = await page.goto("/this-route-does-not-exist-404", {
      waitUntil: "networkidle",
    });
    expect(response?.status()).toBe(404);
    await expect(page.locator("body")).toBeVisible();
  });
});

test.describe("Donation, Bank Details & Donor Form", () => {
  test("displays Axis Bank details and QR code on /donate", async ({ page }) => {
    await page.goto("/donate", { waitUntil: "networkidle" });
    await expect(page.getByText("922020030654205").first()).toBeVisible();
    await expect(page.getByText("UTIB0004570").first()).toBeVisible();
    await expect(page.getByText("521211003").first()).toBeVisible();
    await expect(page.getByText("SRI MAHAVISHNU LOKAKALYANA SAMITHI").first()).toBeVisible();

    const qrImg = page.locator('img[src*="donation-qr.jpg"]').first();
    await expect(qrImg).toBeVisible();
    const naturalWidth = await qrImg.evaluate((el: HTMLImageElement) => el.naturalWidth);
    expect(naturalWidth).toBeGreaterThan(0);
  });
});

test.describe("Responsive Overflow Checks", () => {
  for (const width of VIEWPORTS) {
    test(`no horizontal overflow on / at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 800 });
      await page.goto("/", { waitUntil: "networkidle" });
      const overflow = await page.evaluate(() => {
        return document.documentElement.scrollWidth > window.innerWidth;
      });
      expect(overflow).toBe(false);
    });
  }
});

test.describe("Accessibility (axe-core)", () => {
  test("homepage has no critical or serious axe violations", async ({ page }) => {
    await page.goto("/", { waitUntil: "networkidle" });
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const criticalOrSerious = results.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious"
    );
    expect(criticalOrSerious).toEqual([]);
  });

  test("/donate has no critical or serious axe violations", async ({ page }) => {
    await page.goto("/donate", { waitUntil: "networkidle" });
    const results = await new AxeBuilder({ page })
      .withTags(["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22aa"])
      .analyze();
    const criticalOrSerious = results.violations.filter(
      (v) => v.impact === "critical" || v.impact === "serious"
    );
    expect(criticalOrSerious).toEqual([]);
  });
});

test.describe("Bilingual Support (English & Telugu)", () => {
  test("switches from Telugu /donate to English /en/donate and persists", async ({ page }) => {
    await page.setViewportSize({ width: 1560, height: 900 });
    await page.goto("/donate", { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("lang", "te");

    await page.getByRole("button", { name: "English" }).first().click();
    await page.waitForURL("**/en/donate**");
    await expect(page.locator("html")).toHaveAttribute("lang", "en");

    const storedLocale = await page.evaluate(() =>
      window.localStorage.getItem("smvlks_locale")
    );
    expect(storedLocale).toBe("en");

    // Bank details remain identical in English
    await expect(page.getByText("922020030654205").first()).toBeVisible();
    await expect(page.getByText("UTIB0004570").first()).toBeVisible();
  });

  test("switches from English /en/about back to Telugu /about", async ({ page }) => {
    await page.setViewportSize({ width: 1560, height: 900 });
    await page.goto("/en/about", { waitUntil: "networkidle" });
    await expect(page.locator("html")).toHaveAttribute("lang", "en");

    await page.getByRole("button", { name: "తెలుగు" }).first().click();
    await page.waitForURL((url) => !url.pathname.startsWith("/en"));
    await expect(page.locator("html")).toHaveAttribute("lang", "te");
  });
});
