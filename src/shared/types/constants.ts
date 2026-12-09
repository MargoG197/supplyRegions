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
  reasons?: string[]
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


export type CardStatus = 'Доступно редактирование' | 'Только просмотр';
export type ObjectType = 'Выемка' | 'Списание' | 'Инфописьмо' | 'Ведомость';

export interface IReportsData {
  id: string;
  type: ObjectType;
  status: CardStatus;
  sets?: string;
  address?: {
   value: string,
      label: string,
      description:string
  }
  date: string;        // формат DD.MM.YYYY
  weight: string;      // например "83.6 кг"
  submitted: string;   // "Подам 07.11.2026"
  edit_deadline: string | null; // null если редактирование недоступно
  reasons?: string[]
}

export const mockReportsData: IReportsData[] = [
  {
    id: '1',
    type: "Выемка",
    status: "Доступно редактирование",
   address: {
      value: "1111",
      label: "пл. Свободы, д. 2, кор. ч. 1, ТЦ Воскресенский Пассаж",
      description: "Лента №103 МО, Наро-Фоминск, гипер",
    },
    date: "07.11.2026",
    weight: "83.6 кг",
    submitted: "07.11.2026",
    edit_deadline: "20.11.2026"
  },
  {
    id: '2',
    type: "Выемка",
    status: "Доступно редактирование",
     address: {
      value: "1113",
      label: "МКАД 47-й км, стр. 1",
      description: "Лента №104 Москва, д. Говорово, гипе",
    },
    date: "07.11.2026",
    weight: "83.6 кг",
    submitted: "07.11.2026",
    edit_deadline: "21.11.2026"
  },
  {
    id: '3',
    type: "Выемка",
    status: "Только просмотр",
     address: {
      value: "14",
      label: "Ярославское ш., 54",
      description: "Лента №102 Москва, гипер",
    },
    date: "07.11.2026",
    weight: "183.6 кг",
    submitted: "07.11.2026",
    edit_deadline: null
  },
  {
    id: '4',
    type: 'Выемка',
    status: 'Только просмотр',
    address: {
      value: "14664",
      label: "7-я Кожуховская улица, 9",
      description: "Лента №106 Москва, гипер",
    },
    date: '09.10.2026',
    weight: '183.6 кг',
    submitted: '09.10.2026',
    edit_deadline: null,
  },
]

export const mockWriteOffReportsData: IReportsData[] = [
  {
    id: '1',
    type: "Списание",
    status: "Доступно редактирование",
    reasons: ["Просрочка", "Порча упаковки", "Немаркированный", "Скоропорт/быт"],
    date: "07.11.2026",
    weight: "83.6 кг",
    submitted: "07.11.2026",
    edit_deadline: "20.11.2026"
  },
  {
    id: '2',
    type: "Списание",
    status: "Доступно редактирование",
    reasons: ["Просрочка"],
    date: "07.11.2026",
    weight: "83.6 кг",
    submitted: "07.11.2026",
    edit_deadline: "21.11.2026"
  },
  {
    id: '3',
    type: "Списание",
    status: "Только просмотр",
    reasons: ["Просрочка", "Порча упаковки", "Немаркированный"],
    date: "07.11.2026",
    weight: "183.6 кг",
    submitted: "Подан 07.11.2026",
    edit_deadline: null
  },
  {
    id: '4',
    type: 'Списание',
    status: 'Только просмотр',
    reasons: ["Скоропорт/быт"],
    date: '09.10.2026',
    weight: '183.6 кг',
    submitted: '09.10.2026', // оставил как было в вашем коде, хотя похоже на опечатку
    edit_deadline: null,
  },
];

export const mockDistrubutionsData: IReportsData[] = [
  {
    id: '1',
    type: "Ведомость",
    status: "Доступно редактирование",
    date: "28.10.2026",
    weight: "124.4 кг",
    sets: "22",
    submitted: "07.11.2026",
    edit_deadline: "20.11.2026"
  },
  {
    id: '2',
    type: "Инфописьмо",
    status: "Доступно редактирование",
    date: "07.10.2026",
    weight: "13.6 кг",
    sets: "12",
    submitted: "07.11.2026",
    edit_deadline: "до 21.11.2026"
  },
  {
    id: '3',
    type: "Инфописьмо",
    status: "Только просмотр",
    date: "07.10.2026",
    weight: "3.6 кг",
    sets: "1",
    submitted: "09.10.2026",
    edit_deadline: null
  },
  {
    id: '4',
    type: "Ведомость",
    status: "Только просмотр",
    date: "09.10.2026",
    weight: "18.6 кг",
    sets: "7",
    submitted: "09.10.2026",
    edit_deadline: null
  }
];

  export const mockStores = [
    {
      value: "102",
      label: "Ярославское ш., 54",
      description: "Лента №102 Москва, гипер",
    },
    {
      value: "103",
      label: "пл. Свободы, д. 2, кор. ч. 1, ТЦ Воскресеymz jhfjh",
      description: "Лента №103 МО, Наро-Фоминск, гипер",
    },
    {
      value: "104",
      label: "МКАД 47-й км, стр. 1",
      description: "Лента №104 Москва, д. Говорово, гипер",
    },
    {
      value: "105",
      label: "ш. Дмитровское, д.163а, кор.1",
      description: "Лента №105 Москва, гипер",
    },
    {
      value: "106",
      label: "7-я Кожуховская улица, 9",
      description: "Лента №106 Москва, гипер",
    },
    {
      value: "7",
      label: "Николая Островского, 150",
      description: "Лента №105",
    },
    { value: "8", label: "Победы, 14", description: "Магнит №102" },
    {
      value: "9",
      label: "Николая Островского, 152",
      description: "Лента №106",
    },
];
  

