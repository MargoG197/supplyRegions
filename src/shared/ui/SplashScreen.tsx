// src/shared/ui/SplashScreen.tsx
import { useEffect } from "react";
import splashVideo from "@/assets/baton_eaten_transparent.webm"

export const SplashScreen = ({ onFinished }: { onFinished?: () => void }) => {

  useEffect(() => {
    // Если видео не загрузилось или зависло, принудительно закрываем сплеш через 4 секунды
    const timer = setTimeout(() => {
      onFinished?.();
    }, 4000);
    return () => clearTimeout(timer);
  }, [onFinished]);

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-light-gray-white dark:bg-light-gray-black">
      <video
        src={splashVideo}
        autoPlay
        muted
        loop
        playsInline
        className="w-48 h-48 object-contain"
      />
    </div>
  );
};