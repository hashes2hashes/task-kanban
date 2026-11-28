import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { Task } from "@/lib/tasks/types";
import { TaskCardView } from "./task-card-view";

const task: Task = {
  id: "task-1",
  title: "買い物",
  description: "牛乳を買う",
  status: "todo",
  created_at: "2026-11-15T00:00:00Z",
  updated_at: "2026-11-15T00:00:00Z",
  user_id: "user-1",
};

type ViewOptions = {
  task?: Task;
  isDeleting?: boolean;
  error?: string | null;
};

function renderView(options: ViewOptions = {}) {
  const onEdit = vi.fn();
  const onDelete = vi.fn();
  const user = userEvent.setup();
  render(
    <TaskCardView
      task={options.task ?? task}
      isDeleting={options.isDeleting ?? false}
      error={options.error ?? null}
      onEdit={onEdit}
      onDelete={onDelete}
    />,
  );
  return { user, onEdit, onDelete };
}

describe("TaskCardView", () => {
  it("タイトルを見出しとして、説明を本文として表示する", () => {
    renderView();

    expect(screen.getByRole("heading", { level: 3, name: "買い物" })).toBeInTheDocument();
    expect(screen.getByText("牛乳を買う")).toBeInTheDocument();
  });

  it("説明が空のタスクは、説明を表示しない", () => {
    renderView({ task: { ...task, description: "" } });

    expect(screen.queryByText("牛乳を買う")).not.toBeInTheDocument();
  });

  it("編集ボタンを押すと、編集の開始が通知される", async () => {
    const { user, onEdit, onDelete } = renderView();

    await user.click(screen.getByRole("button", { name: "「買い物」を編集" }));

    expect(onEdit).toHaveBeenCalledTimes(1);
    expect(onDelete).not.toHaveBeenCalled();
  });

  it("削除ボタンを押すと、削除の要求が通知される", async () => {
    const { user, onEdit, onDelete } = renderView();

    await user.click(screen.getByRole("button", { name: "「買い物」を削除" }));

    expect(onDelete).toHaveBeenCalledTimes(1);
    expect(onEdit).not.toHaveBeenCalled();
  });

  it("削除中は、編集・削除ボタンが押せず「削除中…」と表示される", () => {
    renderView({ isDeleting: true });

    expect(screen.getByRole("button", { name: "「買い物」を編集" })).toBeDisabled();
    expect(screen.getByRole("button", { name: "「買い物」を削除" })).toBeDisabled();
    expect(screen.getByText("削除中…")).toBeInTheDocument();
  });

  it("削除中でなければ、「削除中…」は表示されない", () => {
    renderView();

    expect(screen.queryByText("削除中…")).not.toBeInTheDocument();
    expect(screen.getByRole("button", { name: "「買い物」を削除" })).toBeEnabled();
  });

  it("エラーがあると、エラーをアラートとして表示する", () => {
    renderView({ error: "タスクの削除に失敗しました" });

    expect(screen.getByRole("alert")).toHaveTextContent("タスクの削除に失敗しました");
  });

  it("エラーがなければ、アラートを表示しない", () => {
    renderView();

    expect(screen.queryByRole("alert")).not.toBeInTheDocument();
  });
});
