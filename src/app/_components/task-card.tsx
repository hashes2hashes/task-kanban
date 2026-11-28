"use client";

import { startTransition, useActionState, useState } from "react";
import { Loader2Icon, PencilIcon, Trash2Icon } from "lucide-react";
import type { ActionState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { cn } from "@/lib/utils";
import type { Task } from "@/lib/tasks/types";
import { ConfirmDialog } from "./confirm-dialog";
import { FormErrorAlert } from "./form-error-alert";
import { initialActionState, type TaskAction } from "./task-action";
import { TaskEditForm } from "./task-edit-form";

type TaskCardProps = {
  task: Task;
  updateAction: TaskAction;
  deleteAction: TaskAction;
};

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
            <div
              className={cn(
                "flex flex-col gap-2",
                isDeleting && "opacity-50",
              )}
            >
              <div className="flex items-start gap-2">
                <h3 className="min-w-0 flex-1 font-medium leading-snug break-words">
                  {task.title}
                </h3>
                <div className="-mt-1 -mr-1 flex shrink-0 gap-0.5">
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`「${task.title}」を編集`}
                    onClick={() => setIsEditing(true)}
                    disabled={isDeleting}
                    className="text-muted-foreground"
                  >
                    <PencilIcon aria-hidden="true" />
                  </Button>
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon-sm"
                    aria-label={`「${task.title}」を削除`}
                    onClick={() => setIsConfirming(true)}
                    disabled={isDeleting}
                    className="text-muted-foreground hover:bg-destructive/10 hover:text-destructive"
                  >
                    {isDeleting ? (
                      <Loader2Icon className="animate-spin" aria-hidden="true" />
                    ) : (
                      <Trash2Icon aria-hidden="true" />
                    )}
                  </Button>
                </div>
              </div>
              {task.description && (
                <p className="whitespace-pre-wrap break-words text-sm text-muted-foreground">
                  {task.description}
                </p>
              )}
              {isDeleting && (
                <p className="text-xs text-muted-foreground" aria-live="polite">
                  削除中…
                </p>
              )}
              <FormErrorAlert message={deleteState.error} />
            </div>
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
