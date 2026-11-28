import { MAX_PHOTOS } from "./constants";

export const mergePhotos = (prev: File[], incoming: File[], maxPhotos:number = MAX_PHOTOS): File[] => {
  const existing = new Set(prev.map((f) => `${f.name}-${f.size}`));
  const uniqueNew = incoming.filter((f) => !existing.has(`${f.name}-${f.size}`));
  return [...prev, ...uniqueNew].slice(0, maxPhotos);
};


/**
 * Форматирует номер телефона в читаемый вид: +7 (939) 788-15-45 или +7 939 788-15-45
 * @param phone - строка с цифрами
 */
export const formatPhone = (phone: string): string => {
  // Оставляем только цифры
  const digits = phone.replace(/\D/g, '');
  
  // Если номер начинается с 8, меняем на 7
  const normalized = digits.startsWith('8') ? '7' + digits.slice(1) : digits;

  // Если номер не полный, возвращаем как есть (или можно обрезать)
  if (normalized.length !== 11) return phone;

  // Форматируем: +7 939 788-15-45
  return `+${normalized[0]} ${normalized.slice(1, 4)} ${normalized.slice(4, 7)}-${normalized.slice(7, 9)}-${normalized.slice(9, 11)}`;
};

// utils/maskContacts.ts

/**
 * Маскирует или форматирует телефон.
 * @param phone — оригинальный номер
 * @param hide — если true, маскирует; если false — форматирует для отображения
 */
export const maskPhone = (phone: string, hide: boolean): string => {
  if (!phone) return '';

  const digits = phone.replace(/\D/g, '');
  if (digits.length === 0) return '';

  // Если не скрываем — отдаём красивый формат
  if (!hide) return formatPhone(phone);

  // Если цифр мало — маскируем всё
  if (digits.length <= 2) return '*'.repeat(digits.length);

  const visible = digits.slice(0, 2);
  const masked = '*'.repeat(digits.length - 2);

  // Красивая маска для 11-значного номера
  if (digits.length === 11) {
    return `+${visible[0]} ${visible[1]}${masked.slice(0, 2)} ${masked.slice(2, 5)}-${masked.slice(5, 7)}-${masked.slice(7, 9)}`;
  }

  return `+${visible}${masked}`;
};

/**
 * Маскирует или возвращает email.
 * @param email — оригинальный email
 * @param hide — если true, маскирует; если false — возвращает как есть
 */
export const maskEmail = (email: string, hide: boolean): string => {
  if (!email) return '';
  if (!hide) return email; // ← возвращаем оригинал

  const atIndex = email.indexOf('@');
  if (atIndex === -1) return '*'.repeat(email.length);

  const localPart = email.slice(0, atIndex);
  const domain = email.slice(atIndex);

  return '*'.repeat(localPart.length) + domain;
};