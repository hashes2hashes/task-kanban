import type { ActionState } from "@/app/actions";

/** タスクを変更する Server Action の型。テストで vi.fn() を注入できるよう props で受け取る。 */
export type TaskAction = (
  state: ActionState,
  formData: FormData,
) => Promise<ActionState>;

export const initialActionState: ActionState = { error: null };
