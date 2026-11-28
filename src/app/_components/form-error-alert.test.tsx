import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { FormErrorAlert } from "./form-error-alert";

describe("FormErrorAlert", () => {
  it("エラー文言があると、その文言をアラートとして表示する", () => {
    render(<FormErrorAlert message="タスクの追加に失敗しました" />);

    expect(screen.getByRole("alert")).toHaveTextContent("タスクの追加に失敗しました");
  });

  it("エラー文言が null だと、アラートを表示しない", () => {
    render(<FormErrorAlert message={null} />);

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("エラー文言が空文字だと、アラートを表示しない", () => {
    render(<FormErrorAlert message="" />);

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });

  it("className を渡すと、アラートに追加される", () => {
    render(<FormErrorAlert message="エラー" className="mt-4" />);

    expect(screen.getByRole("alert")).toHaveClass("mt-4");
  });
});
