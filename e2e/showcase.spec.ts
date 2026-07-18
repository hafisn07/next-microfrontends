import { expect, test } from "@playwright/test";

test("host zone renders", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
});

test("Multi-Zones: /store is served by the store app under the host domain", async ({ page }) => {
  await page.goto("/store");
  await expect(page.getByText("Nebula Lamp")).toBeVisible();
});

test("Multi-Zones: deep zone route works (subtree rewrite)", async ({ page }) => {
  await page.goto("/store/nebula-lamp");
  await expect(page.getByText("paints your ceiling")).toBeVisible();
});

test("remote component: host embeds a server-fetched fragment from the store", async ({ page }) => {
  await page.goto("/remote-demo");
  await expect(page.getByText("Rendered by the store zone")).toBeVisible();
});

test("remote component: the iframe widget hydrates and is interactive", async ({ page }) => {
  await page.goto("/remote-demo");
  const widget = page.frameLocator('iframe[title="Store widget"]');
  await widget.getByRole("button", { name: "increment" }).click();
  await expect(widget.getByText("1")).toBeVisible();
});
