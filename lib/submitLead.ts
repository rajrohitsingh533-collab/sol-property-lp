export type LeadPayload = {
  name: string;
  phone?: string;
  email: string;
  message?: string;
  bedrooms?: string;
  role?: string;
  recaptchaToken?: string;
  source: string;
};

export async function submitLead(payload: LeadPayload): Promise<void> {
  const res = await fetch('/api/lead', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload),
  });
  if (!res.ok) {
    throw new Error(`Lead submit failed: ${res.status}`);
  }
}
