import { Skeleton } from "@/components/ui/skeleton";

/** カンバンの読み込み中に表示するスケルトン（追加フォーム + 3 列）。 */
export function BoardSkeleton() {
  return (
    <div className="flex flex-col gap-6" aria-busy="true">
      <p className="sr-only">読み込み中…</p>
      {/* 高さは追加フォーム（TaskCreateForm）に合わせている。フォームのレイアウトを変えたらここも更新する */}
      <Skeleton className="h-[106px] rounded-xl sm:h-[66px]" />
      <div className="grid gap-4 md:grid-cols-3">
        {[0, 1, 2].map((column) => (
          <div key={column} className="flex flex-col gap-3 rounded-xl border bg-muted/40 p-3">
            <Skeleton className="h-5 w-24" />
            <Skeleton className="h-20 rounded-xl" />
            <Skeleton className="h-20 rounded-xl" />
          </div>
        ))}
      </div>
    </div>
  );
}
