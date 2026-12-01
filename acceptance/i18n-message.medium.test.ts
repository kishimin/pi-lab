import { expect, test } from "@playwright/test";

test("英語へ切り替えて入力エラーとメッセージ結果を確認できる", async ({ page }) => {
  await page.addInitScript(() => { Math.random = () => 0.5; });
  await page.goto("/");
  await page.getByRole("button", { name: "English" }).click();
  await page.getByRole("link", { name: "Say it with π" }).click();
  await expect(page.getByRole("heading", { name: "Say it with π" })).toBeVisible();
  await page.getByRole("button", { name: "Send with π" }).click();
  await expect(page.getByText("Please enter a message.")).toBeVisible();
  await page.getByRole("textbox", { name: "Message" }).fill("Thank you");
  await page.getByRole("button", { name: "Send with π" }).click();
  const result = page.getByRole("region", { name: "Message result" });
  await expect(result.getByRole("heading", { name: "It did not get through using π." })).toBeVisible();
  await expect(result.getByRole("button", { name: "Copy share link" })).toBeVisible();
  await result.getByRole("button", { name: "Try another message" }).click();
  await expect(page.getByRole("textbox", { name: "Message" })).toHaveValue("");
  await page.getByRole("button", { name: "日本語" }).click();
  await expect(page.getByRole("textbox", { name: "メッセージ" })).toBeVisible();
});

test("共有結果とプライバシーポリシーを選択した言語で読める", async ({ page }) => {
  await page.goto("/pi-message/shared#result=2");
  await page.getByRole("button", { name: "English" }).click();
  await expect(page.getByRole("region", { name: "Message result" }).getByRole("heading", { name: "It did not get through using π." })).toBeVisible();
  await page.getByRole("link", { name: "Privacy Policy" }).click();
  await expect(page.getByRole("heading", { name: "Privacy Policy" })).toBeVisible();
  await expect(page.getByRole("heading", { name: "Analytics" })).toBeVisible();
  await page.getByRole("button", { name: "日本語" }).click();
  await expect(page.getByRole("heading", { name: "プライバシーポリシー", exact: true })).toBeVisible();
});
