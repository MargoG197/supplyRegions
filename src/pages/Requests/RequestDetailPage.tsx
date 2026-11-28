// pages/Requests/RequestDetailPage.tsx
import { useParams, useNavigate, useLocation } from 'react-router-dom';
import { Button } from '@/shared/ui/Button';
import { PATHS } from '@/paths';
import { RequestItem } from '@/shared/types/constants';
import { BaseView } from '@/shared/ui/BaseView';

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
export const RequestDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const location = useLocation();
  const request = mockRequests.find((r) => r.num === id || r.id === id);

  const handleGoBack = () => {
    if (location.key === 'default') {
      navigate(PATHS.REQUESTS, { replace: true });
    } else {
      navigate(-1);
    }
  };

  if (!request) {
    return (
      <div className="p-4 flex flex-col gap-4">
        <p>Заявка не найдена</p>
        <Button onClick={handleGoBack}>← Назад к списку</Button>
      </div>
    );
  }

  
  return (
     <div className="flex flex-col min-h-screen bg-light-gray-1 dark:bg-light-gray-black">
      <BaseView title={"Заявка №" + request.num} onOpenChange={()=>handleGoBack()}  marginAfterHeader={false} showOnBack={true}>
        { request.category}
      </BaseView>
     </div>
  );
};