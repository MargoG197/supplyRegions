// src/services/infoLettersService.ts
import { http } from "@/shared/api/http";
import { Paginated } from "@/shared/types/api";
import { AdminInfoLetterList, AdminInfoLettersQuery } from "@/shared/types/infoLetters";


export const infoLettersService = {
  list: (params?: AdminInfoLettersQuery) =>
    http
      .get<Paginated<AdminInfoLetterList>>(
        "/api/v1/admin/reports/info-letters/",
        { params },
      )
      .then((r) => r.data),

  detail: (id: number) =>
    http
      .get<AdminInfoLetterList>(
        `/api/v1/admin/reports/info-letters/${id}/`,
      )
      .then((r) => r.data),
};