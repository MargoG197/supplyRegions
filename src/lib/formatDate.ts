export const formatDateInput = (value: string) => {
  // Удаляем всё, кроме цифр
  const digits = value.replace(/\D/g, '');
  
  // Ограничиваем длину (8 цифр = ДДММГГГГ)
  const limitedDigits = digits.slice(0, 8);

  // Разбиваем на части и собираем с точками
  const day = limitedDigits.slice(0, 2);
  const month = limitedDigits.slice(2, 4);
  const year = limitedDigits.slice(4, 8);

  let result = day;
  if (month) result += `.${month}`;
  if (year) result += `.${year}`;

  return result;
};



 export function toIsoDate(ddmmyyyy: string): string {
  const [d, m, y] = ddmmyyyy.split(".");
  if (!d || !m || !y) return ddmmyyyy;
  return `${y}-${m.padStart(2, "0")}-${d.padStart(2, "0")}`;
}

/** YYYY-MM-DD -> ДД.ММ.ГГГГ */
export function toDisplayDate(iso: string): string {
  const [y, m, d] = iso.split("-");
  if (!y || !m || !d) return iso;
  return `${d}.${m}.${y}`;
}


