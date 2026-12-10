import {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useState,
} from "react";
import { FormInput } from "@/shared/ui/Form/FormInput";
import { FormFileUpload } from "@/shared/ui/Form/FormFileUpload";
import { AttachedFile } from "@/shared/ui/Form/AttachedFile";
import { AttachedPhoto } from "@/shared/ui/Form/AttachedPhoto";
import { YellowInfoBox, InfoBox } from "@/shared/ui/InfoBox";
import { StockInfo } from "@/shared/ui/StockInfo";
import { formatDateInput } from "@/lib/formatDate";
import { mergePhotos } from "@/shared/utils/helperFunctions";
import { IReportsData } from "@/shared/types/constants";
import paper from "@/assets/paper.jpg";
import { Badge } from "@/shared/ui/Badge";

export interface InfoLetterReportFormValues {
  id?: string;
  type?: IReportsData["type"];
  status?: IReportsData["status"];
  submitted?: string;
  edit_deadline?: string | null;
  /** Фактическое число наборов — считается автоматически, только для чтения. */
  sets?: string;

  date: string;
  weight: string;
  actFile: File | null;
  photos: File[];
}

export type InfoLetterReportFormErrors = Partial<
  Record<"date" | "weight", string>
>;

export interface InfoLetterReportFormRef {
  submit: () => void;
  getValues: () => InfoLetterReportFormValues;
  reset: () => void;
}

const EMPTY_VALUES: InfoLetterReportFormValues = {
  date: "",
  weight: "",
  actFile: null,
  photos: [],
};

const validateValues = (
  values: InfoLetterReportFormValues,
): InfoLetterReportFormErrors => {
  const next: InfoLetterReportFormErrors = {};
  if (!values.date?.trim()) next.date = "Укажите дату";
  if (!values.weight?.trim()) next.weight = "Укажите вес";
  return next;
};

interface InfoLetterReportFormProps {
  initialValues?: InfoLetterReportFormValues;
  disabled?: boolean;
  onSubmit: (values: InfoLetterReportFormValues) => void;
  onChange?: (values: InfoLetterReportFormValues) => void;
  onValidChange?: (isValid: boolean) => void;
  /** Чипы/«Отчет подан»/дедлайн — только для существующего отчёта. */
  showMeta?: boolean;
}

export const InfoLetterReportForm = forwardRef<
  InfoLetterReportFormRef,
  InfoLetterReportFormProps
>(function InfoLetterReportForm(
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
  const [values, setValues] = useState<InfoLetterReportFormValues>(
    initialValues ?? EMPTY_VALUES,
  );
  const [showDeadlineInfo, setShowDeadlineInfo] = useState(true);
  const [touched, setTouched] = useState<
    Partial<Record<keyof InfoLetterReportFormErrors, boolean>>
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

  const update = <K extends keyof InfoLetterReportFormValues>(
    key: K,
    value: InfoLetterReportFormValues[K],
  ) => {
    setValues((prev) => {
      const next = { ...prev, [key]: value };
      onChange?.(next);
      return next;
    });
  };

  const markTouched = (field: keyof InfoLetterReportFormErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const removePhoto = (index: number) => {
    update(
      "photos",
      values.photos.filter((_, i) => i !== index),
    );
  };

  const handleFilesSelect = (files: File[]) => {
    update("photos", mergePhotos(values.photos, files, 3));
  };

  const photoItems = useMemo(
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
        setTouched({ date: true, weight: true });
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

  const showError = (field: keyof InfoLetterReportFormErrors) =>
    submittedFlag || touched[field] ? currentErrors[field] : undefined;

  const showChips = showMeta && (!!values.type || !!values.status);
  const showSubmitted = showMeta && !!values.submitted;
  const showDeadline =
    showMeta && !!values.edit_deadline && showDeadlineInfo;

  return (
    <div className="px-4 py-5 flex flex-col gap-4 w-full bg-light-gray-white rounded-m">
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
        label="Дата раздачи"
        placeholder="ДД.ММ.ГГГГ"
        value={values.date}
        onChange={(e) => {
          update("date", formatDateInput(e.target.value));
          markTouched("date");
        }}
        hint="Корректный формат ДД.ММ.ГГГГ"
        inputMode="numeric"
        mode="date"
        disabled={disabled}
        externalError={showError("date")}
      />

      <div className="flex gap-3">
        <StockInfo weight="124.4" />
        <FormInput
          label="Вес, кг"
          placeholder="0.0"
          value={values.weight}
          onChange={(e) => {
            update("weight", e.target.value);
            markTouched("weight");
          }}
          hint="Например, 120.5"
          mode="weight"
          step="0.1"
          disabled={disabled}
          externalError={showError("weight")}
        />
      </div>

      <div className="flex flex-col text-start gap-1.5">
        <YellowInfoBox className="text-left">
          <div>
            <div className="font-headline-h2">{values.sets || "—"} шт</div>
            <p className="tracking-normal">Фактическое число наборов</p>
          </div>
        </YellowInfoBox>
        <p className="font-caption-regular text-light-error-red">
          Считается автоматически
        </p>
      </div>

      <div className="flex flex-col gap-3">
        <FormFileUpload
          label="Инфописьмо (1 файл)"
          buttonText="Прикрепить инфописьмо"
          mode="document"
          disabled={disabled}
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
        label={<>Фото (до 3-х штук, необязательно)</>}
        buttonText="Прикрепить фото"
        mode="image"
        icon="image"
        disabled={disabled}
        onFilesSelect={handleFilesSelect}
        gap={"mr-3"}
      />
      {values.photos.length > 0 && (
        <div className="flex gap-2 flex-wrap">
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