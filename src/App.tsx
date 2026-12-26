// src/App.tsx
import { useEffect } from "react";
import { useNavigate, useLocation } from "react-router-dom";
import { useAuthStore } from "./app/stores/authStore";
import "./App.css";
import { AnimatedOutlet } from "./shared/ui/AnimatedOutlet";
import { PATHS } from "./paths";
import { SplashScreen } from "./shared/ui/SplashScreen";
import { useAppStateStore } from "./app/stores/appStateStore";


const App = () => {
  const { currentUser, isLoading, init } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  
    useEffect(() => {
    init();
  }, [init]);

  useEffect(() => {
    if (isLoading) return;

    if (currentUser && location.pathname === "/") {
      navigate(PATHS.CURATOR.MAIN, { replace: true });
      return;
    }
  }, [currentUser, isLoading, location.pathname, navigate]);

  useEffect(() => {
    const cleanup = useAppStateStore.getState().init();
    return cleanup;
  }, []);

  if (isLoading) {
    return <SplashScreen />;
  }

  return <AnimatedOutlet />;
};

export default App;
