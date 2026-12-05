import { useEffect } from "react";
import { BaseView } from "@/shared/ui/BaseView";
import ChevronLeftIcon from "~assets/icons/chevron.left.svg?react";
import classNames from "classnames";
import paper from "@/assets/paper.jpg"; // Заглушка для файлов
import { Modal } from "./Modal/Modal";

export interface PreviewItem {
  src: string;
  name?: string;
  type?: string;
  /** Опционально: размер файла в байтах */
  size?: number;
  /** Опционально: дата добавления (готовая строка) */
  date?: string;
  /** Опционально: картинка-заглушка для миниатюры (для файлов) */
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
  if (["jpg", "jpeg", "png", "webp", "gif", "heic", "heif"].includes(ext)) return "image";
  if (ext === "pdf") return "pdf";
  return "other";
};

const formatSize = (bytes?: number) => {
  if (!bytes) return "";
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} КБ`;
  return `${(bytes / (1024 * 1024)).toFixed(1)} МБ`;
};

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

  const goPrev = () => canPrev && onIndexChange(index - 1);
  const goNext = () => canNext && onIndexChange(index + 1);

  // Управление стрелками клавиатуры
useEffect(() => {
  if (!isOpen) return;

  const handler = (e: KeyboardEvent) => {
    if (e.key === "ArrowLeft" && index > 0) {
      onIndexChange(index - 1);
    }
    if (e.key === "ArrowRight" && index < items.length - 1) {
      onIndexChange(index + 1);
    }
    if (e.key === "Escape") {
      onOpenChange(false);
    }
  };

  window.addEventListener("keydown", handler);
  return () => window.removeEventListener("keydown", handler);
}, [isOpen, index, items.length, onIndexChange, onOpenChange]);

  if (!current) return null;

  const kind = getKind(current.src, current.type);
  const isHeic = /\.(heic|heif)$/i.test(current.src);
  const title = `${index + 1} из ${total}`;

  return (
    <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
      <BaseView title={title} onOpenChange={onOpenChange} showOnBack={true}>
        <div className="flex flex-col w-full h-full bg-light-gray-white rounded-m">
          {/* === ОСНОВНОЙ ПРОСМОТР === */}
          <div className="relative flex-1 w-full flex items-center justify-center overflow-hidden p-4">
            <div className="w-full h-full flex items-center justify-center overflow-auto">
              {kind === "image" && !isHeic && (
                <img
                  src={current.src}
                  alt={current.name || ""}
                  className="max-w-full max-h-full object-contain rounded-m"
                />
              )}
              {kind === "image" && isHeic && (
                <div className="flex flex-col items-center gap-3 text-center">
                  <p className="text-light-gray-5">
                    Формат HEIC не поддерживается предпросмотром браузера.
                  </p>
                </div>
              )}
              {kind === "pdf" && (
                <iframe
                  src={current.src}
                  title={current.name || "PDF"}
                  className="w-full h-full rounded-m border-0"
                />
              )}
              {kind === "other" && (
                <div className="flex flex-col items-center gap-3 text-center">
                  <p className="text-light-gray-5">
                    Предпросмотр для этого формата недоступен.
                  </p>
                </div>
              )}
            </div>
            {total > 1 && (
              <>
                <button
                  type="button"
                  onClick={goPrev}
                  disabled={!canPrev}
                  className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-light-gray-white hover:bg-light-gray-white/80 backdrop-blur-sm disabled:opacity-70 disabled:cursor-default"
                  aria-label="Предыдущий файл"
                >
                  <ChevronLeftIcon className="w-5 h-5 text-light-gray-7-logo" />
                </button>
                <button
                  type="button"
                  onClick={goNext}
                  disabled={!canNext}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-light-gray-white hover:bg-light-gray-white/80 backdrop-blur-sm disabled:opacity-30 disabled:cursor-default"
                  aria-label="Следующий файл"
                >
                  <ChevronLeftIcon className="w-5 h-5 text-light-gray-7-logo rotate-180" />
                </button>
              </>
            )}
          </div>

          {/* === НИЖНЯЯ ПАНЕЛЬ: ИНФО + МИНИАТЮРЫ === */}
          <div className="shrink-0 bg-light-gray-white dark:bg-light-gray-black border-t border-light-gray-2 dark:border-light-gray-6 px-4 py-3">
            {/* Информация о файле */}
            <div className="mb-3">
              <p className="font-bodytext-regular text-light-gray-black dark:text-light-gray-white truncate">
                {current.name || "Файл"}
              </p>
              <div className="flex items-center gap-2 text-light-gray-5 dark:text-light-gray-4 font-caption-regular mt-1">
                {current.size && <span>{formatSize(current.size)}</span>}
                {current.size && current.date && <span>•</span>}
                {current.date && <span>{current.date}</span>}
              </div>
            </div>

            {/* Миниатюры для навигации */}
            {total > 1 && (
              <div className="flex gap-2 overflow-x-auto pb-1">
                {items.map((item, i) => {
                  const isImage = getKind(item.src, item.type) === "image";
                  return (
                    <button
                      key={`${item.src}-${i}`}
                      type="button"
                      onClick={() => onIndexChange(i)}
                      className={classNames(
                        "relative w-14 h-14 shrink-0 rounded-xs overflow-hidden border-2 transition-colors",
                        i === index
                          ? "border-light-brand-green"
                          : "border-transparent opacity-60 hover:opacity-100"
                      )}
                    >
                      {/* Для фото рендерим само фото, для файлов — заглушку */}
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





// import { useEffect } from "react";
// import { BaseView } from "@/shared/ui/BaseView";
// import ChevronLeftIcon from "~assets/icons/chevron.left.svg?react";
// import classNames from "classnames";
// import paper from "@/assets/paper.jpg";
// import { Modal } from "./Modal/Modal";

// export interface PreviewItem {
//   src: string;
//   name?: string;
//   type?: string;
//   size?: number;
//   date?: string;
//   thumb?: string;
// }

// interface PreviewModalProps {
//   isOpen: boolean;
//   onOpenChange: React.Dispatch<React.SetStateAction<boolean>>;
//   items: PreviewItem[];
//   index: number;
//   onIndexChange: (index: number) => void;
// }

// const getKind = (src: string, type?: string): "image" | "pdf" | "other" => {
//   const t = (type || "").toLowerCase();
//   if (t.startsWith("image/")) return "image";
//   if (t === "application/pdf") return "pdf";
//   const ext = src.split(".").pop()?.toLowerCase() || "";
//   if (["jpg", "jpeg", "png", "webp", "gif", "heic", "heif"].includes(ext)) return "image";
//   if (ext === "pdf") return "pdf";
//   return "other";
// };

// const formatSize = (bytes?: number) => {
//   if (!bytes) return "";
//   if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} КБ`;
//   return `${(bytes / (1024 * 1024)).toFixed(1)} МБ`;
// };

