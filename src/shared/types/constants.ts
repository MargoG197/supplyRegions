import { RequestStatusForFilterBadges } from "@/widgets/Requests/DariEduRequestsWidget";
import { BadgeVariant } from "../ui/Badge";

type RequestStatus = Exclude<RequestStatusForFilterBadges, 'all'>
export interface RequestItem {
  id: string;
  num: string;
  name: string;
  category: string;
  status: RequestStatus;
  date: string;
  isChecked: boolean;
}

 export const REQUEST_STATUS_MAP: Record<
  RequestStatus,
  { label: string; variant: BadgeVariant }
> = {
  critical: {
    label: "Критическая",
    variant: "critical",
  },
  unprocessed: {
    label: "Не обработанная",
    variant: "unprocessed",
  },
  new: {
    label: "Новая",
    variant: "new",
  },
  resolved: {
    label: "Выполненная",
    variant: "resolved",
   },
   in_work: {
    label: "Выполненная",
    variant: "in_work",
  },
};

export const FILTER_STATUSES = Object.entries(REQUEST_STATUS_MAP).map(
  ([key, value]) => ({
    id: key as RequestStatus,
    ...value,
  }),
);