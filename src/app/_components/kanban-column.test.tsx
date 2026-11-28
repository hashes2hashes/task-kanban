import { render, screen, within } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";
import type { Task, TaskStatus } from "@/lib/tasks/types";
import type { TaskAction } from "./task-action";
import { KanbanColumn } from "./kanban-column";

function buildTask(id: string, title: string, status: TaskStatus): Task {
  return {
    id,
    title,
    status,
    description: "",
    created_at: "2026-11-15T00:00:00Z",
    updated_at: "2026-11-15T00:00:00Z",
    user_id: "user-1",
  };
}

function renderColumn(status: TaskStatus, tasks: Task[]) {
  const action = vi.fn<TaskAction>().mockResolvedValue({ error: null });
  render(
    <KanbanColumn
      status={status}
      tasks={tasks}
      updateAction={action}
      deleteAction={action}
    />,
  );
  return screen.getByRole("region", { name: statusName(status) });
}

function statusName(status: TaskStatus) {
  return { todo: "Todo", in_progress: "In Progress", done: "Done" }[status];
}

describe("KanbanColumn", () => {
  it("ステータス名を見出し（h2）にした領域として表示される", () => {
    const column = renderColumn("in_progress", []);

    expect(
      within(column).getByRole("heading", { level: 2, name: "In Progress" }),
    ).toBeInTheDocument();
  });

  it("渡したタスクが、渡した順にカードとして並ぶ", () => {
    const column = renderColumn("todo", [
      buildTask("1", "設計", "todo"),
      buildTask("2", "実装", "todo"),
    ]);

    const titles = within(column)
      .getAllByRole("heading", { level: 3 })
      .map((heading) => heading.textContent);
    expect(titles).toEqual(["設計", "実装"]);
  });

  it("タスクの件数が表示される", () => {
    const column = renderColumn("todo", [
      buildTask("1", "A", "todo"),
      buildTask("2", "B", "todo"),
      buildTask("3", "C", "todo"),
    ]);

    expect(within(column).getByText("3 件")).toBeInTheDocument();
  });

  it("タスクが 0 件なら、0 件とタスクがない旨が表示され、一覧は表示されない", () => {
    const column = renderColumn("done", []);

    expect(within(column).getByText("0 件")).toBeInTheDocument();
    expect(within(column).getByText("タスクはありません")).toBeInTheDocument();
    expect(within(column).queryByRole("list")).not.toBeInTheDocument();
  });

  it("タスクが 1 件あれば、タスクがない旨は表示されない", () => {
    const column = renderColumn("done", [buildTask("1", "A", "done")]);

    expect(within(column).getByText("1 件")).toBeInTheDocument();
    expect(within(column).queryByText("タスクはありません")).not.toBeInTheDocument();
    expect(within(column).getAllByRole("listitem")).toHaveLength(1);
  });
});
