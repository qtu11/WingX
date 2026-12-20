import { NextResponse } from 'next/server';

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      name?: string;
      email?: string;
      role?: string;
      message?: string;
    };

    const name = (body.name ?? '').trim();
    const email = (body.email ?? '').trim().toLowerCase();
    const role = (body.role ?? 'Executive Briefing').trim().slice(0, 80);
    const message = (body.message ?? '').trim().slice(0, 1000);

    if (name.length < 2 || name.length > 100) {
      return NextResponse.json(
        { ok: false, error: 'Tên liên hệ không hợp lệ (2–100 ký tự).' },
        { status: 400 },
      );
    }

    if (!EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, error: 'Địa chỉ email không đúng định dạng.' },
        { status: 400 },
      );
    }

    const requestId = `WX-BRF-${Date.now().toString(36).toUpperCase()}`;

    // Demo-safe structured acknowledgment (no PII logged)
    return NextResponse.json(
      {
        ok: true,
        requestId,
        role,
        receivedAt: new Date().toISOString(),
        messageLength: message.length,
      },
      { status: 201 },
    );
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Dữ liệu yêu cầu không hợp lệ.' },
      { status: 400 },
    );
  }
}
