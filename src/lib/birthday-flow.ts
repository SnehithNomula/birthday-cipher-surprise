export type Phase = "boot" | "locked" | "decrypting" | "revealed";
export type FlowAction = "BOOT_COMPLETE" | "DECRYPT" | "REVEAL" | "RESTART";
export function birthdayFlow(phase: Phase, action: FlowAction): Phase {
  if (action === "RESTART") return "locked";
  if (phase === "boot" && action === "BOOT_COMPLETE") return "locked";
  if (phase === "locked" && action === "DECRYPT") return "decrypting";
  if (phase === "decrypting" && action === "REVEAL") return "revealed";
  return phase;
}
