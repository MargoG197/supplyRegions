import { TabPageLayoutNoGap } from "@/shared/layouts/TabPageLayoutNoGap";

import { Card } from "@/shared/ui/Card";
import { Reports } from "@/widgets/Reports/Reports";
import { TabBar } from "@/widgets/TabBar/TabBar";
import { useState } from "react";

const tabsData = [
  { id: "withdrowals", label: "Выемки" },
  { id: "write-off", label: "Списания" },
  { id: "distrubution", label: "Раздачи" },
];

export const ReportsTab = () => {
  const [activeTab, setActiveTab] = useState("withdrowals");
  // const navigate = useNavigate();
  // const handleGoBack = () => {
  // navigate(-1);
  // };

  return (
    <div className="flex flex-col min-h-screen bg-light-gray-1 dark:bg-light-gray-black">
      <TabPageLayoutNoGap title="Отчёты">
        <div className="w-full mx-auto h-lvh overflow-hidden">
          {/* Таб-бар */}
          <div className="flex justify-between items-center px-4.5 pb-2.5 mb-1 bg-light-gray-white">
            {tabsData.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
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

          {/* Контент */}
        
            {activeTab === "withdrowals" && <Reports />}
            {activeTab === "write-off" && (
              <Card paddingBottom="l" paddingTop="l">
                <div className="flex flex-col gap-4">write-off</div>
              </Card>
            )}
            {activeTab === "distrubution" && (
              <Card paddingBottom="l" paddingTop="l">
                <div className="flex flex-col gap-4">distrubution</div>
              </Card>
            )}
         
        </div>
      </TabPageLayoutNoGap>
      <TabBar />
    </div>
  );
};
