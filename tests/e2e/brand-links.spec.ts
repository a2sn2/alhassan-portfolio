import { test, expect } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import fs from "node:fs";
import path from "node:path";
import { createHash } from "node:crypto";
import sharp from "sharp";

test("all 32 approved original marks are served intact without active SVG content", async ({ request }) => {
  const manifest = JSON.parse(fs.readFileSync(path.join(process.cwd(), "docs/brand-assets/manifest.json"), "utf8"));
  expect(manifest.assets).toHaveLength(32);
  for (const asset of manifest.assets) {
    const response = await request.get(`/${asset.file.replace(/^public\//, "")}`);
    expect(response.status(), asset.id).toBe(200);
    expect(response.headers()["content-type"], asset.id).toMatch(/^image\//);
    const body = await response.body();
    expect(createHash("sha256").update(body).digest("hex"), asset.id).toBe(asset.sha256);
    if (asset.file.endsWith(".svg")) expect(body.toString("utf8"), asset.id).not.toMatch(/<(?:script|foreignObject)\b|\bon\w+\s*=|javascript:/i);
  }
  const derivatives = JSON.parse(fs.readFileSync(path.join(process.cwd(), "docs/brand-assets/transparent-derivatives.json"), "utf8"));
  expect(derivatives.assets).toHaveLength(12);
  for (const asset of derivatives.assets) {
    const response = await request.get(`/${asset.file.replace(/^public\//, "")}`);
    expect(response.status(), asset.id).toBe(200);
    const body = await response.body();
    expect(createHash("sha256").update(body).digest("hex"), asset.id).toBe(asset.sha256);
    const stats = await sharp(body).ensureAlpha().stats();
    expect(stats.channels[3].min, `${asset.id} has a transparent canvas`).toBe(0);
    expect(stats.channels[3].max, `${asset.id} retains visible ink`).toBe(255);
  }
});

for (const locale of ["en", "ar", "de"] as const) {
  const prefix = locale === "en" ? "" : `/${locale}`;

  test(`${locale}: AHD and Jaib retain separate links and an explicit ownership relationship`, async ({ page }) => {
    await page.goto(`${prefix}/experience#ahd-financial-deputy`);
    const group = page.locator('[role="tabpanel"]:visible [data-brand-group="ahd-jaib"]');
    await expect(group).toBeVisible();
    await expect(group.locator('[data-brand="ahd"]')).toHaveAttribute("href", "https://www.ahdfinancial.com/");
    await expect(group.locator('[data-brand="jaib"]')).toHaveAttribute("href", "https://e-jaib.com/ar/aboutUs");
    await expect(group).toHaveAccessibleName(new RegExp(locale === "ar" ? "جيب مملوكة" : locale === "de" ? "Jaib ist ein Produkt von AHD" : "Jaib is owned by AHD"));
    await expect(page.locator('button a[data-brand], a a[data-brand]')).toHaveCount(0);
    await page.goto(`${prefix}/experience#glory-civilization-schools`);
    await expect(page.locator('[role="tabpanel"]:visible [data-brand="schools"]')).toHaveAttribute("href", "https://www.facebook.com/majdalhadaraschools");
  });

  test(`${locale}: approved CV destinations, keyboard labels, and credential documents remain accessible`, async ({ page }) => {
    await page.goto(`${prefix}/capabilities`);
    await expect(page.locator('main [data-brand="stc"]')).toHaveAttribute("href", "https://www.facebook.com/sanaa.stc");
    await expect(page.locator('main [data-brand="nastatee"]')).toHaveAttribute("href", "https://www.facebook.com/WeC7n");
    await expect(page.locator('main [data-brand="aiapproach"]')).toHaveAttribute("href", "https://aiapproachclub.com/");
    await expect(page.locator('main [data-brand="comptia"]')).toHaveCount(1);
    await expect(page.locator('section[aria-labelledby="heading-memberships"] a[data-brand]')).toHaveCount(5);
    expect(await page.locator('main a[href*="certifications/"][href$="certificate.pdf"]').count()).toBeGreaterThan(0);
    const python = page.locator('main [data-brand="python"]').first();
    await python.focus();
    await expect(python).toBeFocused();
    await expect(python).toHaveAttribute("data-tooltip-open", "");
    await expect.poll(() => python.evaluate((link) => getComputedStyle(link, "::after").content)).toContain("Python");
    await expect(python).toHaveAccessibleName(/Python/);
    const result = await new AxeBuilder({ page }).include("main").analyze();
    expect(result.violations).toEqual([]);
  });

  test(`${locale}: project tools match the project and social marks open the owner's accounts`, async ({ page }) => {
    await page.goto(`${prefix}/projects/foundationkit-dotnet`);
    await expect(page.locator('main [data-brand="dotnet"]')).toHaveAttribute("href", "https://dotnet.microsoft.com/");
    await expect(page.locator('main [data-brand="python"]')).toHaveCount(0);
    await page.goto(`${prefix}/contact`);
    await expect(page.locator('main [data-brand="github"]')).toHaveAttribute("href", "https://github.com/a2sn2");
    await expect(page.locator('main [data-brand="linkedin"]')).toHaveAttribute("href", "https://www.linkedin.com/in/a2sn4");
    await expect(page.locator('main [data-brand="instagram"]')).toHaveAttribute("href", "https://www.instagram.com/a2s.n4");
    await expect(page.locator('footer a')).toHaveCount(0);
    await expect(page.locator('footer')).toContainText('2026');
    await expect(page.locator('header button[class*="searchTrigger"]')).toHaveCount(0);
    for (const link of await page.locator('a[data-brand]').all()) {
      await expect(link).toHaveAttribute("target", "_blank");
      await expect(link).toHaveAttribute("rel", "noopener noreferrer");
    }
  });
}
