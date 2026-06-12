import { NextResponse } from 'next/server';

export const runtime = 'nodejs';
export const dynamic = 'force-dynamic';

type LeadPayload = {
  name?: string;
  phone?: string;
  email?: string;
  message?: string;
  bedrooms?: string;
  role?: string;
  recaptchaToken?: string;
  source?: string;
};

export async function POST(request: Request) {
  let body: LeadPayload;
  try {
    body = (await request.json()) as LeadPayload;
  } catch {
    return NextResponse.json({ ok: false, error: 'Invalid JSON' }, { status: 400 });
  }

  const name = (body.name ?? '').trim();
  const email = (body.email ?? '').trim();

  if (!name || !email) {
    return NextResponse.json(
      { ok: false, error: 'Name and email are required.' },
      { status: 400 }
    );
  }

  // Placeholder: replace this block with a call to your real CRM / email endpoint.
  // e.g. fetch(process.env.CRM_WEBHOOK_URL, { method: 'POST', body: JSON.stringify(body) })
  console.log('[lead]', {
    name,
    phone: (body.phone ?? '').trim(),
    email,
    bedrooms: body.bedrooms ?? '',
    role: body.role ?? '',
    recaptchaToken: body.recaptchaToken ? '[present]' : '[missing]',
    message: body.message ?? '',
    source: body.source ?? 'unknown',
    receivedAt: new Date().toISOString(),
  });

  return NextResponse.json({ ok: true });
}
