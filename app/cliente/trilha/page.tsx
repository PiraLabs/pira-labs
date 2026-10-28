import type { Metadata } from 'next'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Sua trilha · Área do cliente',
  robots: { index: false, follow: false },
}

export default function TrilhaPage() {
  return (
    <main className="bg-ink text-off-white min-h-screen">
      <div className="container-site section-padding">
        <div className="flex items-start justify-between gap-6">
          <div>
            <p className="type-micro text-taupe mb-4">Área do cliente</p>
            <h1 className="type-h1">Sua trilha</h1>
          </div>
          <form method="post" action="/api/cliente/sair">
            <button type="submit" className="btn-tertiary">
              Sair
            </button>
          </form>
        </div>

        <div className="mt-12">
          {/* COPY PENDENTE: cliente-trilha-conteudo */}
        </div>
      </div>
    </main>
  )
}
