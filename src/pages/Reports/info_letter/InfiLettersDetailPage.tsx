// // pages/Requests/RequestDetailPage.tsx
// import { useParams, useNavigate } from "react-router-dom";
// import { Button } from "@/shared/ui/Button";
// import { mockWriteOffReportsData } from "@/shared/types/constants";
// import { BaseView } from "@/shared/ui/BaseView";
// import { Card } from "@/shared/ui/Card";
// import { InfoBox } from "@/shared/ui/InfoBox";

// import { useEffect, useMemo, useState } from "react";

// import { EmptyState } from "@/shared/ui/EmptyState";
// import { Chip } from "@/shared/ui/Chip";
// import { FormSelect } from "@/shared/ui/Form/FormSelect";
// import { FormInput } from "@/shared/ui/Form/FormInput";
// import { formatDateInput } from "@/lib/formatDate";
// import { FormFileUpload } from "@/shared/ui/Form/FormFileUpload";
// import { mergePhotos } from "@/shared/utils/helperFunctions";
// import { AttachedPhoto } from "@/shared/ui/Form/AttachedPhoto";
// import classNames from "classnames";
// import { ConfirmModal } from "@/shared/ui/ConfirmModal";
// import { PreviewItem } from "@/shared/ui/PreviewModal";
// import { ChipOption } from "@/shared/ui/ChipGroup";
// import CalendarIcon from "~assets/icons/calendar-x.svg?react";
// import BoxIcon from "~assets/icons//package-x.svg?react";
// import BarcodeIcon from "~assets/icons/barcode.svg?react";
// import BanIcon from "~assets/icons//circle-off.svg?react";

// // Опции для выбора
// const writeOffReasons: ChipOption[] = [
//   { value: "expired", label: "Просрочка", icon: <CalendarIcon /> },
//   { value: "damaged", label: "Порча упаковки", icon: <BoxIcon /> },
//   { value: "unmarked", label: "Немаркированный", icon: <BarcodeIcon /> },
//   { value: "rotten", label: "Скоропорт/быт", icon: <BanIcon /> },
// ];
// type FieldName = "address" | "date" | "weight";
// type Errors = Partial<Record<FieldName, string>>;

// export const InfiLettersDetailPage = () => {
//   const { id } = useParams<{ id: string }>();
//   const report = mockWriteOffReportsData.find((r) => r.id == id);
//   const [address, setAddress] = useState(report?.address?.value);
//   const [date, setDate] = useState(report?.date);
//   const [weight, setWeight] = useState(report?.weight);
//   const [photos, setPhotos] = useState<File[]>([]);
//   const [isOpenSuccess, setIsOpenSuccess] = useState(false);
//   const [isOpenExit, setIsOpenExit] = useState(false);
//   const [isEditind, setIsEditing] = useState(false);

//   // --- validation state ---
//   const [errors, setErrors] = useState<Errors>({});
//   const [touched, setTouched] = useState<Partial<Record<FieldName, boolean>>>(
//     {},
//   );

//   // --- file dirty flags ---
//   const [actFileDirty, setActFileDirty] = useState(false);
//   const [photosDirty, setPhotosDirty] = useState(false);

//   // Тестовые данные для селекта

//   const removePhoto = (index: number) => {
//     setPhotos((prev) => prev.filter((_, i) => i !== index));
//     setPhotosDirty(true);
//   };

//   // --- validation helpers ---
//   const validate = (values: {
//     address?: string;
//     date?: string;
//     weight?: string;
//   }): Errors => {
//     const next: Errors = {};
//     if (!values.address || !String(values.address).trim()) {
//       next.address = "Выберите адрес магазина";
//     }
//     if (!values.date || !String(values.date).trim()) {
//       next.date = "Укажите дату";
//     }
//     if (!values.weight || !String(values.weight).trim()) {
//       next.weight = "Укажите вес";
//     }
//     return next;
//   };

//   const currentErrors = useMemo(
//     () => validate({ address, date, weight }),
//     [address, date, weight],
//   );
//   const hasErrors = Object.keys(currentErrors).length > 0;

