"use client";

import { startTransition, useActionState, useState } from "react";
import type { ActionState } from "@/app/actions";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Task } from "@/lib/tasks/types";
import { ConfirmDialog } from "./confirm-dialog";
import { initialActionState, type TaskAction } from "./task-action";
import { TaskCardView } from "./task-card-view";
import { TaskEditForm } from "./task-edit-form";

type TaskCardProps = {
  task: Task;
  updateAction: TaskAction;
  deleteAction: TaskAction;
};

/** タスク 1 件のカード。表示 ⇄ 編集フォームの切り替えと、確認付きの削除を受け持つ。 */
export function TaskCard({ task, updateAction, deleteAction }: TaskCardProps) {
  const [isEditing, setIsEditing] = useState(false);
  const [isConfirming, setIsConfirming] = useState(false);

  const [deleteState, dispatchDelete, isDeleting] = useActionState<
    ActionState,
    FormData
  >(deleteAction, initialActionState);

  const handleConfirmDelete = () => {
    setIsConfirming(false);
    const formData = new FormData();
    formData.set("id", task.id);
    startTransition(() => dispatchDelete(formData));
  };

  return (
    <li>
      <Card
        size="sm"
        className={cn(
          "transition-shadow hover:shadow-md",
          isEditing && "ring-2 ring-ring/50",
        )}
      >
        <CardContent>
          {isEditing ? (
            <TaskEditForm
              task={task}
              updateAction={updateAction}
              onDone={() => setIsEditing(false)}
            />
          ) : (
            <TaskCardView
              task={task}
              isDeleting={isDeleting}
              error={deleteState.error}
              onEdit={() => setIsEditing(true)}
              onDelete={() => setIsConfirming(true)}
            />
          )}
        </CardContent>
      </Card>
      {isConfirming && (
        <ConfirmDialog
          title="タスクの削除"
          message={`「${task.title}」を削除しますか？`}
          confirmLabel="削除する"
          onConfirm={handleConfirmDelete}
          onCancel={() => setIsConfirming(false)}
        />
      )}
    </li>
  );
}
