import type { Metadata } from 'next'
import { cookies } from 'next/headers'
import { redirect } from 'next/navigation'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Entrar · Área do cliente',
  robots: { index: false, follow: false },
}

function destinoSeguro(valor: unknown): string {
  const alvo = typeof valor === 'string' ? valor : ''
  return alvo.startsWith('/cliente') ? alvo : '/cliente/trilha'
}

async function entrar(formData: FormData) {
  'use server'
  const acesso = String(formData.get('acesso') ?? '')
  const destino = destinoSeguro(formData.get('destino'))
  const token = process.env.PIRA_ACESSO_TOKEN

  if (!token || acesso !== token) {
    redirect(`/cliente/entrar?erro=1&destino=${encodeURIComponent(destino)}`)
  }

  const jar = await cookies()
  jar.set('pira_sessao', token, {
    httpOnly: true,
    secure: process.env.NODE_ENV === 'production',
    sameSite: 'lax',
    path: '/',
  })
  redirect(destino)
}

export default async function EntrarPage({
  searchParams,
}: {
  searchParams: Promise<{ destino?: string; erro?: string }>
}) {
  const params = await searchParams
  const destino = destinoSeguro(params.destino)
  const erro = params.erro === '1'

  return (
    <main className="bg-ink text-off-white min-h-screen flex items-center">
      <div className="container-site">
        <div className="max-w-md mx-auto">
          <p className="type-micro text-taupe mb-4">Área do cliente</p>
          <h1 className="type-h1 mb-8">Entrar</h1>

          <form action={entrar} className="flex flex-col gap-4">
            <input type="hidden" name="destino" value={destino} />
            <label className="flex flex-col gap-2">
              <span className="type-support">Código de acesso</span>
              <input
                type="password"
                name="acesso"
                required
                autoComplete="current-password"
                className="bg-transparent border border-[var(--hairline-on-dark)] px-4 py-3 text-off-white type-body"
              />
            </label>

            {erro && (
              <p className="type-support text-orange" role="alert">
                Código inválido. Tente novamente.
              </p>
            )}

            <button type="submit" className="btn-primary mt-2">
              Entrar
            </button>
          </form>
        </div>
      </div>
    </main>
  )
}