//   // --- isDirty ---
//   const isDirty = useMemo(() => {
//     if (!report) return false;
//     const textDirty =
//       (address ?? "") !== (report.address?.value ?? "") ||
//       (date ?? "") !== (report.date ?? "") ||
//       String(weight ?? "") !== String(report.weight ?? "");
//     return textDirty || actFileDirty || photosDirty;
//   }, [report, address, date, weight, actFileDirty, photosDirty]);

//   const photoItems = useMemo<PreviewItem[]>(
//     () =>
//       photos.map((f) => ({
//         src: URL.createObjectURL(f), // для превью используем blob URL
//         name: f.name,
//         type: f.type,
//       })),
//     [photos],
//   );
//   useEffect(() => {
//     return () => {
//       photoItems.forEach((item) => URL.revokeObjectURL(item.src));
//     };
//   }, [photoItems]);

//   const markTouched = (field: FieldName) => {
//     setTouched((prev) => ({ ...prev, [field]: true }));
//   };

//   const handleSubmit = () => {
//     if (isEditind) {
//       const nextErrors = validate({ address, date, weight });
//       setErrors(nextErrors);
//       setTouched({ address: true, date: true, weight: true });
//       if (Object.keys(nextErrors).length > 0) return;
//       if (!isDirty) return;
//       setIsOpenSuccess(true);
//     } else {
//       setIsEditing(true);
//       setErrors({});
//       setTouched({});
//       setActFileDirty(false);
//       setPhotosDirty(false);
//     }
//   };

//   const handleCancel = () => {
//     if (isDirty) {
//       setIsOpenExit(true);
//     } else {
//       handleGoBack();
//     }
//   };

//   const handleFilesSelect = (files: File[]) => {
//     setPhotos((prev) => mergePhotos(prev, files));
//     if (files.length > 0) setPhotosDirty(true);
//   };

//   const navigate = useNavigate();

//   const handleGoBack = () => {
//     navigate(-1);
//   };

//   if (!report) {
//     return (
//       <EmptyState title="Здесь будут детали отчета" onBack={handleGoBack} />
//     );
//   }

//   // const badgeInfo = REQUEST_STATUS_MAP[request?.status];
//   // const handleSubmit = () => {
//   //   if (request.status === "in_work") {
//   //     setIsOpenResolveRequest((prev) => !prev);
//   //   }
//   // };

