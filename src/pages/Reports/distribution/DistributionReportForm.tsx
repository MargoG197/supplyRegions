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
import { DariEduRequestsWidget } from "@/widgets/Requests/DariEduRequestsWidget";
import { formatDateInput } from "@/lib/formatDate";
import { mergePhotos } from "@/shared/utils/helperFunctions";
import { IReportsData, RequestItem } from "@/shared/types/constants";
import paper from "@/assets/paper.jpg";
import { Badge } from "@/shared/ui/Badge";

export interface DistributionReportFormValues
  extends Omit<IReportsData, "id"> {
  id?: string;
  requests: RequestItem[];
  actFile: File | null;
  photos: File[];
  numberOfFamilyMembers: string;
}

export type DistributionReportFormErrors = Partial<
  Record<"date" | "weight" | "sets" | "numberOfFamilyMembers", string>
>;

export interface DistributionReportFormRef {
  submit: () => void;
  getValues: () => DistributionReportFormValues;
  reset: () => void;
}

const EMPTY_VALUES: DistributionReportFormValues = {
  date: "",
  weight: "",
  sets: "",
  numberOfFamilyMembers: "",
  actFile: null,
  photos: [],
  requests: [],
  type: undefined,
  status: undefined,
  submitted: "",
  edit_deadline: null,
};

const validateValues = (
  values: DistributionReportFormValues,
): DistributionReportFormErrors => {
  const next: DistributionReportFormErrors = {};
  if (!values.date?.trim()) next.date = "Укажите дату";
  if (!values.weight?.trim()) next.weight = "Укажите вес";
  if (!values.sets?.trim()) next.sets = "Укажите число наборов";
  if (!values.numberOfFamilyMembers?.trim())
    next.numberOfFamilyMembers = "Укажите количество человек";
  return next;
};

interface DistributionReportFormProps {
  initialValues?: DistributionReportFormValues;
  disabled?: boolean;
  onSubmit: (values: DistributionReportFormValues) => void;
  onChange?: (values: DistributionReportFormValues) => void;
  onValidChange?: (isValid: boolean) => void;
  showInfoBox?: boolean;
}

export const DistributionReportForm = forwardRef<
  DistributionReportFormRef,
  DistributionReportFormProps
>(function DistributionReportForm(
  {
    initialValues,
    disabled = false,
    onSubmit,
    onChange,
    onValidChange,
    showInfoBox = true,
  },
  ref,
) {
  const [values, setValues] = useState<DistributionReportFormValues>(
    initialValues ?? EMPTY_VALUES,
  );
  const [showInfo, setShowInfo] = useState(showInfoBox);
  const [showDeadlineInfo, setShowDeadlineInfo] = useState(true);
  const [touched, setTouched] = useState<
    Partial<Record<keyof DistributionReportFormErrors, boolean>>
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

  const update = <K extends keyof DistributionReportFormValues>(
    key: K,
    value: DistributionReportFormValues[K],
  ) => {
    setValues((prev) => {
      const next = { ...prev, [key]: value };
      onChange?.(next);
      return next;
    });
  };

  const markTouched = (field: keyof DistributionReportFormErrors) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
  };

  const removePhoto = (index: number) => {
    update(
      "photos",
      values.photos.filter((_, i) => i !== index),
    );
  };

  const handleFilesSelect = (files: File[]) => {
    update("photos", mergePhotos(values.photos, files, 9));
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
        setTouched({
          date: true,
          weight: true,
          sets: true,
          numberOfFamilyMembers: true,
        });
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

  const showError = (field: keyof DistributionReportFormErrors) =>
    submittedFlag || touched[field] ? currentErrors[field] : undefined;

  const isCreation = !values.id;
  const showChips = !!values.type || !!values.status;
  const showSubmitted = !isCreation && !!values.submitted;
  const showDeadline =
    !isCreation && !!values.edit_deadline && showDeadlineInfo;
  const showYellowInfo = !disabled && showInfo;

  return (
    <div className="flex flex-col gap-3 w-full">
      <div className="px-4 py-5 flex flex-col gap-3 w-full bg-light-gray-white rounded-m">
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

        {showYellowInfo && (
          <YellowInfoBox
            className="text-left"
            onClose={() => setShowInfo(false)}
          >
            <p className="tracking-normal">
              Если ваша раздача длилась несколько дней, укажите последний день
              раздачи
            </p>
          </YellowInfoBox>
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
        <FormInput
          label="Общее число наборов, шт"
          placeholder="0"
          value={values.sets ?? ""}
          onChange={(e) => {
            update("sets", e.target.value);
            markTouched("sets");
          }}
          hint="Например, 22"
          mode="integer"
          step="1"
          disabled={disabled}
          externalError={showError("sets")}
        />
      </div>

      <div className="px-4 py-5 flex flex-col gap-3 w-full bg-light-gray-white rounded-m">
        <FormInput
          label="Общее количество человек по ведомости"
          placeholder="0"
          value={values.numberOfFamilyMembers}
          onChange={(e) => {
            update("numberOfFamilyMembers", e.target.value);
            markTouched("numberOfFamilyMembers");
          }}
          hint="Например, 36"
          mode="integer"
          step="1"
          disabled={disabled}
          externalError={showError("numberOfFamilyMembers")}
        />
        <DariEduRequestsWidget
          key={values.id ?? "new"}
          disabled={disabled}
          initialRequests={values.requests}
          onSave={(cards: RequestItem[]) => update("requests", cards)}
        />
      </div>

      <div className="px-4 py-5 flex flex-col gap-3 w-full bg-light-gray-white rounded-m">
        <div className="flex flex-col gap-3">
          <FormFileUpload
            label="Ведомость (1 файл)"
            buttonText="Прикрепить ведомость"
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
          label={<>Фото (до 9-х штук)</>}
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
    </div>
  );
});