import { TabPageLayoutNoGap } from "@/shared/layouts/TabPageLayoutNoGap";
import { TabBar } from "@/widgets/TabBar/TabBar";
import { Outlet, useLocation, useNavigate } from "react-router-dom";
import { PATHS } from "@/paths";

const tabsData = [
  { id: "withdrawals", label: "Выемки", path: PATHS.REPORTS.WITHDRAWALS },
  { id: "writes-off", label: "Списания", path: PATHS.REPORTS.WRITES_OFF },
  { id: "distributions", label: "Раздачи", path: PATHS.REPORTS.DISTRIBUTIONS },
];

export const ReportsTab = () => {
  const navigate = useNavigate();
  const location = useLocation();

  // Определяем активный таб по URL
  const activeTab = tabsData.find((tab) => location.pathname.includes(tab.path))?.id || "withdrawals";

  return (
    <div className="flex flex-col min-h-screen bg-light-gray-1 dark:bg-light-gray-black">
      <TabPageLayoutNoGap title="Отчёты" onBack={() => navigate(PATHS.CURATOR.MAIN)}>
        <div className="w-full mx-auto h-lvh overflow-hidden flex flex-col">
          
          {/* ВЕРХНИЕ ТАБЫ (Вкладки отчетов) */}
          <div className="flex justify-between items-center px-4.5 pb-2.5 mb-1 bg-light-gray-white shrink-0">
            {tabsData.map((tab) => (
              <button
                key={tab.id}
                onClick={() => navigate(tab.path)}
                className={`
                     ${
                       activeTab === tab.id
                         ? "btn-XS-WhiteDefault"
                         : "btn-XS-NoBorderDefault"
                     }
                   `}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* КОНТЕНТ (Сюда рендерятся списки: WithdrawalReports и т.д.) */}
          <div className="flex-1 overflow-auto">
            <Outlet />
          </div>

        </div>
      </TabPageLayoutNoGap>
      
      {/* НИЖНИЙ ТАБ-БАР (Главное меню) */}
      <TabBar />
    </div>
  );
};