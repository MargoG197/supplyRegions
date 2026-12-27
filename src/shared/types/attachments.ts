// ============================================================
// PWA ATTACHMENTS / SUBMIT PAYLOADS
// ============================================================

import { AttachmentKind, InfoLetterPurpose } from "./enums";

/** POST /pwa/distributions/{id}/attachments/ — multipart */
export interface DistributionAttachmentPayload {
  kind: AttachmentKind;
  file: File | Blob;
}

/** POST /pwa/distributions/{id}/info-letter/ — multipart */
export interface DistributionInfoLetterPayload {
  weight_kg: string;
  purpose: InfoLetterPurpose;
  file: File | Blob;
}

/** POST /pwa/withdrawals/{id}/attachments/ — multipart */
export interface WithdrawalAttachmentPayload {
  kind: AttachmentKind;
  file: File | Blob;
}

/** POST /pwa/distributions/{id}/applications/ — тело */
export interface AddApplicationsToDistributionPayload {
  application_ids: number[];
}

export interface DistributionInfoLetterPayload {
  weight_kg: string;
  purpose: InfoLetterPurpose;
  file: File | Blob;
  partner_name?: string;
  comment?: string;
}