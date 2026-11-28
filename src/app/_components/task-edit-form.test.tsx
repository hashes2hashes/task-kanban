import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, expect, it, vi } from "vitest";
import type { ActionState } from "@/app/actions";
import type { Task } from "@/lib/tasks/types";
import type { TaskAction } from "./task-action";
import { TaskEditForm } from "./task-edit-form";

const task: Task = {
  id: "task-1",
  title: "買い物",
  description: "牛乳を買う",
  status: "in_progress",
  created_at: "2026-11-15T00:00:00Z",
  updated_at: "2026-11-15T00:00:00Z",
  user_id: "user-1",
};

function renderForm(result: ActionState = { error: null }) {
  const updateAction = vi.fn<TaskAction>().mockResolvedValue(result);
  const onDone = vi.fn();
  const user = userEvent.setup();
  render(<TaskEditForm task={task} updateAction={updateAction} onDone={onDone} />);
  return { user, updateAction, onDone };
}

describe("TaskEditForm", () => {
  it("タスクの現在の値が入力欄に入った状態で表示される", () => {
    renderForm();

    expect(screen.getByRole("textbox", { name: "タイトル" })).toHaveValue("買い物");
    expect(screen.getByRole("textbox", { name: "説明" })).toHaveValue("牛乳を買う");
    expect(screen.getByRole("combobox", { name: "ステータス" })).toHaveValue("in_progress");
  });

  it("値を変えて保存すると、id 付きで更新が送信され、完了が通知される", async () => {
    const { user, updateAction, onDone } = renderForm();
    await user.clear(screen.getByRole("textbox", { name: "説明" }));
    await user.selectOptions(screen.getByRole("combobox", { name: "ステータス" }), "Done");

    await user.click(screen.getByRole("button", { name: "保存" }));

    const formData = updateAction.mock.calls[0][1];
    expect(Object.fromEntries(formData.entries())).toEqual({
      id: "task-1",
      title: "買い物",
      description: "",
      status: "done",
    });
    expect(onDone).toHaveBeenCalledTimes(1);
  });

  it("タイトルを空にして保存すると、送信せずにエラーを表示し、完了は通知されない", async () => {
    const { user, updateAction, onDone } = renderForm();
    await user.clear(screen.getByRole("textbox", { name: "タイトル" }));

    await user.click(screen.getByRole("button", { name: "保存" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("タイトルを入力してください");
    expect(updateAction).not.toHaveBeenCalled();
    expect(onDone).not.toHaveBeenCalled();
  });

  it("保存がサーバーエラーになると、エラーを表示し入力を残し、完了は通知されない", async () => {
    const { user, onDone } = renderForm({ error: "タスクの更新に失敗しました" });
    await user.type(screen.getByRole("textbox", { name: "タイトル" }), "!");

    await user.click(screen.getByRole("button", { name: "保存" }));

    expect(await screen.findByRole("alert")).toHaveTextContent("タスクの更新に失敗しました");
    expect(screen.getByRole("textbox", { name: "タイトル" })).toHaveValue("買い物!");
    expect(onDone).not.toHaveBeenCalled();
  });

  it("キャンセルを押すと、送信せずに完了が通知される", async () => {
    const { user, updateAction, onDone } = renderForm();
    await user.type(screen.getByRole("textbox", { name: "タイトル" }), "追記");

    await user.click(screen.getByRole("button", { name: "キャンセル" }));

    expect(onDone).toHaveBeenCalledTimes(1);
    expect(updateAction).not.toHaveBeenCalled();
  });

  it("タイトルは 100 文字までしか入力できない", async () => {
    const { user } = renderForm();
    const titleInput = screen.getByRole("textbox", { name: "タイトル" });
    await user.clear(titleInput);

    await user.type(titleInput, "a".repeat(101));

    expect(titleInput).toHaveValue("a".repeat(100));
  });
});
