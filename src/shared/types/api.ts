/** Пагинация page-number, размер страницы 50 */
export interface Paginated<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

export interface DetailError {
  detail: string;
}