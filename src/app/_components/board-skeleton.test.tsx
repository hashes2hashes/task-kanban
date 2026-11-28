import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { BoardSkeleton } from "./board-skeleton";

describe("BoardSkeleton", () => {
  it("読み込み中であることを支援技術向けに伝える", () => {
    const { container } = render(<BoardSkeleton />);

    expect(screen.getByText("読み込み中…")).toHaveClass("sr-only");
    expect(container.firstElementChild).toHaveAttribute("aria-busy", "true");
  });

  it("読み込み中は、列やタスクの見出しを表示しない", () => {
    render(<BoardSkeleton />);

    expect(screen.queryByRole("heading")).not.toBeInTheDocument();
  });
});
