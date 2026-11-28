import { expect, test } from "@playwright/test";

test("近似値とπとの差を比較し、背景を確認できる", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "πの近似値図鑑" }).click();
  await expect(page.getByRole("heading", { name: "πの近似値図鑑" })).toBeVisible();
  const list = page.getByRole("list", { name: "πの近似値" });
  await expect(list).toContainText("3.14");
  await expect(list).toContainText("22 / 7");
  await expect(list).toContainText("355 / 113");
  await expect(list).toContainText("0.00159265");
  await expect(list).toContainText("0.00126449");
  await expect(list).toContainText("0.000000267");
  await page.getByRole("button", { name: "22 / 7 の詳細を見る" }).click();
  await expect(page.getByText("アルキメデス", { exact: false })).toBeVisible();
  await page.getByRole("button", { name: "355 / 113 の詳細を見る" }).click();
  await expect(page.getByText("祖沖之", { exact: false })).toBeVisible();
});

test("精度順に並び替えて近い値から確認できる", async ({ page }) => {
  await page.goto("/");
  await page.getByRole("link", { name: "πの近似値図鑑" }).click();
  await page.getByLabel("並び替え").selectOption({ label: "精度順" });
  const items = page.getByRole("list", { name: "πの近似値" }).getByRole("listitem");
  await expect(items.nth(0)).toContainText("355 / 113");
  await expect(items.nth(1)).toContainText("22 / 7");
  await expect(items.nth(2)).toContainText("3.14");
});
