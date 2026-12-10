import { useState } from "react";
import { OrderDoc } from "@/widgets/KnowledgeBase/OrderDoc";
import { CuratorDoc } from "@/widgets/KnowledgeBase/CuratorDoc";
import { AttachedFile } from "@/shared/ui/Form/AttachedFile copy";
import { TabPageLayoutNoGap } from "@/shared/layouts/TabPageLayoutNoGap";
import { Card } from "@/shared/ui/Card";
import { PhotoDoc } from "@/widgets/KnowledgeBase/PhotoDoc";
import { EmptyState } from "@/shared/ui/EmptyState";

const tabsData = [
  { id: "templates", label: "Шаблоны" },
  { id: "memos", label: "Памятки" },
  { id: "documents", label: "Макеты" },
] as const;

type TabId = (typeof tabsData)[number]["id"];

interface KnowledgeFile {
  id: string;
  fileName: string;
}

/** Тексты для пустого состояния каждой вкладки */
const emptyStateText: Record<TabId, { title: string; subtitle: string }> = {
  templates: {
    title: "Нет шаблонов",
    subtitle: "Когда появятся доступные шаблоны, вы сможете найти их здесь.",
  },
  memos: {
    title: "Нет памяток",
    subtitle: "Когда появятся доступные памятки, вы сможете найти их здесь.",
  },
  documents: {
    title: "Нет макетов",
    subtitle: "Когда появятся доступные макеты, вы сможете найти их здесь.",
  },
};

const mockStoreData: Record<Exclude<TabId, "memos">, KnowledgeFile[]> = {
  templates: [
    { id: "1", fileName: "Акт выемки, 2 экз." },
    { id: "2", fileName: "Ведомость раздачи" },
  ],
  documents: [
    { id: "1", fileName: "Бейдж цветной" },
    { id: "2", fileName: "Роллап" },
    { id: "3", fileName: "Манишка" },
    { id: "4", fileName: "Листовка ДариЕду и Лента" },
  ],
};

export const KnowledgeBase = () => {
  const [activeTab, setActiveTab] = useState<TabId>("templates");

  const currentData: KnowledgeFile[] =
    activeTab === "memos" ? [] : mockStoreData[activeTab] ?? [];
  const isDataEmpty = currentData.length === 0;

  const emptyText = emptyStateText[activeTab];

  return (
    <>
      <TabPageLayoutNoGap title="База знаний">
        <div className="w-full mx-auto h-lvh flex flex-col">
          <div className="flex justify-between items-center px-4.5 pb-2.5 mb-1 bg-light-gray-white shrink-0">
            {tabsData.map((tab) => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={
                  activeTab === tab.id
                    ? "btn-XS-WhiteDefault"
                    : "btn-XS-NoBorderDefault"
                }
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="flex-1 overflow-auto">
            {isDataEmpty ? (
              <EmptyState
                title={emptyText.title}
                subtitle={emptyText.subtitle}
                showButton={false}
                bgColor="bg-transparent"
                className="min-h-[60vh]"
              />
            ) : (
              <Card paddingBottom="l" paddingTop="l">
                <div className="flex flex-col gap-4">
                  {(activeTab === "templates" || activeTab === "documents") &&
                    currentData.map((item) => (
                      <AttachedFile
                        key={item.id}
                        action="download"
                        fileName={item.fileName}
                        onDownload={() => {}}
                        className="pl-5"
                      />
                    ))}

                  {activeTab === "memos" && (
                    <>
                      <OrderDoc />
                      <CuratorDoc />
                      <PhotoDoc />
                    </>
                  )}
                </div>
              </Card>
            )}
          </div>
        </div>
      </TabPageLayoutNoGap>
    </>
  );
};