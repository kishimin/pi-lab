import { render, screen } from "@testing-library/react";
import { expect, test } from "vitest";
import { Progress } from "./progressing-message";

test("別の解析演出では異なるメッセージと記念日が見える", () => {
  render(<Progress variant="search" dayMessage="今日はπの日です" />);
  expect(screen.getByRole("heading", { name: "πの続きを探しています" })).toBeVisible();
  expect(screen.getByText("今日はπの日です")).toBeVisible();
});
