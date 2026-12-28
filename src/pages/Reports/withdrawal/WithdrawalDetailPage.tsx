import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import classNames from "classnames";
import { BaseView } from "@/shared/ui/BaseView";
import { Card } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";
import { EmptyState } from "@/shared/ui/EmptyState";
import { ConfirmModal } from "@/shared/ui/ConfirmModal";
import {
  WithdrawalReportForm,
  WithdrawalReportFormRef,
  WithdrawalReportFormValues,
} from "./WithdrawalReportForm";
import { useWithdrawalDetail } from "@/entities/useWithdrawals";
import { usePatchWithdrawal } from "@/entities/useWithdrawals";
import { parseApiError } from "@/shared/api/http";
import { InfoBox } from "@/shared/ui/InfoBox";
import { toDisplayDate, toIsoDate } from "@/lib/formatDate";

const EDITABLE_KEYS: (keyof WithdrawalReportFormValues)[] = [
  "store",
  "withdrawal_date",
  "gross_weight",
  "net_weight",
  "actFile",
  "photos",
];

export const WithdrawalDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();

  const { data: report, isLoading, isError } = useWithdrawalDetail(id);
  const patch = usePatchWithdrawal();

  const formRef = useRef<WithdrawalReportFormRef>(null);

  const [isEditing, setIsEditing] = useState(false);
  const [isOpenSuccess, setIsOpenSuccess] = useState(false);
  const [isOpenExit, setIsOpenExit] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const [initialValues, setInitialValues] =
    useState<WithdrawalReportFormValues | null>(null);
  const [currentValues, setCurrentValues] =
    useState<WithdrawalReportFormValues | null>(null);

  useEffect(() => {
    if (!report) return;

    const data: WithdrawalReportFormValues = {
      store: String(report.store ?? ""),
      withdrawal_date: toDisplayDate(report.withdrawal_date),
      gross_weight: report.gross_weight,
      net_weight: report.net_weight,
      actFile: null,
      photos: [],
      status: report.submitted_at ? "Отчёт подан" : "Черновик",
      submitted: report.submitted_at
        ? new Date(report.submitted_at).toLocaleDateString("ru-RU")
        : undefined,
      edit_deadline: null,
    };
    setTimeout(()=>setInitialValues(data), 0)
    setTimeout(()=>setCurrentValues(data), 0);
  }, [report]);

  const isDirty = useMemo(() => {
    if (!initialValues || !currentValues) return false;
    return EDITABLE_KEYS.some(
      (k) =>
        JSON.stringify(initialValues[k]) !== JSON.stringify(currentValues[k]),
    );
  }, [initialValues, currentValues]);

  const isViewOnly = !report || !!report.submitted_at;

  const handleSubmit = async (values: WithdrawalReportFormValues) => {
    if (!id) return;
    setError(null);
    try {
      await patch.mutateAsync({
        id,
        data: {
          store: values.store ? Number(values.store) : undefined,
          withdrawal_date: toIsoDate(values.withdrawal_date),
          gross_weight: values.gross_weight,
          net_weight: values.net_weight,
        },
      });
      setIsOpenSuccess(true);
      setIsEditing(false);
    } catch (e) {
      const err = parseApiError(e);
      if (err.status === 403)
        setError("Редактирование недоступно (прошло больше 14 дней)");
      else setError(err.message || "Не удалось сохранить изменения");
    }
  };

  const handleButtonClick = () => {
    if (isViewOnly) {
      navigate(-1);
      return;
    }
    if (!isEditing) {
      setIsEditing(true);
      return;
    }
    formRef.current?.submit();
  };

  const handleCancel = () => {
    if (isDirty) setIsOpenExit(true);
    else navigate(-1);
  };

  if (isLoading) {
    return (
      <EmptyState title="Загрузка…" onBack={() => navigate(-1)} />
    );
  }

  if (isError || !report || !initialValues) {
    return (
      <EmptyState
        title="Здесь будут детали отчета"
        onBack={() => navigate(-1)}
      />
    );
  }

  return (
    <div className="flex flex-col font-caption-regular min-h-screen bg-light-gray-1 dark:bg-light-gray-black">
      <BaseView title="Отчёт о выемке" onOpenChange={handleCancel} showOnBack>
        <div
          className={classNames(
            "flex flex-col items-start h-screen text-start justify-start gap-4 py-5 px-4 overflow-auto rounded-m bg-light-gray-white",
            isDirty ? "mb-32.5" : "mb-20.75",
          )}
        >
          {error && (
            <InfoBox variant="error" className="mb-4" onClose={() => setError(null)}>
              {error}
            </InfoBox>
          )}
          <WithdrawalReportForm
            ref={formRef}
            initialValues={initialValues}
            disabled={!isEditing}
            showMeta
            onSubmit={handleSubmit}
            onChange={setCurrentValues}
            onValidChange={setIsFormValid}
          />
        </div>

        <Card
          rounded="none"
          borderTop
          paddingTop="s"
          className="h-fit absolute bottom-0"
          paddingBottom="l"
        >
          <div className="w-full flex flex-col justify-center">
            <Button
              disabled={
                !isViewOnly &&
                isEditing &&
                (!isDirty || !isFormValid || patch.isPending)
              }
              onClick={handleButtonClick}
              variant="btn-B-GreenDefault-lg"
            >
              {isViewOnly
                ? "Ок"
                : isEditing
                  ? patch.isPending
                    ? "Сохранение…"
                    : "Сохранить изменения"
                  : "Редактировать"}
            </Button>
            {!isViewOnly && isEditing && isDirty && (
              <Button
                className="mt-1"
                onClick={handleCancel}
                variant="btn-plain"
              >
                Отмена
              </Button>
            )}
          </div>
        </Card>
      </BaseView>

      <ConfirmModal
        isOpen={isOpenSuccess}
        onOpenChange={setIsOpenSuccess}
        onConfirm={() => {
          setIsOpenSuccess(false);
          navigate(-1);
        }}
        title="Отчёт обновлён"
        subtitle="Вы можете вернуться к списку отчётов"
        confirmBtnText="Ок"
        isSingleBtn
      />
      <ConfirmModal
        isOpen={isOpenExit}
        onOpenChange={setIsOpenExit}
        onConfirm={() => {
          setIsOpenExit(false);
          navigate(-1);
        }}
        title="Выйти без сохранения?"
        subtitle="Изменения в отчёте не сохранятся"
        cancelBtnText="Продолжить"
        confirmBtnText="Выйти"
        confirmBtnVariant="danger"
        onCancel={() => setIsOpenExit(false)}
        isSingleBtn={false}
      />
    </div>
  );
};

