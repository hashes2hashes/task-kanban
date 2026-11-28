"use client";

import { taskStatuses, type Task } from "@/lib/tasks/types";
import { KanbanColumn } from "./kanban-column";
import type { TaskAction } from "./task-action";
import { TaskCreateForm } from "./task-create-form";

type KanbanBoardProps = {
  tasks: Task[];
  createAction: TaskAction;
  updateAction: TaskAction;
  deleteAction: TaskAction;
};

/** 追加フォームと、ステータスごとの 3 列からなるカンバン。 */
export function KanbanBoard({
  tasks,
  createAction,
  updateAction,
  deleteAction,
}: KanbanBoardProps) {
  return (
    <div className="flex flex-col gap-6">
      <TaskCreateForm createAction={createAction} />
      <div className="grid items-start gap-4 md:grid-cols-3">
        {taskStatuses.map((status) => (
          <KanbanColumn
            key={status}
            status={status}
            tasks={tasks.filter((task) => task.status === status)}
            updateAction={updateAction}
            deleteAction={deleteAction}
          />
        ))}
      </div>
    </div>
  );
}
