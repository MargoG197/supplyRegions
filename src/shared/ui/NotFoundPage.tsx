import { useNavigate } from "react-router-dom";
import { EmptyState } from "@/shared/ui/EmptyState";
import { PATHS } from "@/paths";

export const NotFoundPage = () => {
  const navigate = useNavigate();
  return (
    <div className="h-screen w-ful pt-20 bg-light-gray-white">
      <EmptyState
        title="Страница не найдена"
        subtitle="Возможно, ссылка устарела или страница больше не доступна."
        onBack={() => navigate(PATHS.CURATOR.MAIN)}
        showButton={true}
      />
    </div>
  );
};