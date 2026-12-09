import { createBrowserRouter, Navigate } from "react-router-dom";
import App from "./App";
import { PATHS } from "./paths";

import { RegistrationPage } from "~pages/Registration/RegistrationPage";
import CuratorPage from "~pages/Curator/CuratorPage";
import { MainTab } from "@/pages/Curator/MainTab";
import { ReportsTab } from "@/pages/Reports/ReportsTab";
import { RequestTab } from "@/pages/Requests/RequestTab";
import { QrTab } from "@/pages/Qr/QrTab";
import { WithdrawalReport } from "@/pages/Reports/WithdrawalReport";
import { WriteOffReport } from "@/pages/Reports/WriteOffReport";
import { KnowledgeBase } from "./pages/KnowledgeBase/KnowledgeBase";
import { Profile } from "./pages/Profile/Profile";
import { Distribution } from "./pages/Reports/Distribution";
import { DistributionReport } from "./pages/Reports/DistributionReport";
import { InfoLetterReport } from "./pages/Reports/InfoLetterReport";
import { LoginPage } from "./pages/Login/LoginPage";
import { ReinstatePasswordPage } from "./pages/ReinstatePassword/ReinstatePassword";
import { RequestDetailPage } from "./pages/Requests/RequestDetailPage";
import { ReportDetailPage } from "./pages/Reports/ReportDetailPage";
import { WriteOffReports } from "./pages/Reports/WriteOffReports";
import { WithdrawalReports } from "./pages/Reports/WithdrawalReports";
import { DistrubutionReports } from "./pages/Reports/DistrubutionReports";
import { WritesOffDetailPage } from "./pages/Reports/WritesOffDetailPage";
import { DistributionsDetailPage } from "./pages/Reports/DistributionsDetailPage";
import { InfiLettersDetailPage } from "./pages/Reports/InfiLettersDetailPage";

export const router = createBrowserRouter([
  {
    path: PATHS.ROOT,
    element: <App />,
    children: [
      // {
      //   index: true,
      //   element: <Navigate to={PATHS.CURATOR.MAIN} replace />,
      // },
      {
        path: PATHS.REGISTRATION, 
        element: <RegistrationPage />,
      },
      {
        path: PATHS.LOGIN, 
        element: <LoginPage/>,
      },
      {
        path: PATHS.REINSTATE_PASSWORD, 
        element: <ReinstatePasswordPage />,
      },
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
        element: <Profile /> 
      },
      
      // --- БЛОК ОТЧЕТОВ (ReportsTab выступает как Layout) ---
      {
        path: PATHS.REPORTS.ROOT,
        element: <ReportsTab />, // Оборачивает все вкладки в табы и TabBar
        children: [
          // Автоматический редирект с /reports на /reports/withdrawals
          { index: true, element: <Navigate to="withdrawals" replace /> },

          // Новые вкладки (списки)
          { path: "withdrawals", element: <WithdrawalReports /> },
          { path: "writes-off", element: <WriteOffReports /> },
          { path: "distributions", element: <DistrubutionReports /> },

          // Старые страницы (сохранены)
          { path: "withdrawal", element: <WithdrawalReport /> },
          { path: "write-off", element: <WriteOffReport /> },
          { path: "distribution", element: <Distribution /> },
          { path: "distribution-report", element: <DistributionReport /> },
          { path: "info-letter-report", element: <InfoLetterReport /> },

          // Страницы деталей (сохранены)
         
        ]
      },
          { path: "withdrawal/:id", element: <ReportDetailPage /> },
          { path: "write-off/:id", element: <WritesOffDetailPage /> },
          { path: "distribution/:id", element: <DistributionsDetailPage /> },
          { path: "info-letter/:id", element: <InfiLettersDetailPage /> },
      // --- БЛОК ЗАЯВОК ---
      { 
        path: PATHS.REQUESTS, 
        children: [
          { index: true, element: <RequestTab /> },
          { path: ':id', element: <RequestDetailPage /> },
        ], 
      },
      
      { 
        path: PATHS.QR,
        element: <QrTab /> 
      },
      { 
        path: PATHS.KNOWLEDGE_BASE, 
        element: <KnowledgeBase /> 
      },
    ],
  },
  
  // Fallback (если пользователь ввел неверный URL)
  {
    path: PATHS.NOT_FOUND, // "*"
    element: <Navigate to={PATHS.CURATOR.MAIN} replace />,
  },
]);