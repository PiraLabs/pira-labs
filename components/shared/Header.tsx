'use client'

import Link from 'next/link'
import Image from 'next/image'
import { useState } from 'react'
import { usePathname } from 'next/navigation'
import { MobileMenu } from './MobileMenu'
import type { MobileNavItem } from './MobileMenu'

// Menu novo (dez/2026): nomes literais, sem submarcas.
const NAV_ITEMS = [
  { label: 'Sobre', href: '/sobre' },
  { label: 'Serviços', href: '/servicos' },
  { label: 'Clientes', href: '/clientes' },
  { label: 'Mídia e conteúdos', href: '/midia' },
]

const MOBILE_NAV_ITEMS: MobileNavItem[] = NAV_ITEMS.map((item) => ({
  kind: 'link' as const,
  label: item.label,
  href: item.href,
}))

const CTA_HREF = '/contato?origem=header_global'

export function Header() {
  const pathname = usePathname()
  const [mobileOpen, setMobileOpen] = useState(false)

  const isActive = (href: string) => pathname === href || pathname.startsWith(href + '/')

  return (
    <>
      <header
        style={{
          position: 'sticky',
          top: 0,
          zIndex: 50,
          backgroundColor: 'var(--color-ink)',
          height: '64px',
          width: '100%',
        }}
      >
        <div
          style={{
            maxWidth: '1280px',
            margin: '0 auto',
            height: '100%',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '24px',
          }}
          className="px-6 lg:px-20"
        >
          <Link href="/" style={{ flexShrink: 0 }} aria-label="Pira Labs, página inicial">
            <Image
              src="/brand/COMPLETA_OFFWHITE.svg"
              alt="Pira Labs"
              width={120}
              height={28}
              style={{ height: '28px', width: 'auto' }}
            />
          </Link>

          <nav
            aria-label="Menu principal"
            style={{
              alignItems: 'center',
              gap: 'clamp(16px, 2vw, 36px)',
              flex: 1,
              justifyContent: 'flex-end',
            }}
            className="hidden md:flex"
          >
            {NAV_ITEMS.map((item) => {
              const active = isActive(item.href)
              return (
                <Link
                  key={item.href}
                  href={item.href}
                  aria-current={active ? 'page' : undefined}
                  style={{
                    fontFamily: 'var(--font-atyp-text)',
                    fontWeight: 600,
                    fontSize: 'clamp(12px, 1vw, 14px)',
                    letterSpacing: '0.02em',
                    color: active ? 'var(--color-white)' : 'var(--color-taupe)',
                    whiteSpace: 'nowrap',
                    textDecoration: 'none',
                    transition: 'color 0.15s ease',
                  }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-white)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = active ? 'var(--color-white)' : 'var(--color-taupe)')}
                >
                  {item.label}
                </Link>
              )
            })}
          </nav>

          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexShrink: 0 }}>
            {/* Botão Contato: Ember com texto Ink, pílula (Manual v4) */}
            <Link
              href={CTA_HREF}
              className="hidden md:inline-flex"
              style={{
                backgroundColor: 'var(--color-ember)',
                color: 'var(--color-ink)',
                fontFamily: 'var(--font-atyp-text)',
                fontWeight: 600,
                fontSize: '13px',
                letterSpacing: '0.04em',
                padding: '9px 22px',
                borderRadius: '999px',
                textDecoration: 'none',
                whiteSpace: 'nowrap',
                transition: 'transform 0.15s ease',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.transform = 'scale(1.02)')}
              onMouseLeave={(e) => (e.currentTarget.style.transform = 'scale(1)')}
            >
              Contato
            </Link>

            <button
              className="flex md:hidden"
              onClick={() => setMobileOpen(true)}
              aria-label="Abrir menu"
              style={{ background: 'none', border: 'none', cursor: 'pointer', padding: '8px' }}
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
                <rect y="4" width="24" height="2" fill="var(--color-white)" />
                <rect y="11" width="24" height="2" fill="var(--color-white)" />
                <rect y="18" width="24" height="2" fill="var(--color-white)" />
              </svg>
            </button>
          </div>
        </div>
      </header>

      {mobileOpen && (
        <MobileMenu
          items={MOBILE_NAV_ITEMS}
          pathname={pathname}
          onClose={() => setMobileOpen(false)}
          ctaHref={CTA_HREF}
        />
      )}
    </>
  )
}
