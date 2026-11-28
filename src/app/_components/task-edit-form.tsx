"use client";

import { useActionState, useId, useState } from "react";
import { Loader2Icon } from "lucide-react";
import type { ActionState } from "@/app/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import {
  descriptionMaxLength,
  isTaskStatus,
  taskStatuses,
  taskStatusLabels,
  titleMaxLength,
  type Task,
} from "@/lib/tasks/types";
import { parseTaskForm } from "@/lib/tasks/validation";
import { FormErrorAlert } from "./form-error-alert";
import { initialActionState, type TaskAction } from "./task-action";

type TaskEditFormProps = {
  task: Task;
  updateAction: TaskAction;
  onDone: () => void;
};

/** タスクの編集フォーム。保存に成功したとき、またはキャンセルしたときに onDone を呼ぶ。 */
export function TaskEditForm({ task, updateAction, onDone }: TaskEditFormProps) {
  const titleId = useId();
  const descriptionId = useId();
  const statusId = useId();
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [status, setStatus] = useState(task.status);

  const [state, formAction, isPending] = useActionState<ActionState, FormData>(
    async (prevState, formData) => {
      const parsed = parseTaskForm(formData);
      if (!parsed.ok) return { error: parsed.error };
      const result = await updateAction(prevState, formData);
      if (!result.error) onDone();
      return result;
    },
    initialActionState,
  );

  return (
    <form action={formAction} className="flex flex-col gap-3">
      <input type="hidden" name="id" value={task.id} />
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={titleId}>タイトル</Label>
        <Input
          id={titleId}
          name="title"
          value={title}
          onChange={(event) => setTitle(event.target.value)}
          maxLength={titleMaxLength}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={descriptionId}>説明</Label>
        <Textarea
          id={descriptionId}
          name="description"
          value={description}
          onChange={(event) => setDescription(event.target.value)}
          maxLength={descriptionMaxLength}
          rows={3}
        />
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor={statusId}>ステータス</Label>
        <NativeSelect
          id={statusId}
          name="status"
          value={status}
          onChange={(event) => {
            const { value } = event.target;
            if (isTaskStatus(value)) setStatus(value);
          }}
          className="w-full"
        >
          {taskStatuses.map((value) => (
            <NativeSelectOption key={value} value={value}>
              {taskStatusLabels[value]}
            </NativeSelectOption>
          ))}
        </NativeSelect>
      </div>
      <FormErrorAlert message={state.error} />
      <div className="flex justify-end gap-2">
        <Button type="button" variant="ghost" onClick={onDone} disabled={isPending}>
          キャンセル
        </Button>
        <Button type="submit" disabled={isPending}>
          {isPending && <Loader2Icon className="animate-spin" aria-hidden="true" />}
          {isPending ? "保存中…" : "保存"}
        </Button>
      </div>
    </form>
  );
}
