import { expect, test } from "@playwright/test";

test.use({ timezoneId: "Asia/Tokyo" });

test("通常日は既存の解析演出から結果と再試行へ進める", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-03-13T03:00:00Z"));
  await page.addInitScript(() => { Math.random = () => 0.25; });
  await page.goto("/pi-message");
  await page.getByRole("textbox", { name: "メッセージ" }).fill("ありがとう");
  await page.getByRole("button", { name: "πで伝える" }).click();
  await expect(page.getByRole("heading", { name: "割り切れないため処理に時間がかかっています" })).toBeVisible();
  await expect(page.getByText("今日はπの日です")).toHaveCount(0);
  await expect(page.getByText("今日はτの日です")).toHaveCount(0);
  await expect(page.getByRole("region", { name: "メッセージ結果" })).toBeVisible();
  await page.getByRole("button", { name: "別のメッセージを試す" }).click();
  await expect(page.getByRole("textbox", { name: "メッセージ" })).toHaveValue("");
});

test("別の解析演出を選ぶと異なるメッセージが表示される", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-03-13T03:00:00Z"));
  await page.addInitScript(() => { Math.random = () => 0.75; });
  await page.goto("/pi-message");
  await page.getByRole("textbox", { name: "メッセージ" }).fill("ありがとう");
  await page.getByRole("button", { name: "πで伝える" }).click();
  await expect(page.getByRole("heading", { name: "πの続きを探しています" })).toBeVisible();
  await expect(page.getByRole("region", { name: "メッセージ結果" })).toBeVisible();
});

for (const day of ["2026-03-14", "2026-07-22"]) {
  test(`${day}はπの日のメッセージを表示する`, async ({ page }) => {
    await page.clock.setFixedTime(new Date(`${day}T03:00:00Z`));
    await page.goto("/pi-message");
    await page.getByRole("textbox", { name: "メッセージ" }).fill("ありがとう");
    await page.getByRole("button", { name: "πで伝える" }).click();
    await expect(page.getByText("今日はπの日です")).toBeVisible();
    await expect(page.getByText("今日はτの日です")).toHaveCount(0);
  });
}

test("6月28日はτの日のメッセージを表示する", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-06-28T03:00:00Z"));
  await page.goto("/pi-message");
  await page.getByRole("textbox", { name: "メッセージ" }).fill("ありがとう");
  await page.getByRole("button", { name: "πで伝える" }).click();
  await expect(page.getByText("今日はτの日です")).toBeVisible();
  await expect(page.getByText("今日はπの日です")).toHaveCount(0);
});

test("共有先では記念日でも解析演出を表示せず結果を見る", async ({ page }) => {
  await page.clock.setFixedTime(new Date("2026-03-14T03:00:00Z"));
  await page.goto("/pi-message/shared#result=2");
  await expect(page.getByRole("region", { name: "メッセージ結果" })).toBeVisible();
  await expect(page.getByText("今日はπの日です")).toHaveCount(0);
  await expect(page.getByRole("heading", { name: "πの続きを探しています" })).toHaveCount(0);
});
