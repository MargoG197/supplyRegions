// src/shared/ui/AnimatedOutlet.tsx
import { PATHS } from "@/paths";
import React, { useEffect, useReducer, useRef } from "react";
import { useLocation, useNavigationType, useOutlet } from "react-router-dom";

const DURATION = 350;
const EASE_IN = "cubic-bezier(0.16, 1, 0.3, 1)";
const EASE_OUT = "ease-in";

type Phase = "idle" | "in" | "out";

interface State {
  under: React.ReactNode | null;
  top: React.ReactNode;
  phase: Phase;
}

type Action =
  | { type: "reset"; outlet: React.ReactNode }
  | { type: "forward"; oldTop: React.ReactNode; outlet: React.ReactNode }
  | { type: "back"; outlet: React.ReactNode }
  | { type: "finish-forward" }
  | { type: "finish-back"; outlet: React.ReactNode };

function reducer(state: State, action: Action): State {
  switch (action.type) {
    case "reset":
      return { under: null, top: action.outlet, phase: "idle" };
    case "forward":
      return { under: action.oldTop, top: action.outlet, phase: "in" };
    case "back":
      return { under: action.outlet, top: state.top, phase: "out" };
    case "finish-forward":
      return { under: null, top: state.top, phase: "idle" };
    case "finish-back":
      return { under: null, top: action.outlet, phase: "idle" };
  }
}

/** «Плоская зона» — между этими путями анимации нет */
const isPlainPath = (path: string) => {
  return (
    // Главная куратора
    path === PATHS.CURATOR.MAIN ||
    // Заявки
    path === PATHS.REQUESTS ||
    path.startsWith(`${PATHS.REQUESTS}/`) ||
    // Корень отчетов
    path === PATHS.REPORTS.ROOT ||
    // Вкладки отчетов (Выемки, Списания, Раздачи)
    path === PATHS.REPORTS.WITHDRAWALS ||
    path === PATHS.REPORTS.WRITES_OFF ||
    path === PATHS.REPORTS.DISTRIBUTIONS
  );
};

export const AnimatedOutlet = () => {
  const location = useLocation();
  const outlet = useOutlet();
  const navType = useNavigationType();

  const [state, dispatch] = useReducer(reducer, {
    under: null,
    top: outlet,
    phase: "idle",
  });

  const prevPath = useRef(location.pathname);
  const timer = useRef<number | null>(null);
  const topRef = useRef(state.top);

  useEffect(() => {
    topRef.current = state.top;
  }, [state.top]);

  useEffect(() => {
    const currentPath = location.pathname;

    // тот же путь — просто обновляем контент
    if (prevPath.current === currentPath) {
      dispatch({ type: "reset", outlet });
      return;
    }

    // Оба пути в «плоской зоне» — без анимации
    const bothPlain = isPlainPath(prevPath.current) && isPlainPath(currentPath);

    const isBack = navType === "POP";
    prevPath.current = currentPath;

    if (timer.current) window.clearTimeout(timer.current);

    if (bothPlain) {
      dispatch({ type: "reset", outlet });
      return;
    }

    if (isBack) {
      dispatch({ type: "back", outlet });
      timer.current = window.setTimeout(() => {
        dispatch({ type: "finish-back", outlet });
      }, DURATION);
    } else {
      dispatch({ type: "forward", oldTop: topRef.current, outlet });
      timer.current = window.setTimeout(() => {
        dispatch({ type: "finish-forward" });
      }, DURATION);
    }

    return () => {
      if (timer.current) window.clearTimeout(timer.current);
    };
  }, [location.pathname, outlet, navType]);

  const inAnimation = `slide-in-right ${DURATION}ms ${EASE_IN} forwards`;
  const outAnimation = `slide-out-right ${DURATION}ms ${EASE_OUT} forwards`;

  return (
      <div className="relative w-full h-full overflow-hidden">
        {state.under && <div className="absolute inset-0">{state.under}</div>}
        <div
          className="relative w-full h-full"
          style={{
            animation:
              state.phase === "in"
                ? inAnimation
                : state.phase === "out"
                  ? outAnimation
                  : undefined,
          }}
        >
          {state.top}
        </div>
      </div>
  );
};
