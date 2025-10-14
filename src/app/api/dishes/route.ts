import { NextResponse } from 'next/server';
import { potatoDishes } from '@/data/dishes';

export async function GET() {
  return NextResponse.json(potatoDishes);
}
