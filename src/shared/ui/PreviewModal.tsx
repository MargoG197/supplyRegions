import { useEffect, useState } from "react";
import { BaseView } from "@/shared/ui/BaseView";
import ChevronLeftIcon from "~assets/icons/chevron.left.svg?react";
import classNames from "classnames";
import paper from "@/assets/paper.jpg";
import { Modal } from "./Modal/Modal";

export interface PreviewItem {
  src: string;
  name?: string;
  type?: string;
  size?: number;
  date?: string;
  thumb?: string;
}

interface PreviewModalProps {
  isOpen: boolean;
  onOpenChange: React.Dispatch<React.SetStateAction<boolean>>;
  items: PreviewItem[];
  index: number;
  onIndexChange: (index: number) => void;
}

const getKind = (src: string, type?: string): "image" | "pdf" | "other" => {
  const t = (type || "").toLowerCase();
  if (t.startsWith("image/")) return "image";
  if (t === "application/pdf") return "pdf";
  const ext = src.split(".").pop()?.toLowerCase() || "";
  if (["jpg", "jpeg", "png", "webp", "gif", "heic", "heif"].includes(ext))
    return "image";
  if (ext === "pdf") return "pdf";
  return "other";
};

// const formatSize = (bytes?: number) => {
//   if (!bytes) return "";
//   if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} КБ`;
//   return `${(bytes / (1024 * 1024)).toFixed(1)} МБ`;
// };

export const PreviewModal = ({
  isOpen,
  onOpenChange,
  items,
  index,
  onIndexChange,
}: PreviewModalProps) => {
  const total = items.length;
  const current = items[index];
  const canPrev = index > 0;
  const canNext = index < total - 1;

  const [imgError, setImgError] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setImgError(false);
    }, 0);
    return () => clearTimeout(timer);
  }, [index]);

  useEffect(() => {
    if (!isOpen) return;
    const handler = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" && index > 0) onIndexChange(index - 1);
      if (e.key === "ArrowRight" && index < items.length - 1)
        onIndexChange(index + 1);
      if (e.key === "Escape") onOpenChange(false);
    };
    window.addEventListener("keydown", handler);
    return () => window.removeEventListener("keydown", handler);
  }, [isOpen, index, items.length, onIndexChange, onOpenChange]);

  if (!current) return null;

  const title = `${index + 1} из ${total}`;
  const goPrev = () => canPrev && onIndexChange(index - 1);
  const goNext = () => canNext && onIndexChange(index + 1);

  // Ширина одного слайда и зазор между слайдами (в vw)
  const SLIDE_WIDTH_VW = 90;
  const SLIDE_GAP_VW = 2; // ~0.5rem при 400px ширины экрана; подгони под дизайн

  // Сдвиг ленты: каждый шаг = ширина слайда + зазор, плюс центрирование
  const translateX =
    -(index * (SLIDE_WIDTH_VW + SLIDE_GAP_VW)) + (100 - SLIDE_WIDTH_VW) / 2;

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
      <BaseView title={title} onOpenChange={onOpenChange} showOnBack={true}>
        <div className="flex flex-col w-full h-full bg-light-gray-white rounded-m overflow-hidden py-5">
          <div className="relative w-full overflow-hidden flex items-center bg-light-gray-white">
            {/* Лента со слайдами */}
            <div
              className="flex h-full transition-transform duration-300 space-x-2 ease-out"
              style={{
                transform: `translateX(${translateX}vw)`,
              }}
            >
              {items.map((item, i) => {
                const itemKind = getKind(item.src, item.type);
                const isImage = itemKind === "image" || itemKind === "other";
                const isCurrent = i === index;

                return (
                  <div
                    key={`${item.src}-${i}`}
                    className="relative flex-1 w-full h-[67.5vh] shrink-0 flex items-center bg-light-gray-1 rounded-xs justify-center"
                    style={{
                      width: `${SLIDE_WIDTH_VW}vw`,
                      marginRight: `${SLIDE_GAP_VW}vw`,
                    }}
                  >
                    <div
                      className={classNames(
                        "w-full h-full flex items-center justify-center",
                        isCurrent ? "opacity-100" : "opacity-40",
                      )}
                    >
                      {isImage && !imgError && (
                        <img
                          src={item.src}
                          alt={item.name || ""}
                          className="max-w-full max-h-full object-contain rounded-m"
                          onError={
                            isCurrent ? () => setImgError(true) : undefined
                          }
                        />
                      )}
                      {isImage && isCurrent && imgError && (
                        <div className="flex flex-col h-full w-full items-center justify-center gap-3 text-center px-6">
                          <p className="text-light-gray-5 text-center">
                            Не удалось загрузить фото
                          </p>
                        </div>
                      )}
                      {itemKind === "pdf" && (
                        <iframe
                          src={item.src}
                          title={item.name || "PDF"}
                          className="w-full h-full rounded-m border-0"
                        />
                      )}
                    </div>
                  </div>
                );
              })}
            </div>

            {/* Стрелки навигации */}
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={!canPrev}
                  className="absolute left-6 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-full bg-light-gray-white/80 hover:bg-light-gray-white backdrop-blur-sm disabled:opacity-0 z-20 shadow-[0_2px_8px_rgba(0,0,0,0.25)]"
                  aria-label="Предыдущий файл"
                >
                  <ChevronLeftIcon className="w-10 h-10 text-light-gray-7-logo" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={!canNext}
                  className="absolute right-9 top-1/2 -translate-y-1/2 flex items-center justify-center rounded-full bg-light-gray-white/80 hover:bg-light-gray-white backdrop-blur-sm disabled:opacity-0 z-20 shadow-[0_2px_8px_rgba(0,0,0,0.25)]"
                  aria-label="Следующий файл"
                >
                  <ChevronLeftIcon className="w-10 h-10 text-light-gray-7-logo rotate-180" />
                </button>
              </>
            )}
          </div>

          {/* === НИЖНЯЯ ПАНЕЛЬ: ИНФО + МИНИАТЮРЫ === */}
          <div className="shrink-0 pt-4 bg-light-gray-white dark:bg-light-gray-black dark:border-light-gray-6 px-4">
            <div className="mb-4">
              <p className="font-bodytext-regular text-light-gray-black dark:text-light-gray-white truncate">
                {current.name || "Файл"}
              </p>
              <div className="flex items-center gap-2 text-light-gray-5 dark:text-light-gray-4 font-caption-regular">
                {<span>3.4 МБ</span>}
                {<span>7 окт., 14:22</span>}
              </div>
            </div>

            {/* Миниатюры для навигации */}
            {total >= 1 && (
              <div className="flex gap-3 overflow-x-auto">
                {items.map((item, i) => {
                  const isImage = getKind(item.src, item.type) === "image";
                  return (
                    <button
                      key={`${item.src}-${i}`}
                      type="button"
                      onClick={() => onIndexChange(i)}
                      className={classNames(
                        "relative w-15.5 h-15.5 shrink-0 rounded-xs overflow-hidden border-2 transition-colors",
                        i === index
                          ? "border-light-brand-green"
                          : "border-transparent opacity-60 hover:opacity-100",
                      )}
                    >
                      <img
                        src={isImage ? item.src : item.thumb || paper}
                        alt=""
                        className="w-full h-full object-cover"
                      />
                    </button>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </BaseView>
    </Modal>
  );
};
