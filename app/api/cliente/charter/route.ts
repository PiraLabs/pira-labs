import { NextRequest, NextResponse } from 'next/server'
import { Redis } from '@upstash/redis'

const redis = new Redis({
  url: process.env.UPSTASH_REDIS_REST_URL!,
  token: process.env.UPSTASH_REDIS_REST_TOKEN!,
})

const KEY = 'charter:trilha'

export async function GET() {
  try {
    const data = await redis.get<Record<string, string>>(KEY)
    return NextResponse.json(data ?? {})
  } catch (err) {
    console.error('charter GET error:', err)
    return NextResponse.json({}, { status: 500 })
  }
}

export async function POST(req: NextRequest) {
  try {
    const body = await req.json()
    await redis.set(KEY, body)
    return NextResponse.json({ ok: true })
  } catch (err) {
    console.error('charter POST error:', err)
    return NextResponse.json({ ok: false }, { status: 500 })
  }
}