// export const PreviewModal = ({
//   isOpen,
//   onOpenChange,
//   items,
//   index,
//   onIndexChange,
// }: PreviewModalProps) => {
//   const total = items.length;
//   const current = items[index];
//   const canPrev = index > 0;
//   const canNext = index < total - 1;

//   const goPrev = () => canPrev && onIndexChange(index - 1);
//   const goNext = () => canNext && onIndexChange(index + 1);

//   useEffect(() => {
//     if (!isOpen) return;

//     const handler = (e: KeyboardEvent) => {
//       if (e.key === "ArrowLeft" && index > 0) {
//         onIndexChange(index - 1);
//       }
//       if (e.key === "ArrowRight" && index < items.length - 1) {
//         onIndexChange(index + 1);
//       }
//       if (e.key === "Escape") {
//         onOpenChange(false);
//       }
//     };

//     window.addEventListener("keydown", handler);
//     return () => window.removeEventListener("keydown", handler);
//   }, [isOpen, index, items.length, onIndexChange, onOpenChange]);

//   if (!current) return null;

//   const kind = getKind(current.src, current.type);
//   const isHeic = /\.(heic|heif)$/i.test(current.src);
//   const title = `${index + 1} из ${total}`;

//   const nextItem = items[index + 1];

//   return (
//     <Modal isOpen={isOpen} onOpenChange={onOpenChange}>
//       <BaseView title={title} onOpenChange={onOpenChange} showOnBack={true}>
//         <div className="flex flex-col w-full h-full bg-light-gray-white rounded-m">
//             {/* === ОСНОВНОЙ ПРОСМОТР === */}
//           <div className="relative flex-1 w-full flex items-center justify-center overflow-hidden py-4">
            
