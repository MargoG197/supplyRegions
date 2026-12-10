// src/App.tsx
import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuthStore } from './app/stores/authStore';
import './App.css';
import { AnimatedOutlet } from './shared/ui/AnimatedOutlet';
import { PATHS } from './paths';
import { SplashScreen } from './shared/ui/SplashScreen';

const App = () => {
  const { currentUser, isLoading } = useAuthStore();
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    if (isLoading) return;

    if (currentUser && location.pathname === '/') {
      navigate(PATHS.CURATOR.MAIN, { replace: true });
      return;
    }
  }, [currentUser, isLoading, location.pathname, navigate]);

      if (isLoading) {
    return <SplashScreen />;
  }

  return <AnimatedOutlet />;
};

export default App;