import { Navigate, Outlet, useLocation } from "react-router-dom";
import { useAuthStore } from "@/app/stores/authStore";
import { PATHS } from "@/paths";
import { SplashScreen } from "@/shared/ui/SplashScreen";

const DISABLE_AUTH = import.meta.env.VITE_DISABLE_AUTH === "true";
export const ProtectedRoute = () => {
  const { currentUser, isLoading } = useAuthStore();
  const location = useLocation();

  if (DISABLE_AUTH) return <Outlet />;
  if (isLoading) return <SplashScreen />;
  if (!currentUser) {
    return <Navigate to={PATHS.LOGIN} replace state={{ from: location }} />;
  }
  return <Outlet />;
};
