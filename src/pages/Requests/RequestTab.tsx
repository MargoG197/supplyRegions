// src/pages/CuratorPage.tsx
import { PATHS } from '@/paths';
import { RequestItem } from '@/shared/types/constants';
import { BaseView } from '@/shared/ui/BaseView';
import { Requests } from '@/widgets/Requests/Requests';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TabBar } from '~widgets/TabBar/TabBar';

const mockRequests: RequestItem[] = [
  {
    id: "1",
    num: 'APP-26-0004',
    name: "Павел Гринёв",
    category: "Пострадавший в режиме ЧС",
    status: "resolved",
    date: "с 05.10.2026",
    isChecked: false,
  },
   {
    id: "2",
    num: 'APP-26-0002',
    name: "Виктор Сазонов",
    category: "Пенсионер",
    status: "resolved",
    date: "с 05.10.2026",
    isChecked: false,
  },
  {
    id: "3",
    num: 'APP-26-0003',
    name: "Ирина Соколова",
    category: "Многодетная семья",
    status: "critical",
    date: "с 05.08.2026",
    isChecked: false,
  },
  {
    id: "4",
    num: 'APP-26-0001',
    name: "Людмила Соколова",
    category: "Вынужденный переселенец",
    status: "critical",
    date: "с 05.08.2026",
    isChecked: false,
  },
  {
    id: "5",
    num: 'APP-26-0002',
    name: "Ольга Мельник",
    category: "Пенсионер",
    status: "critical",
    date: "с 11.10.2026",
    isChecked: false,
  },
  {
    id: "6",
    num: 'APP-26-0003',
    name: "Павел Гринёв",
    category: "Пострадавший в режиме ЧС",
    status: "in_work",
    date: "с 11.10.2026",
    isChecked: false,
  },
  {
    id: "7",
    num: 'APP-26-0005',
    name: "Ольга Мельник",
    category: "Малоимущая семья",
    status: "resolved",
    date: "01.10.2026",
    isChecked: false,
  },
  
  {
    id: "9",
    num: 'APP-26-0007',
    name: "Виктор Сазонов",
    category: "Пенсионер",
    status: "new",
    date: "с 11.10.2026",
    isChecked: false,
  },
  {
    id: "8",
    num: 'APP-26-0008',
    name: "Ольга Мельник",
    category: "Малоимущая семья",
    status: "resolved",
    date: "01.10.2026",
    isChecked: false,
  },
];

export const RequestTab = () => {
  const [requests, setRequests] = useState<RequestItem[]>(mockRequests);
    const navigate = useNavigate();

const handleGoBack = () => {
  navigate(-1);
  };
  
  return (
     <div className="flex flex-col min-h-screen bg-light-gray-1 dark:bg-light-gray-black">
      <BaseView title="Заявки" onOpenChange={()=>handleGoBack()}  marginAfterHeader={false} showOnBack={true}>
      <Requests requests={requests} setRequests={setRequests}  mode="view" onCardClick={(id) => navigate(PATHS.REQUEST_DETAIL(id))} />
      <TabBar />
      </BaseView>
     </div>
  );
};