// src/pages/CuratorPage.tsx
import { PATHS } from '@/paths';
import { mockRequests, RequestItem } from '@/shared/types/constants';
import { BaseView } from '@/shared/ui/BaseView';
import { Requests } from '@/widgets/Requests/Requests';
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { TabBar } from '~widgets/TabBar/TabBar';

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