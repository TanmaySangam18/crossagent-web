import { NextRequest, NextResponse } from 'next/server'

const FAPI = 'https://clerk.crossagentsi.vercel.app'

async function handler(req: NextRequest): Promise<NextResponse> {
  const url = new URL(req.url)
  const upstream = `${FAPI}${url.pathname.replace(/^\/__clerk/, '')}${url.search}`

  const headers = new Headers()
  req.headers.forEach((v, k) => {
    if (!['host', 'connection', 'transfer-encoding'].includes(k)) headers.set(k, v)
  })
  headers.set('host', 'clerk.crossagentsi.vercel.app')

  try {
    const res = await fetch(upstream, {
      method: req.method,
      headers,
      body: ['GET', 'HEAD'].includes(req.method) ? undefined : req.body,
      // @ts-expect-error duplex required for streaming body
      duplex: 'half',
    })

    const out = new Headers()
    res.headers.forEach((v, k) => {
      if (!['content-encoding', 'transfer-encoding', 'connection'].includes(k)) out.set(k, v)
    })

    return new NextResponse(res.body, { status: res.status, headers: out })
  } catch (e: any) {
    return NextResponse.json({ proxy_error: e.message, upstream }, { status: 502 })
  }
}

export const GET = handler
export const POST = handler
export const PUT = handler
export const PATCH = handler
export const DELETE = handler
export const OPTIONS = handler
export const HEAD = handler
