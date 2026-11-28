"use client";

import { Loader2Icon, PencilIcon, Trash2Icon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import type { Task } from "@/lib/tasks/types";
import { FormErrorAlert } from "./form-error-alert";

type TaskCardViewProps = {
  task: Task;
  isDeleting: boolean;
  /** 削除に失敗したときのエラー文言。 */
  error: string | null;
  onEdit: () => void;
  onDelete: () => void;
};

/** タスクカードの表示部分（タイトル・説明・編集/削除ボタン）。状態は持たない。 */
export function TaskCardView({
  task,
  isDeleting,
  error,
  onEdit,
  onDelete,
}: TaskCardViewProps) {
  return (
    <div className={cn("flex flex-col gap-2", isDeleting && "opacity-50")}>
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
            onClick={onEdit}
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
            onClick={onDelete}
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
      <FormErrorAlert message={error} />
    </div>
  );
}
