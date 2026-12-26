import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "./App";
import { PATHS } from "./paths";

import { RegistrationPage } from "~pages/Registration/RegistrationPage";
import CuratorPage from "~pages/Curator/CuratorPage";
import { MainTab } from "@/pages/Curator/MainTab";
import { ReportsTab } from "@/pages/Reports/ReportsTab";
import { RequestTab } from "@/pages/Requests/RequestTab";
import { QrTab } from "@/pages/Qr/QrTab";
import { CreateWithdrawalReport } from "@/pages/Reports/withdrawal/CreateWithdrawalReport";
import { CreateWriteOffReport } from "@/pages/Reports/write_off/CreateWriteOffReport";
import { KnowledgeBase } from "./pages/KnowledgeBase/KnowledgeBase";
import { Profile } from "./pages/Profile/Profile";
import { Distribution } from "./pages/Reports/distribution/Distribution";
import { CreateDistributionReport } from "./pages/Reports/distribution/CreateDistributionReport";
import { CreateInfoLetterReport } from "./pages/Reports/info_letter/CreateInfoLetterReport";
import { LoginPage } from "./pages/Login/LoginPage";
import { ReinstatePasswordPage } from "./pages/ReinstatePassword/ReinstatePassword";
import { RequestDetailPage } from "./pages/Requests/RequestDetailPage";
import { WithdrawalDetailPage } from "./pages/Reports/withdrawal/WithdrawalDetailPage";
import { WriteOffReports } from "./pages/Reports/write_off/WriteOffReports";
import { WithdrawalReports } from "./pages/Reports/withdrawal/WithdrawalReports";
import { DistrubutionReports } from "./pages/Reports/distribution/DistrubutionReports";
import { WritesOffDetailPage } from "./pages/Reports/write_off/WritesOffDetailPage";
import { DistributionsDetailPage } from "./pages/Reports/distribution/DistributionsDetailPage";
import { InfiLettersDetailPage } from "./pages/Reports/info_letter/InfiLettersDetailPage";
import { NotFoundPage } from "./shared/ui/NotFoundPage";
import { RouteError } from "./shared/ui/RouteError";
import { ProtectedRoute } from "./shared/ui/ProtectedRoute";

export const router = createBrowserRouter([
  {
    path: PATHS.ROOT,
    element: <App />,
    errorElement: <RouteError />,
    children: [
      // --- ПУБЛИЧНЫЕ ---
      {
        path: PATHS.AUTH.SET_PASSWORD,
        element: <RegistrationPage mode="invite" />,
      },
      {
        path: PATHS.AUTH.RESET_PASSWORD,
        element: <RegistrationPage mode="reset" />,
      },
      {
        path: PATHS.LOGIN,
        element: <LoginPage />,
      },
      {
        path: PATHS.REINSTATE_PASSWORD,
        element: <ReinstatePasswordPage />,
      },

      // --- ПРИВАТНЫЕ (всё остальное под ProtectedRoute) ---
      {
        element: <ProtectedRoute />,
        children: [
          {
            path: PATHS.CURATOR.ROOT,
            element: <CuratorPage />,
            children: [
              { index: true, element: <Navigate to="main" replace /> },
              { path: "main", element: <MainTab /> },
            ],
          },
          {
            path: PATHS.PROFILE,
            element: <Profile />,
          },
          {
            path: PATHS.REPORTS.ROOT,
            element: <ReportsTab />,
            children: [
              { index: true, element: <Navigate to="withdrawals" replace /> },
              { path: "withdrawals", element: <WithdrawalReports /> },
              { path: "writes-off", element: <WriteOffReports /> },
              { path: "distributions", element: <DistrubutionReports /> },
            ],
          },
          { path: "withdrawal", element: <CreateWithdrawalReport /> },
          { path: "write-off", element: <CreateWriteOffReport /> },
          { path: "distribution", element: <Distribution /> },
          {
            path: "distribution-report",
            element: <CreateDistributionReport />,
          },
          { path: "info-letter-report", element: <CreateInfoLetterReport /> },
          { path: "withdrawal/:id", element: <WithdrawalDetailPage /> },
          { path: "write-off/:id", element: <WritesOffDetailPage /> },
          { path: "distribution/:id", element: <DistributionsDetailPage /> },
          { path: "info-letter/:id", element: <InfiLettersDetailPage /> },
          {
            path: PATHS.REQUESTS,
            children: [
              { index: true, element: <RequestTab /> },
              { path: ":id", element: <RequestDetailPage /> },
            ],
          },
          {
            path: PATHS.QR,
            element: <QrTab />,
          },
          {
            path: PATHS.KNOWLEDGE_BASE,
            element: <KnowledgeBase />,
          },
        ],
      },
    ],
  },
  {
    path: "*",
    element: <NotFoundPage />,
  },
]);
