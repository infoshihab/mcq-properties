// TODO: paste your GoHighLevel inbound webhook URL here
export const GHL_WEBHOOK_URL = "PASTE_GOHIGHLEVEL_WEBHOOK_HERE";

export interface LeadPayload {
  source: "contact" | "newsletter" | "lead-magnet";
  email: string;
  fullName?: string;
  phone?: string;
  accredited?: string;
  range?: string;
  message?: string;
}

const recent: number[] = [];

export async function submitLead(payload: LeadPayload): Promise<{ ok: boolean }> {
  // basic client rate-limit: max 3 / minute
  const now = Date.now();
  while (recent.length && now - recent[0] > 60_000) recent.shift();
  if (recent.length >= 3) return { ok: false };
  recent.push(now);

  if (!GHL_WEBHOOK_URL || GHL_WEBHOOK_URL.startsWith("PASTE_")) {
    console.info("[lead] webhook not configured", payload);
    return { ok: true };
  }
  try {
    await fetch(GHL_WEBHOOK_URL, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      mode: "no-cors",
    });
    return { ok: true };
  } catch {
    return { ok: false };
  }
}
