import { NextResponse } from 'next/server';

const BASE_FARES = {
  pooled: 40000,
  dedicated: 199000,
} as const;

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as {
      tier?: 'pooled' | 'dedicated';
      weightKg?: number;
      hours?: number;
      refCode?: string;
      direction?: 'A_TO_B' | 'B_TO_A';
    };

    const tier = body.tier === 'dedicated' ? 'dedicated' : 'pooled';
    const refCode = (body.refCode ?? '').trim().toUpperCase();
    const rawWeight = Number(body.weightKg);
    const weightKg = tier === 'dedicated' && (!Number.isFinite(rawWeight) || rawWeight <= 0) ? 1 : rawWeight;

    let hours = 1;
    if (tier === 'dedicated') {
      hours = Number(body.hours ?? 1);
      if (!Number.isFinite(hours) || hours < 1 || hours > 8) {
        return NextResponse.json(
          { ok: false, error: 'Số giờ thuê phải từ 1 đến 8 giờ.' },
          { status: 400 },
        );
      }
      hours = Math.round(hours);
    } else if (!Number.isFinite(weightKg) || weightKg <= 0) {
      return NextResponse.json(
        { ok: false, error: 'Khối lượng kiện hàng không hợp lệ.' },
        { status: 400 },
      );
    }

    if (tier === 'pooled' && weightKg > 0.8) {
      return NextResponse.json(
        {
          ok: false,
          error: `Kiện ghép ${weightKg.toFixed(2)} kg vượt giới hạn chuẩn 0,80 kg.`,
        },
        { status: 422 },
      );
    }

    const fareVnd = tier === 'dedicated' ? BASE_FARES.dedicated * hours : BASE_FARES.pooled;

    if (refCode === 'SHOP-MAI-01') {
      return NextResponse.json({
        ok: true,
        idempotentHit: true,
        existingOrderId: 'WX-CG-1041',
        fareVnd: BASE_FARES.pooled,
      });
    }

    const prefix = body.direction === 'B_TO_A' ? 'WX-TA-' : 'WX-CG-';
    return NextResponse.json({
      ok: true,
      idempotentHit: false,
      orderId: `${prefix}${Math.floor(1100 + Math.random() * 8800)}`,
      fareVnd,
      grossCheckKg: +(weightKg + 0.3).toFixed(2),
    });
  } catch {
    return NextResponse.json(
      { ok: false, error: 'Không thể xử lý báo giá.' },
      { status: 400 },
    );
  }
}
