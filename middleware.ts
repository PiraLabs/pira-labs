import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

export function middleware(request: NextRequest) {
  const { pathname } = request.nextUrl

  // Rota de login e API de logout: acesso livre
  if (pathname === '/cliente/entrar' || pathname.startsWith('/api/cliente/')) {
    return NextResponse.next()
  }

  // Verifica sessão ativa
  const sessao = request.cookies.get('pira_sessao')?.value
  const token = process.env.PIRA_ACESSO_TOKEN

  if (!sessao || !token || sessao !== token) {
    const destino = encodeURIComponent(pathname)
    const url = new URL(`/cliente/entrar?destino=${destino}`, request.url)
    return NextResponse.redirect(url)
  }

  const res = NextResponse.next()
  res.headers.set('x-pira-cliente', '1')
  return res
}

export const config = {
  matcher: ['/cliente/:path*'],
}
