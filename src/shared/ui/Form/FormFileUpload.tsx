import { useRef, ChangeEvent } from "react";
import classNames from "classnames";
import ClipIcon from "~assets/icons/paper.clip.svg?react";
import CameraIcon from "~assets/icons/camera.svg?react";

type FileMode = "document" | "image";
type BorderColor = "border-light-brand-green" | "border-light-error-red border-2"

interface FormFileUploadProps {
  label: React.ReactNode;
  buttonText: string;
  /** Режим: document (PDF, Word, Excel) или image (JPEG, PNG, HEIC) */
  mode?: FileMode;
  icon?: FileMode;
  /** Максимальное количество файлов (для фото = 3, для акта = 1) */
  maxFiles?: number;
  /** Колбэк при выборе файлов */
  onFilesSelect?: (files: File[]) => void;
  gap?: string;
  className?: string;
  borderColor?: BorderColor;
  disabled?: boolean;
}

// Предустановленные настройки для каждого режима

export const FormFileUpload = ({
  label,
  buttonText,
  mode = "document",
  icon = "document",
  maxFiles,
  onFilesSelect,
  gap,
  className,
  borderColor = "border-light-brand-green",
  disabled = false,
}: FormFileUploadProps) => {
  const fileInputRef = useRef<HTMLInputElement>(null);

  const MODE_CONFIG = {
    document: {
      icon: icon === "document" ? <ClipIcon /> : <CameraIcon />,
      accept:
        ".pdf,.doc,.docx,.xls,.xlsx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document,application/vnd.ms-excel,application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
      multiple: false,
    },
    image: {
      icon: icon === "document" ? <ClipIcon /> : <CameraIcon />,
      accept: "image/*",
      multiple: true,
    },
  };

  const config = MODE_CONFIG[mode];

  const handleButtonClick = () => {
    fileInputRef.current?.click();
  };

  const handleFileChange = (e: ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files.length > 0) {
      let files = Array.from(e.target.files);

      if (maxFiles && files.length > maxFiles) {
        files = files.slice(0, maxFiles);
      }

      onFilesSelect?.(files);
      e.target.value = "";
    }
  };

  return (
    <div className={classNames("flex flex-col gap-1.5 items-start", className) }>
      <label className="font-caption-regular text-light-gray-black dark:text-light-gray-1">
        {label}
      </label>

      <input
        disabled={disabled}
        type="file"
        ref={fileInputRef}
        onChange={handleFileChange}
        className="hidden"
        accept={config.accept}
        multiple={config.multiple}
      />

      <button
        type="button"
        onClick={handleButtonClick}
        disabled={disabled}
        className={classNames(
          "w-fit h-10.75 pl-4.5 pr-4 flex items-center justify-start rounded-xs transition-colors",
          "bg-transparent border ",
          disabled ? "text-light-gray-3 cursor-not-allowed" : "cursor-pointer text-light-gray-black dark:text-light-gray-white hover:bg-green-50 dark:hover:bg-green-900/20 active:scale-[0.99]",
          borderColor,
        )}
      >
        <div
          className={classNames(
            "shrink-0  dark:text-light-gray-white",
            disabled && 'text-light-gray-4',
            gap,
          )}
        >
          {config.icon}
        </div>
        <span className="font-bodytext-regular">{buttonText}</span>
      </button>
    </div>
  );
};
