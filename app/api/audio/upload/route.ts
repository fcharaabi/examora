import { NextResponse } from 'next/server';

export async function POST() {
  return NextResponse.json({
    url: `https://storage.examora.local/audio/${Date.now()}.wav`
  });
}
