import { NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';

export const dynamic = 'force-dynamic';

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const inquiry = await prisma.hiringInquiry.create({
      data: {
        company: data.company,
        role: data.role,
        budget: data.budget,
        description: data.description,
      },
    });
    return NextResponse.json({ success: true, data: inquiry }, { status: 201 });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    console.error('Hiring API error:', message);
    return NextResponse.json({ error: 'Failed to submit hiring inquiry' }, { status: 500 });
  }
}
