import { expect, test } from "@playwright/test";

test("共有APIが使えないときも共有リンクをコピーして開ける", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await context.addInitScript(() => {
    Object.defineProperty(navigator, "share", { configurable: true, value: undefined });
  });
  await page.goto("/pi-message");
  await page.getByRole("textbox", { name: "メッセージ" }).fill("ありがとう");
  await page.getByRole("button", { name: "πで伝える" }).click();
  const result = page.getByRole("region", { name: "メッセージ結果" });
  const message = await result.getByRole("heading").innerText();
  await expect(result.getByRole("button", { name: "共有する" })).toHaveCount(0);
  await result.getByRole("button", { name: "共有リンクをコピー" }).click();
  await expect(page.getByRole("status")).toHaveText("リンクをコピーしました");
  const copied = await page.evaluate(() => navigator.clipboard.readText());
  await expect(result.getByRole("textbox", { name: "共有リンク" })).toHaveValue(copied);
  const recipient = await context.newPage();
  await recipient.goto(copied);
  await expect(recipient.getByRole("region", { name: "メッセージ結果" }).getByRole("heading")).toHaveText(message);
});

test("自動コピーに失敗してもリンクを選択して手動コピーできる", async ({ page, context }) => {
  await context.grantPermissions(["clipboard-read", "clipboard-write"]);
  await context.addInitScript(() => {
    Object.defineProperty(navigator.clipboard, "writeText", {
      configurable: true,
      value: () => Promise.reject(new Error("Clipboard write unavailable")),
    });
  });
  await page.goto("/pi-message");
  await page.getByRole("textbox", { name: "メッセージ" }).fill("ありがとう");
  await page.getByRole("button", { name: "πで伝える" }).click();
  const result = page.getByRole("region", { name: "メッセージ結果" });
  const message = await result.getByRole("heading").innerText();
  await result.getByRole("button", { name: "共有リンクをコピー" }).click();
  await expect(page.getByRole("status")).toHaveText("コピーできませんでした。リンクを選択してコピーしてください。");
  const link = result.getByRole("textbox", { name: "共有リンク" });
  const expectedUrl = await link.inputValue();
  await link.focus();
  await page.keyboard.press("ControlOrMeta+A");
  await page.keyboard.press("ControlOrMeta+C");
  const recipient = await context.newPage();
  await recipient.goto("/pi-message");
  const input = recipient.getByRole("textbox", { name: "メッセージ" });
  await input.focus();
  await recipient.keyboard.press("ControlOrMeta+V");
  await expect(input).toHaveValue(expectedUrl);
  await recipient.goto(await input.inputValue());
  await expect(recipient.getByRole("region", { name: "メッセージ結果" }).getByRole("heading")).toHaveText(message);
});
