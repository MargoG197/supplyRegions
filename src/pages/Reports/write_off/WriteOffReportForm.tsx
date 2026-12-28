// src/pages/Reports/write_off/WriteOffReportForm.tsx
import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";
import { FormInput } from "@/shared/ui/Form/FormInput";
import { FormFileUpload } from "@/shared/ui/Form/FormFileUpload";
import { AttachedPhoto } from "@/shared/ui/Form/AttachedPhoto";
import { InfoBox } from "@/shared/ui/InfoBox";
import { formatDateInput } from "@/lib/formatDate";
import { mergePhotos } from "@/shared/utils/helperFunctions";
import { PreviewItem } from "@/shared/ui/PreviewModal";
import { WriteOff } from "@/widgets/Reports/WriteOff/WriteOff";
import { Badge } from "@/shared/ui/Badge";

export interface WriteOffReportFormValues {
  id?: number;
  date: string; // ДД.ММ.ГГГГ
  weight: string; // decimal
  reasons: string[];
  photos: File[];
  // мета для существующего отчёта
  type?: string;
  status?: string;
  submitted?: string;
  edit_deadline?: string | null;
  reasons_display?: string[];
}

export type WriteOffReportFormErrors = Partial<
  Record<"date" | "weight" | "reasons" | "photos", string>
>;

export interface WriteOffReportFormRef {
  submit: () => void;
  getValues: () => WriteOffReportFormValues;
  reset: () => void;
}

const EMPTY_VALUES: WriteOffReportFormValues = {
  date: "",
  weight: "",
  reasons: [],
  photos: [],
};

const validateValues = (
  values: WriteOffReportFormValues,
): WriteOffReportFormErrors => {
  const next: WriteOffReportFormErrors = {};
  if (!values.date?.trim()) next.date = "Укажите дату";
  if (!values.weight?.trim()) next.weight = "Укажите вес";
  if (!values.reasons?.length) next.reasons = "Выберите хотя бы одну причину";
  if (!values.photos?.length) next.photos = "Прикрепите фото";
  return next;
};

interface WriteOffReportFormProps {
  initialValues?: WriteOffReportFormValues;
  disabled?: boolean;
  onSubmit: (values: WriteOffReportFormValues) => void;
  onChange?: (values: WriteOffReportFormValues) => void;
  onValidChange?: (isValid: boolean) => void;
  showMeta?: boolean;
  showReasonsEditor?: boolean;
}

export const WriteOffReportForm = forwardRef<
  WriteOffReportFormRef,
  WriteOffReportFormProps
