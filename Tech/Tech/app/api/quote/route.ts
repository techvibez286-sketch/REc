import { NextResponse } from 'next/server';
import { supabase } from '@/lib/supabaseClient';

function estimateCost(service: string, budget: string) {
  const base =
    service === 'Recruitment Services'
      ? 25000
      : service === 'Executive Search'
        ? 75000
        : service === 'Payroll Management'
          ? 35000
          : 40000;
  const budgetValue = Number(budget.replace(/[^0-9]/g, '')) || 0;
  return `${Math.max(base, budgetValue || base)} INR+`;
}

export async function POST(request: Request) {
  try {
    const body = await request.json();
    const service = String(body.service ?? '');
    const budget = String(body.budget ?? '');
    const requirements = String(body.requirements ?? '');
    const estimatedCost = estimateCost(service, budget);

    const quote = {
      service,
      budget,
      requirements,
      estimatedCost,
      proposal: `Estimated cost: ${estimatedCost}. We recommend a tailored recruitment strategy with discovery, talent sourcing, and placement management.`,
    };

    if (supabase) {
      const { error } = await supabase.from('Quotes').insert({
        service: quote.service,
        budget: quote.budget,
        requirements: quote.requirements,
        estimated_cost: quote.estimatedCost,
      });
      if (error) {
        return NextResponse.json({ success: false, error: error.message }, { status: 500 });
      }
    }

    return NextResponse.json(quote);
  } catch {
    return NextResponse.json({ success: false, error: 'Invalid request' }, { status: 400 });
  }
}
