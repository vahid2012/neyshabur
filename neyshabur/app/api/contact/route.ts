import { NextRequest, NextResponse } from 'next/server';
import { createClient } from '@supabase/supabase-js';

const supabaseUrl = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY;

function normalizeDigits(value: string) {
  return value
    .replace(/[۰-۹]/g, (digit) => String('۰۱۲۳۴۵۶۷۸۹'.indexOf(digit)))
    .replace(/[٠-٩]/g, (digit) => String('٠١٢٣٤٥٦٧٨٩'.indexOf(digit)));
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { name, phone, appliance, brand, problem, contactMethod } = body ?? {};

    if (typeof name !== 'string' || name.trim().length < 2 || name.trim().length > 100) {
      return NextResponse.json({ error: 'نام معتبر نیست' }, { status: 400 });
    }

    if (typeof phone !== 'string') {
      return NextResponse.json({ error: 'شماره تماس معتبر نیست' }, { status: 400 });
    }

    const normalizedPhone = normalizeDigits(phone).replace(/[\s()-]/g, '');
    if (!/^\+?[0-9]{10,13}$/.test(normalizedPhone)) {
      return NextResponse.json({ error: 'شماره تماس معتبر نیست' }, { status: 400 });
    }

    if (
      (appliance != null && (typeof appliance !== 'string' || appliance.length > 100)) ||
      (brand != null && (typeof brand !== 'string' || brand.length > 100)) ||
      (problem != null && (typeof problem !== 'string' || problem.length > 2000)) ||
      (contactMethod != null && !['تماس تلفنی', 'پیامک'].includes(contactMethod))
    ) {
      return NextResponse.json({ error: 'اطلاعات واردشده معتبر نیست' }, { status: 400 });
    }

    // Never report success or log personal data when persistent storage is unavailable.
    if (!supabaseUrl || !supabaseServiceKey) {
      return NextResponse.json(
        { error: 'ثبت آنلاین درخواست موقتاً در دسترس نیست؛ لطفاً تلفنی تماس بگیرید.' },
        { status: 503 }
      );
    }

    const supabase = createClient(supabaseUrl, supabaseServiceKey);
    const { error } = await supabase.from('contact_requests').insert({
      name: name.trim(),
      phone: normalizedPhone,
      appliance: appliance || null,
      brand: brand || null,
      problem: problem || null,
      contact_method: contactMethod || 'تماس تلفنی',
      created_at: new Date().toISOString(),
    });

    if (error) {
      console.error('Contact request storage failed:', error.message);
      return NextResponse.json({ error: 'خطا در ثبت درخواست' }, { status: 500 });
    }

    return NextResponse.json({ success: true });
  } catch {
    return NextResponse.json({ error: 'خطای سرور' }, { status: 500 });
  }
}
