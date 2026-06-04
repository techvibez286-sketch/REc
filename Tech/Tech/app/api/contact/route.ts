import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const record = {
      name: String(body.name ?? ''),
      email: String(body.email ?? ''),
      phone: String(body.phone ?? ''),
      business: String(body.business ?? ''),
      budget: String(body.budget ?? ''),
      message: String(body.requirements ?? ''),
      status: 'New',
    };

    if (supabase) {
      const { error } = await supabase.from('Leads').insert(record);
      if (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
      }
    }

    return NextResponse.json({ success: true, lead: record });
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request' }, { status: 400 });
  }
}
