import { useEffect, useState } from 'react';
import CloseIcon from '~assets/icons/close.svg?react';
import { PreviewModal, PreviewItem } from "@/shared/ui/PreviewModal";

interface AttachedPhotoProps {
  file: File;
  onRemove: () => void;
  files?: PreviewItem[];
  index?: number;
  disablePreview?: boolean;
}

export const AttachedPhoto = ({
  file,
  onRemove,
  files,
  index = 0,
  disablePreview = false,
}: AttachedPhotoProps) => {
  const [previewUrl, setPreviewUrl] = useState<string>('');
  const [isLoading, setIsLoading] = useState(true);
  const [hasError, setHasError] = useState(false);
  const [isPreviewOpen, setIsPreviewOpen] = useState(false);
  const [currentIndex, setCurrentIndex] = useState(index);

   useEffect(() => {
    const url = URL.createObjectURL(file);
    
    const timer = setTimeout(() => {
      setPreviewUrl(url);
    }, 0);

    return () => {
      clearTimeout(timer);
      URL.revokeObjectURL(url);
    };
  }, [file]);

  const handleOpen = () => {
    if (disablePreview) return;
    setCurrentIndex(index);
    setIsPreviewOpen(true);
  };

  const items: PreviewItem[] = files && files.length > 0
    ? files
    : [{ src: previewUrl, name: file.name, type: file.type }];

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
        {isLoading && !hasError && (
          <div className="absolute inset-0 flex items-center justify-center">
            <div className="w-6 h-6 border-4 border-t-transparent border-light-green-9 rounded-full animate-spin" />
          </div>
        )}

        {hasError && (
          <div className="absolute inset-0 flex items-center justify-center bg-light-gray-3 text-light-gray-5 text-center text-xs p-2">
            Не удалось загрузить
          </div>
        )}

        {previewUrl && (
          <img
            src={previewUrl}
            alt=""
            className={`w-full h-full object-cover transition-opacity duration-300 ${
              isLoading || hasError ? 'opacity-0' : 'opacity-100'
            }`}
            onLoad={() => setIsLoading(false)}
            onError={() => {
              setIsLoading(false);
              setHasError(true);
            }}
          />
        )}

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            onRemove();
          }}
          className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center bg-light-gray-1/40 hover:bg-light-gray-1/60 rounded-full transition-colors backdrop-blur-sm"
          aria-label="Удалить фото"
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