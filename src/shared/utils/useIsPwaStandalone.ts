import { useState, useEffect } from "react";

// Расширяем именно Navigator, так как standalone находится в нем (в iOS)
interface NavigatorWithStandalone extends Navigator {
  standalone?: boolean;
}

export const useIsPwaStandalone = () => {
  const [isStandalone, setIsStandalone] = useState(false);

  useEffect(() => {
    const checkStandalone = () => {
      const isStandaloneMode = window.matchMedia("(display-mode: standalone)").matches;
      // Безопасное приведение типа для iOS Safari
      const isIosStandalone = (navigator as NavigatorWithStandalone).standalone === true;
      
      setIsStandalone(isStandaloneMode || isIosStandalone);
    };

    checkStandalone();

    const mediaQuery = window.matchMedia("(display-mode: standalone)");
    
    const handleChange = (e: MediaQueryListEvent) => {
      setIsStandalone(e.matches);
    };
    
    mediaQuery.addEventListener("change", handleChange);

    return () => {
      mediaQuery.removeEventListener("change", handleChange);
    };
  }, []);

  return isStandalone;
};