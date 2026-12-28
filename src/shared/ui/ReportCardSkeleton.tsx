// src/shared/ui/ReportCard/ReportCardSkeleton.tsx
export const ReportCardSkeleton = () => (
  <div className="flex shrink-0 flex-col gap-3 items-start w-full h-fit px-3 py-3.75 bg-light-gray-1 rounded-xs animate-pulse">
    <div className="flex justify-between w-full">
      <div className="h-6 w-24 bg-light-gray-3 rounded-xs" />
      <div className="h-6 w-20 bg-light-gray-3 rounded-xs" />
    </div>
    <div className="flex flex-col w-full gap-1.5">
      <div className="h-4 w-32 bg-light-gray-3 rounded-xs" />
      <div className="h-4 w-48 bg-light-gray-3 rounded-xs" />
    </div>
    <div className="flex justify-between w-full">
      <div className="h-4 w-24 bg-light-gray-3 rounded-xs" />
      <div className="h-4 w-16 bg-light-gray-3 rounded-xs" />
      <div className="h-4 w-16 bg-light-gray-3 rounded-xs" />
    </div>
    <div className="h-3 w-40 bg-light-gray-3 rounded-xs" />
  </div>
);