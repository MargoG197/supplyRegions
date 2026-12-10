// src/shared/ui/RouteError.tsx
import { useRouteError } from "react-router-dom";
import { EmptyState } from "./EmptyState";
import { PATHS } from "@/paths";

export const RouteError = () => {
  const error = useRouteError();
  console.error("Route Error caught:", error);

  return (
    <div className="fixed inset-0 z-50 pt-14 bg-light-gray-white dark:bg-light-gray-black">
      <EmptyState
        title="Что-то пошло не так"
        subtitle="Не удалось обработать запрос. Попробуйте повторить действие позже."
        showButton={true}
        onBack={() => {
          window.location.href = PATHS.CURATOR.MAIN;
        }}
        className="h-full"
      />
    </div>
  );
};