// import { useParams, useNavigate } from "react-router-dom";
// import { useEffect, useMemo, useRef, useState } from "react";
// import classNames from "classnames";
// import { BaseView } from "@/shared/ui/BaseView";
// import { Card } from "@/shared/ui/Card";
// import { Button } from "@/shared/ui/Button";
// import { EmptyState } from "@/shared/ui/EmptyState";
// import { ConfirmModal } from "@/shared/ui/ConfirmModal";
// import { mockReportsData } from "@/shared/types/constants";
// import {
//   WithdrawalReportForm,
//   WithdrawalReportFormRef,
//   WithdrawalReportFormValues,
// } from "./WithdrawalReportForm";

// const EDITABLE_KEYS: (keyof WithdrawalReportFormValues)[] = [
//   "address",
//   "date",
//   "weight",
//   "actFile",
//   "photos",
// ];

// export const WithdrawalDetailPage = () => {
//   const { id } = useParams<{ id: string }>();
//   const navigate = useNavigate();
//   const report = mockReportsData.find((r) => r.id == id);

//   const formRef = useRef<WithdrawalReportFormRef>(null);

//   const [isEditing, setIsEditing] = useState(false);
//   const [isOpenSuccess, setIsOpenSuccess] = useState(false);
//   const [isOpenExit, setIsOpenExit] = useState(false);
//   const [isFormValid, setIsFormValid] = useState(false);

//   const [initialValues, setInitialValues] =
//     useState<WithdrawalReportFormValues | null>(null);
//   const [currentValues, setCurrentValues] =
//     useState<WithdrawalReportFormValues | null>(null);

//   useEffect(() => {
//     if (!report) return;