>(function WriteOffReportForm(
  {
    initialValues,
    disabled = false,
    onSubmit,
    onChange,
    onValidChange,
    showMeta = false,
    showReasonsEditor = false,
  },
  ref,
) {
  const [values, setValues] = useState<WriteOffReportFormValues>(
    initialValues ?? EMPTY_VALUES,
  );
  const [showDeadlineInfo, setShowDeadlineInfo] = useState(true);
  const [touched, setTouched] = useState<
    Partial<Record<keyof WriteOffReportFormErrors, boolean>>
  >({});
  const [submittedFlag, setSubmittedFlag] = useState(false);

  useEffect(() => {
    if (initialValues) {
      setValues(initialValues);
      setTouched({});
      setSubmittedFlag(false);
      setShowDeadlineInfo(true);
    }
  }, [initialValues]);

  const currentErrors = useMemo(() => validateValues(values), [values]);
  const isValid = Object.keys(currentErrors).length === 0;

  useEffect(() => {
    onValidChange?.(isValid);
  }, [isValid, onValidChange]);

  const update = <K extends keyof WriteOffReportFormValues>(
    key: K,
    value: WriteOffReportFormValues[K],
  ) => {
    setValues((prev) => {
      const next = { ...prev, [key]: value };
      onChange?.(next);
      return next;
    });
  };

  const markTouched = (field: keyof WriteOffReportFormErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const removePhoto = (index: number) => {
    update(
      "photos",
      values.photos.filter((_, i) => i !== index),
    );
  };

  const handleFilesSelect = (files: File[]) => {
    update("photos", mergePhotos(values.photos, files).slice(0, 3));
  };

  const photoItems = useMemo<PreviewItem[]>(
    () =>
      values.photos.map((f) => ({
        src: URL.createObjectURL(f),
        name: f.name,
        type: f.type,
      })),
    [values.photos],
  );
  useEffect(() => {
    return () => photoItems.forEach((i) => URL.revokeObjectURL(i.src));
  }, [photoItems]);

  useImperativeHandle(
    ref,
    () => ({
      submit: () => {
        setSubmittedFlag(true);
        setTouched({ date: true, weight: true, reasons: true, photos: true });
        if (!isValid) return;
        onSubmit(values);
      },
      getValues: () => values,
      reset: () => {
        const next = initialValues ?? EMPTY_VALUES;
        setValues(next);
        setTouched({});
        setSubmittedFlag(false);
        onChange?.(next);
      },
    }),
    [values, isValid, initialValues, onSubmit, onChange],
  );

  const showError = (field: keyof WriteOffReportFormErrors) =>
    submittedFlag || touched[field] ? currentErrors[field] : undefined;

  const showChips = showMeta && (!!values.type || !!values.status);
  const showSubmitted = showMeta && !!values.submitted;
  const showDeadline = showMeta && !!values.edit_deadline && showDeadlineInfo;

  return (
    <div className="flex flex-col gap-4 mt-1 mb-3.5 w-full">
      {showChips && (
        <div className="w-full flex justify-between">
          {values.type && (
            <Badge
              label={values.type}
              bgColor="bg-light-gray-1"
              labelColor="text-light-gray-black"
            />
          )}
          {values.status && (
            <Badge
              label={values.status}
              bgColor={
                values.status === "Только просмотр"
                  ? "bg-light-gray-1"
                  : "bg-light-brand-green"
              }
              labelColor={
                values.status === "Только просмотр"
                  ? "text-light-gray-black"
                  : "text-light-gray-white"
              }
            />
          )}
        </div>
      )}

      {showSubmitted && (
        <p className="text-light-gray-5">Отчет подан {values.submitted}</p>
      )}

      {showDeadline && (
        <InfoBox variant="info" onClose={() => setShowDeadlineInfo(false)}>
          Редактирование доступно до {values.edit_deadline} включительно
        </InfoBox>
      )}

      <FormInput
        disabled={disabled}
        label="Дата"
        placeholder="ДД.ММ.ГГГГ"
        value={values.date}
        onChange={(e) => {
          update("date", formatDateInput(e.target.value));
          markTouched("date");
        }}
        hint="Корректный формат ДД.ММ.ГГГГ"
        inputMode="numeric"
        mode="date"
        externalError={showError("date")}
      />

      <FormInput
        disabled={disabled}
        label="Вес, кг"
        placeholder="0.00"
        value={values.weight}
        onChange={(e) => {
          update("weight", e.target.value);
          markTouched("weight");
        }}
        hint="Например, 26.8"
        mode="weight"
        step="0.1"
        externalError={showError("weight")}
      />

      {showReasonsEditor && (
        <WriteOff
          value={values.reasons}
          onChange={(reasons) => {
            update("reasons", reasons);
            markTouched("reasons");
          }}
          disabled={disabled}
        />
      )}
      {showError("reasons") && (
        <p className="text-light-error-red text-caption">{showError("reasons")}</p>
      )}

      <FormFileUpload
        disabled={disabled}
        icon="image"
        label={<>Фото (до 3-х штук)</>}
        buttonText="Прикрепить фото"
        mode="image"
        onFilesSelect={(files) => {
          handleFilesSelect(files);
          markTouched("photos");
        }}
        gap={"mr-3"}
      />
      {showError("photos") && (
        <p className="text-light-error-red text-caption">{showError("photos")}</p>
      )}

      {values.photos.length > 0 && (
        <div className="flex gap-2 overflow-x-auto pb-2 shrink-0">
          {values.photos.map((photo, index) => (
            <AttachedPhoto
              key={`${photo.name}-${index}`}
              file={photo}
              index={index}
              files={photoItems}
              onRemove={disabled ? () => {} : () => removePhoto(index)}
            />
          ))}
        </div>
      )}
    </div>
  );
});

// // src\pages\Reports\write_off\WriteOffReportForm.tsx
// import {
//   forwardRef,
//   useEffect,
//   useImperativeHandle,
//   useMemo,
//   useState,
// } from "react";
// import { FormInput } from "@/shared/ui/Form/FormInput";
// import { FormFileUpload } from "@/shared/ui/Form/FormFileUpload";
// import { AttachedPhoto } from "@/shared/ui/Form/AttachedPhoto";
// import { InfoBox } from "@/shared/ui/InfoBox";
// import { Chip } from "@/shared/ui/Chip";
// import { ChipOption } from "@/shared/ui/ChipGroup";
// import { formatDateInput } from "@/lib/formatDate";
// import { mergePhotos } from "@/shared/utils/helperFunctions";
// import { IReportsData } from "@/shared/types/constants";
// import { PreviewItem } from "@/shared/ui/PreviewModal";
// import { WriteOff } from "@/widgets/Reports/WriteOff/WriteOff";
// import CalendarIcon from "~assets/icons/calendar-x.svg?react";
// import BoxIcon from "~assets/icons/package-x.svg?react";
// import BarcodeIcon from "~assets/icons/barcode.svg?react";
// import BanIcon from "~assets/icons/circle-off.svg?react";
// import { Badge } from "@/shared/ui/Badge";

// const writeOffReasons: ChipOption[] = [
//   { value: "expired", label: "Просрочка", icon: <CalendarIcon /> },
//   { value: "damaged", label: "Порча упаковки", icon: <BoxIcon /> },
//   { value: "unmarked", label: "Немаркированный", icon: <BarcodeIcon /> },
//   { value: "rotten", label: "Скоропорт/быт", icon: <BanIcon /> },
// ];

// export interface WriteOffReportFormValues {
//   id?: string;
//   type?: IReportsData["type"];
//   status?: IReportsData["status"];
//   submitted?: string;
//   edit_deadline?: string | null;
//   reasons?: string[];

//   date: string;
//   weight: string;
//   photos: File[];
// }

// export type WriteOffReportFormErrors = Partial<
//   Record<"date" | "weight", string>
// >;

// export interface WriteOffReportFormRef {
//   submit: () => void;
//   getValues: () => WriteOffReportFormValues;
//   reset: () => void;
// }

// const EMPTY_VALUES: WriteOffReportFormValues = {
//   date: "",
//   weight: "",
//   photos: [],
//   reasons: [],
// };

// const validateValues = (
//   values: WriteOffReportFormValues,
// ): WriteOffReportFormErrors => {
//   const next: WriteOffReportFormErrors = {};
//   if (!values.date?.trim()) next.date = "Укажите дату";
//   if (!values.weight?.trim()) next.weight = "Укажите вес";
//   return next;
// };

// interface WriteOffReportFormProps {
//   initialValues?: WriteOffReportFormValues;
//   disabled?: boolean;
//   onSubmit: (values: WriteOffReportFormValues) => void;
//   onChange?: (values: WriteOffReportFormValues) => void;
//   onValidChange?: (isValid: boolean) => void;
//   /** Чипы/«Отчет подан»/дедлайн — только для существующего отчёта. */
//   showMeta?: boolean;
//   /** Выбор причин через WriteOff — только при создании. */
//   showReasonsEditor?: boolean;
// }

// export const WriteOffReportForm = forwardRef<
//   WriteOffReportFormRef,
//   WriteOffReportFormProps
// >(function WriteOffReportForm(
//   {
//     initialValues,
//     disabled = false,
//     onSubmit,
//     onChange,
//     onValidChange,
//     showMeta = false,
//     showReasonsEditor = false,
//   },
//   ref,
// ) {
//   const [values, setValues] = useState<WriteOffReportFormValues>(
//     initialValues ?? EMPTY_VALUES,
//   );
//   const [showDeadlineInfo, setShowDeadlineInfo] = useState(true);
//   const [touched, setTouched] = useState<
//     Partial<Record<keyof WriteOffReportFormErrors, boolean>>
//   >({});
//   const [submittedFlag, setSubmittedFlag] = useState(false);

//   useEffect(() => {
//     if (initialValues) {
//       setValues(initialValues);
//       setTouched({});
//       setSubmittedFlag(false);
//       setShowDeadlineInfo(true);
//     }
//   }, [initialValues]);

//   const currentErrors = useMemo(() => validateValues(values), [values]);
//   const isValid = Object.keys(currentErrors).length === 0;

//   useEffect(() => {
//     onValidChange?.(isValid);
//   }, [isValid, onValidChange]);

//   const update = <K extends keyof WriteOffReportFormValues>(
//     key: K,
//     value: WriteOffReportFormValues[K],
//   ) => {
//     setValues((prev) => {
//       const next = { ...prev, [key]: value };
//       onChange?.(next);
//       return next;
//     });
//   };

//   const markTouched = (field: keyof WriteOffReportFormErrors) => {
//     setTouched((prev) => ({ ...prev, [field]: true }));
//   };

//   const removePhoto = (index: number) => {
//     update(
//       "photos",
//       values.photos.filter((_, i) => i !== index),
//     );
//   };

//   const handleFilesSelect = (files: File[]) => {
//     update("photos", mergePhotos(values.photos, files));
//   };

//   const photoItems = useMemo<PreviewItem[]>(
//     () =>
//       values.photos.map((f) => ({
//         src: URL.createObjectURL(f),
//         name: f.name,
//         type: f.type,
//       })),
//     [values.photos],
//   );
//   useEffect(() => {
//     return () => photoItems.forEach((i) => URL.revokeObjectURL(i.src));
//   }, [photoItems]);

//   useImperativeHandle(
//     ref,
//     () => ({
//       submit: () => {
//         setSubmittedFlag(true);
//         setTouched({ date: true, weight: true });
//         if (!isValid) return;
//         onSubmit(values);
//       },
//       getValues: () => values,
//       reset: () => {
//         const next = initialValues ?? EMPTY_VALUES;
//         setValues(next);
//         setTouched({});
//         setSubmittedFlag(false);
//         onChange?.(next);
//       },
//     }),
//     [values, isValid, initialValues, onSubmit, onChange],
//   );

//   const showError = (field: keyof WriteOffReportFormErrors) =>
//     submittedFlag || touched[field] ? currentErrors[field] : undefined;

//   const showChips = showMeta && (!!values.type || !!values.status);
//   const showSubmitted = showMeta && !!values.submitted;
//   const showDeadline =
//     showMeta && !!values.edit_deadline && showDeadlineInfo;
//   const showReadonlyReasons =
//     showMeta && !showReasonsEditor && (values.reasons?.length ?? 0) > 0;

//   return (
//     <div className="flex flex-col gap-4 mt-1 mb-3.5 w-full">
//       {showChips && (
//         <div className="w-full flex justify-between">
//           {values.type && (
//             <Badge
//               label={values.type}
//               bgColor="bg-light-gray-1"
//               labelColor="text-light-gray-black"
//             />
//           )}
//           {values.status && (
//             <Badge
//               label={values.status}
//               bgColor={
//                 values.status === "Только просмотр"
//                   ? "bg-light-gray-1"
//                   : "bg-light-brand-green"
//               }
//               labelColor={
//                 values.status === "Только просмотр"
//                   ? "text-light-gray-black"
//                   : "text-light-gray-white"
//               }
//             />
//           )}
//         </div>
//       )}

//       {showSubmitted && (
//         <p className="text-light-gray-5">Отчет подан {values.submitted}</p>
//       )}

//       {showDeadline && (
//         <InfoBox variant="info" onClose={() => setShowDeadlineInfo(false)}>
//           Редактирование доступно до {values.edit_deadline} включительно
//         </InfoBox>
//       )}

//       <FormInput
//         disabled={disabled}
//         label="Дата"
//         placeholder="ДД.ММ.ГГГГ"
//         value={values.date}
//         onChange={(e) => {
//           update("date", formatDateInput(e.target.value));
//           markTouched("date");
//         }}
//         hint="Корректный формат ДД.ММ.ГГГГ"
//         inputMode="numeric"
//         mode="date"
//         externalError={showError("date")}
//       />

//       <FormInput
//         disabled={disabled}
//         label="Вес, кг"
//         placeholder="0.00"
//         value={values.weight}
//         onChange={(e) => {
//           update("weight", e.target.value);
//           markTouched("weight");
//         }}
//         hint="Например, 26.8"
//         mode="weight"
//         step="0.1"
//         externalError={showError("weight")}
//       />

//       {showReasonsEditor && (
//         <WriteOff
//           value={values.reasons ?? []}
//           onChange={(reasons) => update("reasons", reasons)}
//           disabled={disabled}
//         />
//       )}

//       {showReadonlyReasons && (
//         <div className="flex flex-col w-full gap-1.5">
//           <p className="text-light-gray-5 text-left font-bodytext-regular">Причина списания</p>
//           <div className="flex flex-wrap gap-2">
//             {writeOffReasons.map((reason) => (
//               <Chip
//                 key={reason.value}
//                 label={reason.label}
//                 bgColor="bg-light-gray-3"
//                 labelColor="text-light-gray-white"
//                 selected={values.reasons?.includes(reason.label)}
//               />
//             ))}
//           </div>
//         </div>
//       )}

//       <FormFileUpload
//         disabled={disabled}
//         icon="image"
//         label={<>Фото (до 3-х штук)</>}
//         buttonText="Прикрепить фото"
//         mode="image"
//         onFilesSelect={handleFilesSelect}
//         gap={"mr-3"}
//       />
//       {values.photos.length > 0 && (
//         <div className="flex gap-2 overflow-x-auto pb-2 shrink-0">
//           {values.photos.map((photo, index) => (
//             <AttachedPhoto
//               key={`${photo.name}-${index}`}
//               file={photo}
//               index={index}
//               files={photoItems}
//               onRemove={disabled ? () => {} : () => removePhoto(index)}
//             />
//           ))}
//         </div>
//       )}
//     </div>
//   );
// });