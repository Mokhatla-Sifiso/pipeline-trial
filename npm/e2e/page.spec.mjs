import { expect, test } from "@playwright/test";
import path from "node:path";
import { pathToFileURL } from "node:url";

test("the built page shows its heading", async ({ page }) => {
  await page.goto(pathToFileURL(path.resolve(".next/index.html")).href);
  await expect(page.getByRole("heading")).toHaveText("Another heading");
});
