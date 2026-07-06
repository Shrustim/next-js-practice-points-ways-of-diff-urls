import { NextResponse } from 'next/server';

let hitCount = 0;

export async function GET() {
  hitCount += 1;
  console.log('REAL API HIT =', hitCount);

  return NextResponse.json({
    id: 1,
    name: 'Leanne Graham',
    email: 'Sincere@april.biz',
  });
}