import { AlertCircleIcon } from "lucide-react";
import { Alert, AlertTitle } from "@/components/ui/alert";

type FormErrorAlertProps = {
  /** 表示するエラー文言。null や空文字なら何も表示しない。 */
  message: string | null;
  className?: string;
};

/** フォームや操作の失敗を伝えるアラート（role="alert"）。 */
export function FormErrorAlert({ message, className }: FormErrorAlertProps) {
  if (!message) return null;
  return (
    <Alert variant="destructive" className={className}>
      <AlertCircleIcon aria-hidden="true" />
      <AlertTitle>{message}</AlertTitle>
    </Alert>
  );
}
