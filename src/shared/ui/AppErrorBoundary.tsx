// src/shared/ui/AppErrorBoundary.tsx
import { Component, ErrorInfo, ReactNode } from "react";
import { EmptyState } from "./EmptyState";
import { PATHS } from "@/paths";

interface Props {
  children?: ReactNode;
}

interface State {
  hasError: boolean;
}

export class AppErrorBoundary extends Component<Props, State> {
  public state: State = { hasError: false };

  public static getDerivedStateFromError(error: Error): State {
    console.error(error)
    return { hasError: true };
  }

  public componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    console.error("Uncaught error:", error, errorInfo);
  }

  public render() {
    if (this.state.hasError) {
      return (
        <div className="fixed inset-0 z-50 bg-light-gray-white dark:bg-light-gray-black">
          <EmptyState
            title="Что-то пошло не так"
            subtitle="Критическая ошибка приложения. Попробуйте перезагрузить страницу."
            showButton={true}
            onBack={() => {
              window.location.href = PATHS.CURATOR.MAIN;
            }}
            className="h-full"
          />
        </div>
      );
    }

    return this.props.children;
  }
}