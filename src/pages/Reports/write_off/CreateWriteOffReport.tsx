// src/pages/Reports/write_off/CreateWriteOffReport.tsx
import { useRef, useState } from "react";
import { useNavigate } from "react-router-dom";
import { TabPageLayout } from "@/shared/layouts/TabPageLayout";
import { Card } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";
import { ConfirmModal } from "@/shared/ui/ConfirmModal";
import { InfoBox } from "@/shared/ui/InfoBox";
import { PATHS } from "@/paths";
import {
  WriteOffReportForm,
  WriteOffReportFormRef,
  WriteOffReportFormValues,
} from "./WriteOffReportForm";
import { writeoffsService } from "@/services/writeoffsService";
import { parseApiError } from "@/shared/api/http";
import { toIsoDate } from "@/lib/formatDate";
import { writeOffReasons } from "@/widgets/Reports/WriteOff/writeOffReasons";

export const CreateWriteOffReport = () => {
  const navigate = useNavigate();
  const formRef = useRef<WriteOffReportFormRef>(null);
  const [isOpenSuccess, setIsOpenSuccess] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (values: WriteOffReportFormValues) => {
    setError(null);
    setIsSubmitting(true);
    try {
      const reasonIds = values.reasons
        .map((label) => writeOffReasons.find((r) => r.value === label)?.id)
        .filter((id): id is number => id !== undefined);

      await writeoffsService.create({
        date: toIsoDate(values.date),
        weight: values.weight,
        reasons: reasonIds,
        photo: values.photos, // все прикреплённые
      });
      setIsOpenSuccess(true);
    } catch (e) {
      const err = parseApiError(e);
      if (err.status === 400) setError(err.message || "Проверьте данные");
      else if (err.status === 403) setError("Нет доступа");
      else setError(err.message || "Не удалось отправить отчёт");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      <TabPageLayout title="Подать отчет о списании">
        <div className="px-4 py-4 h-[80%] overflow-y-scroll flex flex-col bg-light-gray-white gap-4 rounded-m">
          {error && (
            <InfoBox
              variant="error"
              className="mb-4"
              onClose={() => setError(null)}
            >
              {error}
            </InfoBox>
          )}
          <WriteOffReportForm
            ref={formRef}
            showReasonsEditor
            onSubmit={handleSubmit}
          />
        </div>

        <Card
          rounded="none"
          paddingTop="s"
          className="h-fit absolute bottom-0"
          paddingBottom="none"
        >
          <div className="w-full flex flex-col justify-center">
            <Button
              disabled={isSubmitting}
              onClick={() => formRef.current?.submit()}
              variant="btn-B-GreenDefault-lg"
            >
              {isSubmitting ? "Отправка…" : "Отправить отчет"}
            </Button>
            <p className="font-caption-regular text-center text-light-gray-5 mt-4 px-2">
              Редактирование доступно 2 недели после отправки в списке отчетов
            </p>
          </div>
        </Card>
      </TabPageLayout>

      <ConfirmModal
        isOpen={isOpenSuccess}
        onOpenChange={setIsOpenSuccess}
        onConfirm={() => {
          setIsOpenSuccess(false);
          navigate(PATHS.CURATOR.MAIN);
        }}
        title="Отчёт о списании подан"
        subtitle="Редактирование доступно 2 недели после отправки в списке отчетов"
        confirmBtnText="На главную"
        isSingleBtn
      />
    </>
  );
};

// // src\pages\Reports\write_off\CreateWriteOffReport.tsx
// import { useRef, useState } from "react";
// import { useNavigate } from "react-router-dom";
// import { TabPageLayout } from "@/shared/layouts/TabPageLayout";
// import { Card } from "@/shared/ui/Card";
// import { Button } from "@/shared/ui/Button";
// import { ConfirmModal } from "@/shared/ui/ConfirmModal";
// import { PATHS } from "@/paths";
// import { WriteOffReportForm, WriteOffReportFormRef, WriteOffReportFormValues } from "./WriteOffReportForm";

// export const CreateWriteOffReport = () => {
//   const navigate = useNavigate();
//   const formRef = useRef<WriteOffReportFormRef>(null);
//   const [isOpenSuccess, setIsOpenSuccess] = useState(false);

//   const handleSubmit = (values: WriteOffReportFormValues) => {
//     console.log("create write-off", values);
//     setIsOpenSuccess(true);
//   };

//   return (
//     <>
//       <TabPageLayout title="Подать отчет о списании">
//         <div className="px-4 py-4 h-[80%] overflow-y-scroll flex flex-col bg-light-gray-white gap-4 rounded-m">
//           <WriteOffReportForm
//             ref={formRef}
//             showReasonsEditor
//             onSubmit={handleSubmit}
//           />
//         </div>

//         <Card
//           rounded="none"
//           paddingTop="s"
//           className="h-fit absolute bottom-0"
//           paddingBottom="none"
//         >
//           <div className="w-full flex flex-col justify-center">
//             <Button
//               onClick={() => formRef.current?.submit()}
//               variant="btn-B-GreenDefault-lg"
//             >
//               Отправить отчет
//             </Button>
//             <p className="font-caption-regular text-center text-light-gray-5 mt-4 px-2">
//               Редактирование доступно 2 недели после отправки в списке отчетов
//             </p>
//           </div>
//         </Card>
//       </TabPageLayout>

//       <ConfirmModal
//         isOpen={isOpenSuccess}
//         onOpenChange={setIsOpenSuccess}
//         onConfirm={() => {
//           setIsOpenSuccess(false);
//           navigate(PATHS.CURATOR.MAIN);
//         }}
//         title="Отчёт о списании подан"
//         subtitle="Редактирование доступно 2 недели после отправки в списке отчетов"
//         confirmBtnText="На главную"
//         isSingleBtn
//       />
//     </>
//   );
// };
