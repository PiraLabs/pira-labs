import { NextResponse } from 'next/server'
import type { NextRequest } from 'next/server'

// Logout: limpa o cookie de sessão e devolve para a tela de login.
export async function POST(request: NextRequest) {
  const url = new URL('/cliente/entrar', request.url)
  const response = NextResponse.redirect(url, 303)
  response.cookies.delete('pira_sessao')
  return response
}