//   return (
//     <div className="flex flex-col font-caption-regular min-h-screen bg-light-gray-1 dark:bg-light-gray-black">
//       <BaseView
//         title="Отчёт о списании"
//         onOpenChange={() => handleCancel()}
//         showOnBack={true}
//       >
//         <div
//           className={classNames(
//             "flex flex-col items-start text-start justify-start gap-4 py-5 px-4 overflow-auto rounded-m bg-light-gray-white",
//             isEditind ? "h-[88%]" : "h-[88%]",
//           )}
//         >
//           <Chip
//             label={report.status}
//             bgColor={
//               report.status == "Только просмотр"
//                 ? "bg-light-gray-1"
//                 : "bg-light-brand-green"
//             }
//             labelColor={
//               report.status == "Только просмотр"
//                 ? "text-light-gray-black"
//                 : "text-light-gray-white"
//             }
//           />
//           <p className="text-light-gray-5 ">Отчет подан {report.submitted}</p>
//           {report.edit_deadline && (
//             <InfoBox variant="info" onClose={() => {}}>
//               Редактирование доступно до {report.edit_deadline} включительно
//             </InfoBox>
//           )}
//           {report.address && (
//             <FormSelect
//               disabled={!isEditind}
//               label="Адрес магазина"
//               placeholder="Выберите магазин"
//               options={[report.address]}
//               value={address || ""}
//               onChange={(val) => {
//                 setAddress(val);
//                 markTouched("address");
//               }}
//               error={
//                 touched.address
//                   ? errors.address || currentErrors.address
//                   : undefined
//               }
//             />
//           )}
//           <FormInput
//             disabled={!isEditind}
//             label="Дата"
//             placeholder="ДД.ММ.ГГГГ"
//             value={date}
//             onChange={(e) => {
//               setDate(formatDateInput(e.target.value));
//               markTouched("date");
//             }}
//             hint="Корректный формат ДД.ММ.ГГГГ"
//             inputMode="numeric"
//             mode="date"
//             externalError={
//               touched.date ? errors.date || currentErrors.date : undefined
//             }
//           />
//           {/* Вес (Инпут) */}
//           <FormInput
//             disabled={!isEditind}
//             label="Вес, кг"
//             placeholder="0.00"
//             value={weight}
//             onChange={(e) => {
//               setWeight(e.target.value);
//               markTouched("weight");
//             }}
//             hint="Например, 26.8"
//             mode="weight"
//             step="0.1"
//             externalError={
//               touched.weight ? errors.weight || currentErrors.weight : undefined
//             }
//           />
//           {report.reasons && report.reasons.length > 0 && (
//             <div className="flex flex-col w-full gap-1.5">
//               <p className="text-light-gray-5 text-left">Причина списания</p>
//               <div className="flex flex-wrap gap-3">
//                 {writeOffReasons.map((reason) => (
//                   <Chip
//                     key={reason.value}
//                     label={reason.label}
//                     bgColor="bg-light-gray-3"
//                     labelColor="text-light-gray-white"
//                     selected={report.reasons?.includes(reason.label)}
//                   />
//                 ))}
//               </div>
//             </div>
//           )}
//           <FormFileUpload
//             disabled={!isEditind}
//             icon="image"
//             label={<>Фото (до 3-х штук)</>}
//             buttonText="Прикрепить фото"
//             mode="image"
//             onFilesSelect={handleFilesSelect}
//             gap={"mr-3"}
//           />
//           {photos.length > 0 && (
//             <div className="flex gap-2 overflow-x-auto shrink-0">
//               {photos.length > 0 && (
//                 <div className="flex gap-2 overflow-x-auto pb-2 shrink-0">
//                   {photos.map((photo, index) => (
//                     <AttachedPhoto
//                       key={`${photo.name}-${index}`}
//                       file={photo}
//                       index={index}
//                       files={photoItems}
//                       onRemove={isEditind ? () => removePhoto(index) : () => {}}
//                     />
//                   ))}
//                 </div>
//               )}
//             </div>
//           )}
//         </div>
//         <Card
//           rounded="none"
//           borderTop={true}
//           paddingTop="s"
//           className="h-fit absolute bottom-0"
//           paddingBottom="l"
//         >
//           <div className="w-full flex flex-col justify-center">
//             <Button
//               // disabled={!isPasswordValid || !isPasswordMatch}
//               disabled={isEditind && (!isDirty || hasErrors)}
//               onClick={handleSubmit}
//               variant="btn-B-GreenDefault-lg"
//               // className={classNames(showInfo && "border-2 border-light-error-red" )}
//             >
//               {isEditind ? "Ок" : "Редактировать"}
//             </Button>
//             {/* {isEditind && isDirty && (
//               <Button
//                 className="mt-1"
//                 onClick={handleCancel}
//                 variant="btn-plain"
//                 // className={classNames(showInfo && "border-2 border-light-error-red" )}
//               >
//                 Отмена
//               </Button>
//             )} */}
//           </div>
//         </Card>
//       </BaseView>
//       <ConfirmModal
//         isOpen={isOpenSuccess}
//         onOpenChange={setIsOpenSuccess}
//         onConfirm={() => {
//           setIsOpenSuccess(false);
//           handleGoBack();
//         }}
//         title="Отчёт обновлён"
//         subtitle="Вы можете вернуться к списку отчётов"
//         confirmBtnText="Ок"
//         isSingleBtn={true}
//       />
//       <ConfirmModal
//         isOpen={isOpenExit}
//         onOpenChange={setIsOpenExit}
//         onConfirm={() => {
//           setIsOpenExit(false);
//           handleGoBack();
//         }}
//         title="Выйти без сохранения?"
//         subtitle="Изменения в отчёте не сохранятся"
//         cancelBtnText="Продолжить"
//         confirmBtnText="Выйти"
//         confirmBtnVariant="danger"
//         onCancel={() => {
//           setIsOpenExit(false);
//         }}
//         isSingleBtn={false}
//       />
//     </div>
//   );
// };



