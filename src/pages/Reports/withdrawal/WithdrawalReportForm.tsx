import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";
import { FormInput } from "@/shared/ui/Form/FormInput";
import { FormSelect } from "@/shared/ui/Form/FormSelect";
import { FormFileUpload } from "@/shared/ui/Form/FormFileUpload";
import { AttachedFile } from "@/shared/ui/Form/AttachedFile";
import { AttachedPhoto } from "@/shared/ui/Form/AttachedPhoto";
import { InfoBox } from "@/shared/ui/InfoBox";
import { formatDateInput } from "@/lib/formatDate";
import { mergePhotos } from "@/shared/utils/helperFunctions";
import { mockStores, IReportsData } from "@/shared/types/constants";
import { PreviewItem } from "@/shared/ui/PreviewModal";
import paper from "@/assets/paper.jpg";
import { Badge } from "@/shared/ui/Badge";

export interface WithdrawalReportFormValues {
  id?: string;
  type?: IReportsData["type"];
  status?: IReportsData["status"];
  submitted?: string;
  edit_deadline?: string | null;

  address?: IReportsData["address"];
  date: string;
  weight: string;
  actFile: File | null;
  photos: File[];
}

export type WithdrawalReportFormErrors = Partial<
  Record<"address" | "date" | "weight", string>
>;

export interface WithdrawalReportFormRef {
  submit: () => void;
  getValues: () => WithdrawalReportFormValues;
  reset: () => void;
}

const EMPTY_VALUES: WithdrawalReportFormValues = {
  date: "",
  weight: "",
  actFile: null,
  photos: [],
};

const validateValues = (
  values: WithdrawalReportFormValues,
): WithdrawalReportFormErrors => {
  const next: WithdrawalReportFormErrors = {};
  if (!values.address?.value?.trim()) next.address = "Выберите адрес магазина";
  if (!values.date?.trim()) next.date = "Укажите дату";
  if (!values.weight?.trim()) next.weight = "Укажите вес";
  return next;
};

interface WithdrawalReportFormProps {
  initialValues?: WithdrawalReportFormValues;
  disabled?: boolean;
  onSubmit: (values: WithdrawalReportFormValues) => void;
  onChange?: (values: WithdrawalReportFormValues) => void;
  onValidChange?: (isValid: boolean) => void;
  /** Показывать чипы/«Отчет подан»/дедлайн (режим существующего отчёта). */
  showMeta?: boolean;
}

export const WithdrawalReportForm = forwardRef<
  WithdrawalReportFormRef,
  WithdrawalReportFormProps
>(function WithdrawalReportForm(
  {
    initialValues,
    disabled = false,
    onSubmit,
    onChange,
    onValidChange,
    showMeta = false,
  },
  ref,
) {
  const [values, setValues] = useState<WithdrawalReportFormValues>(
    initialValues ?? EMPTY_VALUES,
  );
  const [showDeadlineInfo, setShowDeadlineInfo] = useState(true);
  const [touched, setTouched] = useState<
    Partial<Record<keyof WithdrawalReportFormErrors, boolean>>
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

  const update = <K extends keyof WithdrawalReportFormValues>(
    key: K,
    value: WithdrawalReportFormValues[K],
  ) => {
    setValues((prev) => {
      const next = { ...prev, [key]: value };
      onChange?.(next);
      return next;
    });
  };

  const markTouched = (field: keyof WithdrawalReportFormErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const removePhoto = (index: number) => {
    update(
      "photos",
      values.photos.filter((_, i) => i !== index),
    );
  };

  const handleFilesSelect = (files: File[]) => {
    update("photos", mergePhotos(values.photos, files));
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
        setTouched({ address: true, date: true, weight: true });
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

  const showError = (field: keyof WithdrawalReportFormErrors) =>
    submittedFlag || touched[field] ? currentErrors[field] : undefined;

  const showChips = showMeta && (!!values.type || !!values.status);
  const showSubmitted = showMeta && !!values.submitted;
  const showDeadline = showMeta && !!values.edit_deadline && showDeadlineInfo;

  return (
    <div className="flex flex-col gap-4 w-full">
      
      {showChips && values.status && (
           <div><Badge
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
            /></div> 
          )}
     
      {showSubmitted && (
        <p className="text-light-gray-5">Отчет подан {values.submitted}</p>
      )}

      {showDeadline && (
        <InfoBox variant="info" onClose={() => setShowDeadlineInfo(false)}>
          Редактирование доступно до {values.edit_deadline} включительно
        </InfoBox>
      )}

      <FormSelect
        disabled={disabled}
        label="Адрес магазина"
        placeholder="Выберите магазин"
        options={
          showMeta && values.address ? [values.address] : mockStores
        }
        value={values.address?.value || ""}
        onChange={(val) => {
          const store = mockStores.find((s) => s.value === val);
          update("address", store ?? values.address);
          markTouched("address");
        }}
        error={showError("address")}
      />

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

      <div className="flex flex-col gap-2 shrink-0">
        <FormFileUpload
          disabled={disabled}
          label="Акт (1 файл)"
          buttonText="Прикрепить акт"
          mode="document"
          onFilesSelect={(files) => update("actFile", files[0] || null)}
          gap={"mr-3.5"}
        />
        {values.actFile && (
          <AttachedFile
            file={values.actFile}
            src={paper}
            onRemove={disabled ? () => {} : () => update("actFile", null)}
          />
        )}
      </div>

      <FormFileUpload
        disabled={disabled}
        label={
          <>
            Фото (до 3-х штук, необязательно)
          </>
        }
        buttonText="Прикрепить фото"
        mode="image"
        icon="image"
        onFilesSelect={handleFilesSelect}
        gap={"mr-3"}
      />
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