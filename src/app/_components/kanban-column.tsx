"use client";

import {
  CircleCheckIcon,
  CircleDashedIcon,
  CircleIcon,
  InboxIcon,
  type LucideIcon,
} from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { taskStatusLabels, type Task, type TaskStatus } from "@/lib/tasks/types";
import type { TaskAction } from "./task-action";
import { TaskCard } from "./task-card";

type KanbanColumnProps = {
  status: TaskStatus;
  /** この列に表示するタスク（ステータスで絞り込み済み）。 */
  tasks: Task[];
  updateAction: TaskAction;
  deleteAction: TaskAction;
};

const statusIcons: Record<TaskStatus, LucideIcon> = {
  todo: CircleIcon,
  in_progress: CircleDashedIcon,
  done: CircleCheckIcon,
};

/** カンバンの 1 列。見出しと件数、タスクのカード一覧（空なら空表示）を描画する。 */
export function KanbanColumn({
  status,
  tasks,
  updateAction,
  deleteAction,
}: KanbanColumnProps) {
  const headingId = `column-${status}`;
  const StatusIcon = statusIcons[status];

  return (
    <section
      aria-labelledby={headingId}
      className="flex flex-col gap-3 rounded-xl border bg-muted/40 p-3"
    >
      <header className="flex items-center gap-2 px-1">
        <StatusIcon className="size-4 text-muted-foreground" aria-hidden="true" />
        <h2 id={headingId} className="text-sm font-semibold">
          {taskStatusLabels[status]}
        </h2>
        <Badge variant="secondary" className="ml-auto tabular-nums">
          {tasks.length} 件
        </Badge>
      </header>
      {tasks.length === 0 ? (
        <div className="flex flex-col items-center gap-2 rounded-lg border border-dashed py-8 text-muted-foreground">
          <InboxIcon className="size-5" aria-hidden="true" />
          <p className="text-sm">タスクはありません</p>
        </div>
      ) : (
        <ul className="flex flex-col gap-2">
          {tasks.map((task) => (
            <TaskCard
              key={task.id}
              task={task}
              updateAction={updateAction}
              deleteAction={deleteAction}
            />
          ))}
        </ul>
      )}
    </section>
  );
}