import { useParams, useNavigate } from "react-router-dom";
import { useEffect, useMemo, useRef, useState } from "react";
import classNames from "classnames";
import { BaseView } from "@/shared/ui/BaseView";
import { Card } from "@/shared/ui/Card";
import { Button } from "@/shared/ui/Button";
import { EmptyState } from "@/shared/ui/EmptyState";
import { ConfirmModal } from "@/shared/ui/ConfirmModal";
import { mockDistrubutionsData } from "@/shared/types/constants";
import {
  InfoLetterReportForm,
  InfoLetterReportFormRef,
  InfoLetterReportFormValues,
} from "./InfoLetterReportForm";

const EDITABLE_KEYS: (keyof InfoLetterReportFormValues)[] = [
  "date",
  "weight",
  "actFile",
  "photos",
];

export const InfiLettersDetailPage = () => {
  const { id } = useParams<{ id: string }>();
  const navigate = useNavigate();
  const report = mockDistrubutionsData.find((r) => r.id == id);

  const formRef = useRef<InfoLetterReportFormRef>(null);

  const [isEditing, setIsEditing] = useState(false);
  const [isOpenSuccess, setIsOpenSuccess] = useState(false);
  const [isOpenExit, setIsOpenExit] = useState(false);
  const [isFormValid, setIsFormValid] = useState(false);

  const [initialValues, setInitialValues] =
    useState<InfoLetterReportFormValues | null>(null);
  const [currentValues, setCurrentValues] =
    useState<InfoLetterReportFormValues | null>(null);

  useEffect(() => {
    if (!report) return;

    const timer = setTimeout(() => {
      const data: InfoLetterReportFormValues = {
        id: report.id,
        type: report.type,
        status: report.status,
        submitted: report.submitted,
        edit_deadline: report.edit_deadline,
        sets: report.sets ?? "",
        date: report.date,
        weight: report.weight,
        actFile: null,
        photos: [],
      };
      setInitialValues(data);
      setCurrentValues(data);
    }, 0);

    return () => clearTimeout(timer);
  }, [report]);

  const isDirty = useMemo(() => {
    if (!initialValues || !currentValues) return false;
    return EDITABLE_KEYS.some(
      (k) =>
        JSON.stringify(initialValues[k]) !== JSON.stringify(currentValues[k]),
    );
  }, [initialValues, currentValues]);

  const isViewOnly =
    report?.status === "Только просмотр" || !report?.edit_deadline;

  const handleSubmit = (values: InfoLetterReportFormValues) => {
    console.log("update info letter", values);
    setIsOpenSuccess(true);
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
    if (isViewOnly) {
      navigate(-1);
      return;
    }
    if (isDirty) setIsOpenExit(true);
    else navigate(-1);
  };

  if (!report || !initialValues) {
    return (
      <EmptyState
        title="Здесь будут детали отчета"
        onBack={() => navigate(-1)}
      />
    );
  }

  return (
    <div className="flex flex-col font-caption-regular min-h-screen bg-light-gray-1 dark:bg-light-gray-black">
      <BaseView
        title={isEditing ? "Редактировать отчёт о раздаче" : "Отчёт о раздаче"}
        onOpenChange={handleCancel}
        showOnBack
      >
        <div
          className={classNames(
            "flex flex-col items-start text-start justify-start overflow-auto rounded-m",
            isEditing && isDirty ? "h-[82.5%]" : "h-[88%]",
          )}
        >
          <InfoLetterReportForm
            ref={formRef}
            initialValues={initialValues}
            disabled={!isEditing || isViewOnly}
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
              disabled={!isViewOnly && isEditing && (!isDirty || !isFormValid)}
              onClick={handleButtonClick}
              variant="btn-B-GreenDefault-lg"
            >
              {isViewOnly
                ? "Ок"
                : isEditing
                  ? "Сохранить изменения"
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