//     const timer = setTimeout(() => {
//       const data: WithdrawalReportFormValues = {
//         id: report.id,
//         type: report.type,
//         status: report.status,
//         submitted: report.submitted,
//         edit_deadline: report.edit_deadline,
//         address: report.address,
//         date: report.date,
//         weight: report.weight,
//         actFile: null,
//         photos: [],
//       };
//       setInitialValues(data);
//       setCurrentValues(data);
//     }, 0);

//     return () => clearTimeout(timer);
//   }, [report]);

//   const isDirty = useMemo(() => {
//     if (!initialValues || !currentValues) return false;
//     return EDITABLE_KEYS.some(
//       (k) =>
//         JSON.stringify(initialValues[k]) !== JSON.stringify(currentValues[k]),
//     );
//   }, [initialValues, currentValues]);

//   const isViewOnly =
//     report?.status === "Только просмотр" || !report?.edit_deadline;

//   const handleSubmit = (values: WithdrawalReportFormValues) => {
//     console.log("update withdrawal", values);
//     setIsOpenSuccess(true);
//   };

//   const handleButtonClick = () => {
//     if (isViewOnly) {
//       navigate(-1);
//       return;
//     }
//     if (!isEditing) {
//       setIsEditing(true);
//       return;
//     }
//     formRef.current?.submit();
//   };

//   const handleCancel = () => {
//     if (isDirty) setIsOpenExit(true);
//     else navigate(-1);
//   };

//   if (!report || !initialValues) {
//     return (
//       <EmptyState
//         title="Здесь будут детали отчета"
//         onBack={() => navigate(-1)}
//       />
//     );
//   }

//   return (
//     <div className="flex flex-col font-caption-regular min-h-screen bg-light-gray-1 dark:bg-light-gray-black">
//       <BaseView title="Отчёт о выемке" onOpenChange={handleCancel} showOnBack>
//         <div
//           className={classNames(
//             "flex flex-col items-start h-screen text-start justify-start gap-4 py-5 px-4 overflow-auto rounded-m bg-light-gray-white",
//             isDirty ? "mb-32.5" : "mb-20.75",
//           )}
//         >
//           <WithdrawalReportForm
//             ref={formRef}
//             initialValues={initialValues}
//             disabled={!isEditing}
//             showMeta
//             onSubmit={handleSubmit}
//             onChange={setCurrentValues}
//             onValidChange={setIsFormValid}
//           />
//         </div>

//         <Card
//           rounded="none"
//           borderTop
//           paddingTop="s"
//           className="h-fit absolute bottom-0"
//           paddingBottom="l"
//         >
//           <div className="w-full flex flex-col justify-center">
//             <Button
//               disabled={!isViewOnly && isEditing && (!isDirty || !isFormValid)}
//               onClick={handleButtonClick}
//               variant="btn-B-GreenDefault-lg"
//             >
//               {isViewOnly
//                 ? "Ок"
//                 : isEditing
//                   ? "Сохранить изменения"
//                   : "Редактировать"}
//             </Button>
//             {!isViewOnly && isEditing && isDirty && (
//               <Button
//                 className="mt-1"
//                 onClick={handleCancel}
//                 variant="btn-plain"
//               >
//                 Отмена
//               </Button>
//             )}
//           </div>
//         </Card>
//       </BaseView>

//       <ConfirmModal
//         isOpen={isOpenSuccess}
//         onOpenChange={setIsOpenSuccess}
//         onConfirm={() => {
//           setIsOpenSuccess(false);
//           navigate(-1);
//         }}
//         title="Отчёт обновлён"
//         subtitle="Вы можете вернуться к списку отчётов"
//         confirmBtnText="Ок"
//         isSingleBtn
//       />
//       <ConfirmModal
//         isOpen={isOpenExit}
//         onOpenChange={setIsOpenExit}
//         onConfirm={() => {
//           setIsOpenExit(false);
//           navigate(-1);
//         }}
//         title="Выйти без сохранения?"
//         subtitle="Изменения в отчёте не сохранятся"
//         cancelBtnText="Продолжить"
//         confirmBtnText="Выйти"
//         confirmBtnVariant="danger"
//         onCancel={() => setIsOpenExit(false)}
//         isSingleBtn={false}
//       />
//     </div>
//   );
// };
