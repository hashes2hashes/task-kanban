import { Suspense } from "react";
import { KanbanSquareIcon } from "lucide-react";
import { BoardSkeleton } from "./_components/board-skeleton";
import { TaskBoardLoader } from "./_components/task-board-loader";
import { UserMenu } from "./_components/user-menu";

export default function Home() {
  return (
    <div className="flex flex-1 justify-center bg-background font-sans text-foreground">
      <main className="flex w-full max-w-6xl flex-col gap-8 px-4 py-10 sm:px-8">
        <header className="flex items-center gap-3">
          <div className="flex size-10 items-center justify-center rounded-xl bg-primary text-primary-foreground">
            <KanbanSquareIcon className="size-5" aria-hidden="true" />
          </div>
          <div className="flex flex-col gap-0.5">
            <h1 className="text-2xl font-semibold tracking-tight">タスクカンバン</h1>
            <p className="text-sm text-muted-foreground">
              タスクを追加して、ステータスごとに進み具合を管理しましょう。
            </p>
          </div>
          <div className="ml-auto">
            <Suspense>
              <UserMenu />
            </Suspense>
          </div>
        </header>
        <Suspense fallback={<BoardSkeleton />}>
          <TaskBoardLoader />
        </Suspense>
      </main>
    </div>
  );
}
