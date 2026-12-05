import { useState } from "react";
import CloseIcon from "~assets/icons/close.svg?react";
import { PreviewModal, PreviewItem } from "@/shared/ui/PreviewModal";

interface AttachedFileProps {
  src: string;
  file: File; 
  onRemove: () => void;
  name?: string;
  type?: string;
  files?: PreviewItem[];
  index?: number;
  disablePreview?: boolean;
}

export const AttachedFile = ({
  src,
  file,
  onRemove,
  name,
  type,
  files,
  index = 0,
  disablePreview = false,
}: AttachedFileProps) => {
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(index);
  const [localUrl, setLocalUrl] = useState<string>("");

  const handleOpen = () => {
    if (disablePreview) return;
    
    // Создаем URL только при первом клике
    if (!localUrl) {
      setLocalUrl(URL.createObjectURL(file));
    }
    
    setCurrentIndex(index);
    setIsPreviewOpen(true);
  };

  const items: PreviewItem[] = files && files.length > 0
    ? files
    : [{
        src: localUrl,
        name: name || file.name,
        type: type || file.type,
      }];

  return (
    <>
      <div
        className="relative w-28.5 h-28.5 shrink-0 rounded-xs overflow-hidden bg-light-gray-2 dark:bg-light-gray-6 group cursor-pointer"
        onClick={handleOpen}
        role={disablePreview ? undefined : "button"}
        tabIndex={disablePreview ? undefined : 0}
        onKeyDown={
          disablePreview
            ? undefined
            : (e) => {
                if (e.key === "Enter" || e.key === " ") {
                  e.preventDefault();
                  handleOpen();
                }
              }
        }
      >
        <img src={src} alt="Документ" className="w-full h-full object-cover" />

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center bg-light-gray-1/40 hover:bg-light-gray-1/60 rounded-full transition-colors backdrop-blur-sm"
          aria-label="Удалить файл"
        >
          <CloseIcon className="w-3.5 h-3.5 text-light-gray-7-logo" />
        </button>
      </div>

      <PreviewModal
        isOpen={isPreviewOpen}
        onOpenChange={setIsPreviewOpen}
        items={items}
        index={currentIndex}
        onIndexChange={setCurrentIndex}
      />
    </>
  );
};