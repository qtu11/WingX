import { randomUUID } from 'node:crypto';
import { appendFile, mkdir } from 'node:fs/promises';
import path from 'node:path';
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

    if (email.length > 254 || !EMAIL_RE.test(email)) {
      return NextResponse.json(
        { ok: false, error: 'Địa chỉ email không đúng định dạng.' },
        { status: 400 },
      );
    }

    const requestId = `WX-BRF-${randomUUID()}`;
    const receivedAt = new Date().toISOString();
    const record = { requestId, receivedAt, name, email, role, message };
    try {
      const directory = path.join(process.cwd(), '.wingx');
      await mkdir(directory, { recursive: true, mode: 0o700 });
      await appendFile(path.join(directory, 'briefings.jsonl'), JSON.stringify(record) + '\n', { mode: 0o600 });
    } catch {
      return NextResponse.json(
        { ok: false, error: 'Chưa lưu được yêu cầu. Vui lòng thử lại sau.' },
        { status: 503 },
      );
    }

    return NextResponse.json(
      {
        ok: true,
        requestId,
        role,
        receivedAt,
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
