import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter } from "react-router";
import { describe, expect, test } from "vitest";
import { paths } from "../../types/page-texts";
import { RouterContents } from "./router";

const setup = (initialEntry: (typeof paths)[keyof typeof paths]) => {
  const user = userEvent.setup();
  render(
    <MemoryRouter initialEntries={[initialEntry]}>
      <RouterContents />
    </MemoryRouter>,
  );

  return { user };
};

describe("RouterContents", () => {
  test("一覧から近似値図鑑を開き、精度と背景を確認する", async () => {
    const { user } = setup(paths.index);
    await user.click(screen.getByRole("link", { name: "πの近似値図鑑" }));
    await user.selectOptions(screen.getByLabelText("並び替え"), "accuracy");
    expect(screen.getAllByRole("listitem")[0]).toHaveTextContent("355 / 113");
    await user.click(screen.getByRole("button", { name: "22 / 7 の詳細を見る" }));
    expect(screen.getByText("アルキメデス", { exact: false })).toBeVisible();
  });

  test("一覧画面からπで伝える画面に遷移する", async () => {
    const { user } = setup(paths.index);

    await user.click(screen.getByRole("link", { name: "πで伝える" }));

    expect(
      screen.getByRole("textbox", { name: "メッセージ" }),
    ).toBeVisible();
  });

  test("πで伝える画面から一覧画面に遷移する", async () => {
    const { user } = setup(paths.piMessage);

    await user.click(
      screen.getByRole("heading", { name: "割り切れない研究所" }),
    );

    expect(screen.getByRole("link", { name: "πで伝える" })).toBeVisible();
  });

  test("フッターからプライバシーポリシーを確認できる", async () => {
    const { user } = setup(paths.index);

    await user.click(screen.getByRole("link", { name: "プライバシーポリシー" }));

    expect(screen.getByRole("heading", { name: "プライバシーポリシー" })).toBeVisible();
    expect(
      screen.getByRole("link", { name: "Google の説明を詳しく見る" }),
    ).toBeVisible();
  });


  test("一覧画面からπレシート画面に遷移する", async () => {
    const { user } = setup(paths.index);

    await user.click(screen.getByRole("link", { name: "πレシート" }));

    expect(screen.getByRole("heading", { name: "πレシート" })).toBeVisible();
  });

});