//             {/* ТЕКУЩИЙ ЭЛЕМЕНТ (чуть уже, чтобы было видно следующий) */}
//             <div className="w-[89%] h-full flex items-center justify-center overflow-auto">
//               {kind === "image" && !isHeic && (
//                 <img
//                   src={current.src}
//                   alt={current.name || ""}
//                   className="max-w-full max-h-full object-contain rounded-m"
//                 />
//               )}
//               {kind === "image" && isHeic && (
//                 <div className="flex flex-col items-center gap-3 text-center">
//                   <p className="text-light-gray-5">
//                     Формат HEIC не поддерживается предпросмотром браузера.
//                   </p>
//                 </div>
//               )}
//               {kind === "pdf" && (
//                 <iframe
//                   src={current.src}
//                   title={current.name || "PDF"}
//                   className="w-full h-full rounded-m border-0"
//                 />
//               )}
//               {kind === "other" && (
//                 <div className="flex flex-col items-center gap-3 text-center">
//                   <p className="text-light-gray-5">
//                     Предпросмотр для этого формата недоступен.
//                   </p>
//                 </div>
//               )}
//             </div>

//             {/* ВЫГЛЯДЫВАЮЩИЙ СЛЕДУЮЩИЙ ЭЛЕМЕНТ (абсолютно позиционирован справа) */}
//             {canNext && nextItem && (
//               <div 
//                 className="absolute top-1/2 -translate-y-1/2 left-[96%] w-[50%] h-[90%] pointer-events-none rounded-m" 
//               >
//                 {getKind(nextItem.src, nextItem.type) === "image" && !/\.(heic|heif)$/i.test(nextItem.src) ? (
//                   <img
//                     src={nextItem.src}
//                     alt=""
//                     className="w-full h-full object-contain rounded-m"
//                   />
//                 ) : (
//                    <div className="w-full h-full bg-light-gray-2 rounded-m" />
//                 )}
//               </div>
//             )}

//             {/* Стрелки */}
//             {total > 1 && (
//               <>
//                 <button
//                   type="button"
//                   onClick={goPrev}
//                   disabled={!canPrev}
//                   className="absolute left-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-light-gray-white hover:bg-light-gray-white/80 backdrop-blur-sm disabled:opacity-30 disabled:cursor-default shadow-md z-10"
//                   aria-label="Предыдущий файл"
//                 >
//                   <ChevronLeftIcon className="w-5 h-5 text-light-gray-7-logo" />
//                 </button>
//                 <button
//                   type="button"
//                   onClick={goNext}
//                   disabled={!canNext}
//                   className="absolute right-2 top-1/2 -translate-y-1/2 w-10 h-10 flex items-center justify-center rounded-full bg-light-gray-white hover:bg-light-gray-white/80 backdrop-blur-sm disabled:opacity-30 disabled:cursor-default shadow-md z-10"
//                   aria-label="Следующий файл"
//                 >
//                   <ChevronLeftIcon className="w-5 h-5 text-light-gray-7-logo rotate-180" />
//                 </button>
//               </>
//             )}
//           </div>

//           {/* === НИЖНЯЯ ПАНЕЛЬ: ИНФО + МИНИАТЮРЫ === */}
//           <div className="shrink-0 bg-light-gray-white dark:bg-light-gray-black border-t border-light-gray-2 dark:border-light-gray-6 px-4 py-3">
//             <div className="mb-3">
//               <p className="font-bodytext-regular text-light-gray-black dark:text-light-gray-white truncate">
//                 {current.name || "Файл"}
//               </p>
//               <div className="flex items-center gap-2 text-light-gray-5 dark:text-light-gray-4 font-caption-regular mt-1">
//                 {current.size && <span>{formatSize(current.size)}</span>}
//                 {current.size && current.date && <span>•</span>}
//                 {current.date && <span>{current.date}</span>}
//               </div>
//             </div>

//             {total > 1 && (
//               <div className="flex gap-2 overflow-x-auto pb-1">
//                 {items.map((item, i) => {
//                   const isImage = getKind(item.src, item.type) === "image";
//                   return (
//                     <button
//                       key={`${item.src}-${i}`}
//                       type="button"
//                       onClick={() => onIndexChange(i)}
//                       className={classNames(
//                         "relative w-14 h-14 shrink-0 rounded-xs overflow-hidden border-2 transition-colors",
//                         i === index
//                           ? "border-light-brand-green"
//                           : "border-transparent opacity-60 hover:opacity-100"
//                       )}
//                     >
//                       <img
//                         src={isImage ? item.src : item.thumb || paper}
//                         alt=""
//                         className="w-full h-full object-cover"
//                       />
//                     </button>
//                   );
//                 })}
//               </div>
//             )}
//           </div>
//         </div>
//       </BaseView>
//     </Modal>
//   );
// };