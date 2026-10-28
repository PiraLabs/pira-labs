import type { Metadata } from 'next'
import { TrilhaClient } from './TrilhaClient'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'Sua trilha · Área do cliente · Pira Labs',
  robots: { index: false, follow: false },
}

export default function TrilhaPage() {
  return <TrilhaClient />
}
