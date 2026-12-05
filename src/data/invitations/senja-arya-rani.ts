// Backward-compat shim. The canonical schema + both demos now live in
// src/data/invitation-template.ts (spec §4: single template-JSON source).
export type {
  InvitationData,
  InvitationTone,
  EventSession,
  CoupleMember,
  GalleryImage,
  BankAccount,
  LoveStoryChapter,
} from "@/data/invitation-template";
export { senjaAryaRani } from "@/data/invitation-template";
