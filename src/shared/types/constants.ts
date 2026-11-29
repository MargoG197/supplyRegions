import { RequestStatusForFilterBadges } from "@/widgets/Requests/DariEduRequestsWidget";
import { BadgeVariant } from "../ui/Badge";

type RequestStatus = Exclude<RequestStatusForFilterBadges, "all">;
export interface RequestItem {
  id: string;
  num: string;
  name: string;
  category: string;
  status: RequestStatus;
  refusalReason?: string;
  address: string;
  date: string;
  isChecked: boolean;
  email: string;
  phoneNumber: string;
  story: string;
  calls?: string[];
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
   refused: {
    label: "Выполненная",
    variant: "refused",
  },
   unreachedCalls: {
    label: "Выполненная",
    variant: "unreachedCalls",
  },
  in_work: {
    label: "В работе",
    variant: "in_work",
  },
};

export const FILTER_STATUSES = Object.entries(REQUEST_STATUS_MAP).map(
  ([key, value]) => ({
    id: key as RequestStatus,
    ...value,
  }),
);

export const mockRequests: RequestItem[] = [
  {
    id: "1",
    num: "APP-26-0004",
    name: "Павел Гринёв",
    category: "Пострадавший в режиме ЧС",
    address: "Новосибирск, Калининский, ул. Северных Огней, д.18, кв. 42.",
    status: "refused",
    refusalReason: "Адрес заявителя находится вне зоны обслуживания. Организовать доставку по указанному адресу не можем Адрес заявителя находится вне зоны обслуживания. Организовать доставку по указанному адресу не можем Адрес заявителя находится вне зоны обслуживания. Организовать доставку по указанному адресу не можем Адрес заявителя находится вне зоны обслуживания. Организовать доставку по указанному адресу не можем",
    date: "05.10.2026",
    isChecked: false,
    email: "testemail@mail.ru",
    phoneNumber: "89090000000",
    story: 'Ребенок нуждается в постоянном дорогостоящем лечении и реабилитации. Все семейные сбережения идут на медицинские услуги, специальные смеси и лекарства, поэтому на другие нужды денег почти не остаётся.'
  },
  {
    id: "2",
    num: "APP-26-0002",
    name: "Виктор Сазонов",
    category: "Пенсионер",
    address: "Новосибирск, Калининский, ул. Северных Огней, д.18, кв. 42.",
    status: "unreachedCalls",
    calls: ['10.10.2026', '11.10.2026', '19.10.2026'],
    date: "05.10.2026",
    isChecked: false,
    email: "testemail@mail.ru",
    phoneNumber: "89090000000",
    story: 'Ребенок нуждается в постоянном дорогостоящем лечении и реабилитации. Все семейные сбережения идут на медицинские услуги, специальные смеси и лекарства, поэтому на другие нужды денег почти не остаётся.'
  },
  {
    id: "3",
    num: "APP-26-0003",
    name: "Ирина Соколова",
    category: "Многодетная семья",
    address: "Новосибирск, Калининский, ул. Северных Огней, д.18, кв. 42.",
    status: "critical",
    date: "05.08.2026",
    isChecked: false,
    email: "testemail@mail.ru",
    phoneNumber: "89090000000",
    story: 'Ребенок нуждается в постоянном дорогостоящем лечении и реабилитации. Все семейные сбережения идут на медицинские услуги, специальные смеси и лекарства, поэтому на другие нужды денег почти не остаётся.',
  },
  {
    id: "4",
    num: "APP-26-0001",
    name: "Людмила Соколова",
    category: "Вынужденный переселенец",
    address: "Новосибирск, Калининский, ул. Северных Огней, д.18, кв. 42.",
    status: "critical",
    date: "05.08.2026",
    isChecked: false,
    email: "testemail@mail.ru",
    phoneNumber: "89090000000",
    story: 'Ребенок нуждается в постоянном дорогостоящем лечении и реабилитации. Все семейные сбережения идут на медицинские услуги, специальные смеси и лекарства, поэтому на другие нужды денег почти не остаётся.'
  },
  {
    id: "5",
    num: "APP-26-0002",
    name: "Ольга Мельник",
    category: "Пенсионер",
    address: "Новосибирск, Калининский, ул. Северных Огней, д.18, кв. 42.",
    status: "critical",
    date: "11.10.2026",
    isChecked: false,
    email: "testemail@mail.ru",
    phoneNumber: "89090000000",
    story: 'Ребенок нуждается в постоянном дорогостоящем лечении и реабилитации. Все семейные сбережения идут на медицинские услуги, специальные смеси и лекарства, поэтому на другие нужды денег почти не остаётся.'
  },
  {
    id: "6",
    num: "APP-26-0003",
    name: "Ольга Мельник Константиновна",
    category: "Пострадавший в режиме ЧС",
    address: "Новосибирск, Калининский, ул. Северных Огней, д.18, кв. 42.",
    status: "in_work",
    date: "11.10.2026",
    isChecked: false,
    email: "testemail@mail.ru",
    phoneNumber: "89090000000",
    story: 'Ребенок нуждается в постоянном дорогостоящем лечении и реабилитации. Все семейные сбережения идут на медицинские услуги, специальные смеси и лекарства, поэтому на другие нужды денег почти не остаётся.'
  },
  {
    id: "7",
    num: "APP-26-0005",
    name: "Ольга Мельник",
    category: "Малоимущая семья",
    address: "Новосибирск, Калининский, ул. Северных Огней, д.18, кв. 42.",
    status: "resolved",
    date: "01.10.2026",
    isChecked: false,
    email: "testemail@mail.ru",
    phoneNumber: "89090000000",
    story: 'Ребенок нуждается в постоянном дорогостоящем лечении и реабилитации. Все семейные сбережения идут на медицинские услуги, специальные смеси и лекарства, поэтому на другие нужды денег почти не остаётся.'
  },

  {
    id: "9",
    num: "APP-26-0007",
    name: "Виктор Сазонов",
    category: "Пенсионер",
    address: "Новосибирск, Калининский, ул. Северных Огней, д.18, кв. 42.",
    status: "new",
    date: "11.10.2026",
    isChecked: false,
    email: "testemail@mail.ru",
    phoneNumber: "89090000000",
    story: 'Ребенок нуждается в постоянном дорогостоящем лечении и реабилитации. Все семейные сбережения идут на медицинские услуги, специальные смеси и лекарства, поэтому на другие нужды денег почти не остаётся.'
  },
  {
    id: "8",
    num: "APP-26-0008",
    name: "Ольга Мельник",
    category: "Малоимущая семья",
    address: "Новосибирск, Калининский, ул. Северных Огней, д.18, кв. 42.",
    status: "resolved",
    date: "01.10.2026",
    isChecked: false,
    email: "testemail@mail.ru",
    phoneNumber: "89090000000",
    story: 'Ребенок нуждается в постоянном дорогостоящем лечении и реабилитации. Все семейные сбережения идут на медицинские услуги, специальные смеси и лекарства, поэтому на другие нужды денег почти не остаётся.'
  },
];
