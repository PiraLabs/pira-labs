'use client'

import { useState, useEffect, useRef, useCallback } from 'react'

/* ─── tipos e constantes ─────────────────────────────── */
const STORAGE_KEY = 'charter-pira-trilha-v1'
type Store = Record<string, string | boolean>

const CRON_ITEMS = [
  { step: 'Kickoff de até 45 min: segmento, pessoas e calendário', who: 'Pira Labs e Trilha', ref: 'Até 3 dias após T0' },
  { step: '3 entrevistas de até 90 min, com 3 janelas por entrevistado', who: 'Trilha oferece, Pira Labs conduz', ref: 'Até 10 dias após T0' },
  { step: 'Insumos na pasta compartilhada', who: 'Trilha', ref: 'Até 10 dias após T0' },
  { step: 'Confirmação de completude dos insumos (D0)', who: 'Pira Labs', ref: 'Até 3 dias após o último insumo' },
  { step: 'Entrega 1: diagnóstico e Mapa de Entrega, com devolutiva', who: 'Pira Labs', ref: 'Até 10 dias após D0' },
  { step: 'Aceite da Entrega 1', who: 'Trilha', ref: 'Até 10 dias após PDF e devolutiva' },
  { step: 'Entrega 2: relatório H3 e planilha H1, com devolutiva', who: 'Pira Labs', ref: 'Até 15 dias após o aceite da Entrega 1' },
  { step: 'Aceite da Entrega 2', who: 'Trilha', ref: 'Até 5 dias após arquivos e devolutiva' },
  { step: 'Rodada de ajustes de cada entrega', who: 'Pira Labs, depois Trilha', ref: '5 dias para ajustar e 5 para avaliar' },
]

const STATUS_OPTS = ['Pendente', 'Agendado', 'Reagendado', 'Concluído'] as const
const STATUS_COLOR: Record<string, string> = {
  Pendente: '#b0a596',
  Agendado: 'var(--color-teal, #004757)',
  Concluído: 'var(--color-ember, #eb5c2e)',
  Reagendado: '#a45a00',
}

/* ─── hook de persistência ───────────────────────────── */
function useStore() {
  const [store, setStore] = useState<Store>({})
  const [ok, setOk] = useState(false)
  const storeRef = useRef<Store>({})
  const canSave = useRef(false)
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null)

  const persist = useCallback((next: Store) => {
    if (!canSave.current) return
    if (debounceRef.current) clearTimeout(debounceRef.current)
    debounceRef.current = setTimeout(() => {
      fetch('/api/cliente/charter', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(next),
      }).catch(() => {})
    }, 800)
  }, [])

  useEffect(() => {
    let cancelled = false
    const readLocal = (): Store | null => {
      try {
        const raw = localStorage.getItem(STORAGE_KEY)
        return raw ? (JSON.parse(raw) as Store) : null
      } catch {
        return null
      }
    }
    fetch('/api/cliente/charter')
      .then((r) => {
        if (!r.ok) throw new Error('charter GET ' + r.status)
        return r.json() as Promise<Store>
      })
      .then((data) => {
        if (cancelled) return
        canSave.current = true
        if (data && Object.keys(data).length > 0) {
          storeRef.current = data
          setStore(data)
          return
        }
        // Redis vazio: migra o que existir no localStorage
        const local = readLocal()
        if (local && Object.keys(local).length > 0) {
          storeRef.current = local
          setStore(local)
          persist(local)
        }
      })
      .catch(() => {
        // falha de leitura: exibe o localStorage, mas não grava no servidor
        if (cancelled) return
        const local = readLocal()
        if (local) {
          storeRef.current = local
          setStore(local)
        }
      })
      .finally(() => {
        if (!cancelled) setOk(true)
      })
    return () => {
      cancelled = true
    }
  }, [persist])

  const set = useCallback(
    (k: string, v: string | boolean) => {
      const next = { ...storeRef.current, [k]: v }
      storeRef.current = next
      setStore(next)
      persist(next)
    },
    [persist]
  )
  return { store, set, ok }
}

/* ─── componentes auxiliares ─────────────────────────── */
function TField({ id, store, set, ph, rows }: { id: string; store: Store; set: (k: string, v: string | boolean) => void; ph?: string; rows?: number }) {
  const val = (store[id] as string) ?? ''
  const cls = 'w-full bg-[#f2f0ec] border border-transparent rounded px-3 py-2 text-[13.5px] font-[family-name:var(--font-body,sans-serif)] text-[var(--color-ink,#05262e)] outline-none'
  if (rows && rows > 1) return <textarea id={id} value={val} rows={rows} placeholder={ph} onChange={e => set(id, e.target.value)} className={cls} style={{ resize: 'vertical' }} />
  return <input type="text" id={id} value={val} placeholder={ph} onChange={e => set(id, e.target.value)} className={cls} />
}

function Chk({ id, store, set, label }: { id: string; store: Store; set: (k: string, v: string | boolean) => void; label: string }) {
  const checked = (store[id] as boolean) ?? false
  return (
    <label className="flex items-center gap-3 px-3 py-2 cursor-pointer select-none">
      <input type="checkbox" checked={checked} onChange={e => set(id, e.target.checked)} className="w-4 h-4 accent-[var(--color-ember,#eb5c2e)] shrink-0" />
      <span className="text-[13.5px] font-[family-name:var(--font-body,sans-serif)]" style={{ color: checked ? '#b0a596' : 'var(--color-ink,#05262e)', textDecoration: checked ? 'line-through' : 'none' }}>{label}</span>
    </label>
  )
}

function SH({ children, tag }: { children: React.ReactNode; tag?: string }) {
  return (
    <div className="flex justify-between items-baseline gap-3 pb-2 mb-4" style={{ borderBottom: '2px solid var(--color-ink,#05262e)' }}>
      <h2 className="text-[20px] font-bold font-[family-name:var(--font-display,sans-serif)]" style={{ color: 'var(--color-ink,#05262e)', margin: 0 }}>{children}</h2>
      {tag && <span className="text-[11px] uppercase tracking-widest whitespace-nowrap" style={{ color: '#b0a596' }}>{tag}</span>}
    </div>
  )
}

/* ─── componente principal ───────────────────────────── */
export function TrilhaClient() {
  const { store, set, ok } = useStore()

  if (!ok) {
    return (
      <div className="bg-ink min-h-screen flex items-center justify-center">
        <p className="text-taupe type-body">Carregando…</p>
      </div>
    )
  }

  return (
    <div style={{ minHeight: '100dvh', backgroundColor: 'var(--color-sand,#e8e0d6)' }}>

      {/* Cabeçalho */}
      <header style={{ backgroundColor: 'var(--color-ink,#05262e)', padding: '0 24px' }}>
        <div className="container-site" style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '56px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '20px' }}>
            <span style={{ fontFamily: 'var(--font-display,sans-serif)', fontSize: '16px', fontWeight: 700, color: 'var(--color-sand,#e8e0d6)' }}>Pira Labs</span>
            <span style={{ width: '1px', height: '16px', backgroundColor: 'var(--color-teal,#004757)' }} />
            <span style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '12px', color: '#b0a596', letterSpacing: '0.06em', textTransform: 'uppercase' }}>Área do cliente</span>
          </div>
          <form method="POST" action="/api/cliente/sair">
            <button type="submit" style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '13px', color: '#b0a596', background: 'none', border: 'none', cursor: 'pointer', letterSpacing: '0.04em', textTransform: 'uppercase' }}>Sair</button>
          </form>
        </div>
      </header>

      {/* Hero do charter */}
      <div style={{ backgroundColor: 'var(--color-teal,#004757)', padding: '40px 24px 36px' }}>
        <div className="container-site">
          <p style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '12px', color: '#b0a596', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 10px' }}>Project charter · Pira Labs para Trilha Carreiras</p>
          <h1 style={{ fontFamily: 'var(--font-display,sans-serif)', fontSize: 'clamp(24px,4vw,36px)', fontWeight: 700, color: 'var(--color-sand,#e8e0d6)', margin: '0 0 20px', lineHeight: 1.1 }}>Diagnóstico e convergências em recrutamento humano</h1>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(170px,1fr))', gap: '1px', backgroundColor: 'var(--color-ink,#05262e)', border: '1px solid var(--color-ink,#05262e)', borderRadius: '6px', overflow: 'hidden' }}>
            {[{ label: 'T0', value: '22/10/2026' }, { label: 'Versão', value: 'v1, onboarding' }, { label: 'Interlocutora Pira Labs', value: 'Gabriela Aguiar' }].map(f => (
              <div key={f.label} style={{ backgroundColor: 'var(--color-teal,#004757)', padding: '12px 14px' }}>
                <p style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '11px', color: '#b0a596', letterSpacing: '0.06em', textTransform: 'uppercase', margin: '0 0 3px' }}>{f.label}</p>
                <p style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '14px', fontWeight: 600, color: 'var(--color-sand,#e8e0d6)', margin: 0 }}>{f.value}</p>
              </div>
            ))}
            <div style={{ backgroundColor: 'var(--color-teal,#004757)', padding: '12px 14px' }}>
              <p style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '11px', color: '#b0a596', letterSpacing: '0.06em', textTransform: 'uppercase', margin: '0 0 3px' }}>Segmento</p>
              <select value={(store['seg'] as string) ?? ''} onChange={e => set('seg', e.target.value)} style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '14px', fontWeight: 600, color: 'var(--color-sand,#e8e0d6)', background: 'transparent', border: 'none', outline: 'none', padding: 0 }}>
                <option value="">A definir no kickoff</option>
                <option value="B2B">B2B</option>
                <option value="B2C">B2C</option>
              </select>
            </div>
          </div>
        </div>
      </div>

      {/* Corpo do charter */}
      <main className="container-site" style={{ padding: '48px 24px 80px', display: 'flex', flexDirection: 'column', gap: '48px' }}>

        {/* Objetivo */}
        <section>
          <SH tag="por que existe">Objetivo</SH>
          <p style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '14px', color: 'var(--color-ink,#05262e)', maxWidth: '68ch', marginBottom: '20px' }}>Entregar à Trilha um diagnóstico enxuto do segmento escolhido e uma leitura de convergências e tendências em recrutamento humano, para apoiar decisões de curto e médio prazo.</p>
          <div style={{ display: 'grid', gap: '12px' }}>
            {[{ id: 'obj_d', label: 'Decisão que a Trilha quer tomar nos próximos 90 dias' }, { id: 'obj_s', label: 'Como saberemos que o trabalho serviu' }].map(f => (
              <div key={f.id} style={{ display: 'grid', gridTemplateColumns: 'minmax(0,220px) minmax(0,1fr)', gap: '10px 16px', alignItems: 'start' }}>
                <label htmlFor={f.id} style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '13px', fontWeight: 600, color: 'var(--color-ink,#05262e)', paddingTop: '8px' }}>{f.label}</label>
                <TField id={f.id} store={store} set={set} rows={2} ph="A preencher no kickoff" />
              </div>
            ))}
          </div>
        </section>

        {/* Escopo */}
        <section>
          <SH tag="o que entra e o que não entra">Escopo</SH>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(280px,1fr))', gap: '16px' }}>
            <div style={{ background: '#fff', border: '1px solid #ddd', borderRadius: '6px', padding: '18px' }}>
              <p style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '11px', fontWeight: 600, color: 'var(--color-ember,#eb5c2e)', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 10px' }}>Dentro</p>
              <ul style={{ margin: 0, paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {['Entrega 1. Diagnóstico INSPIRA lean nas lentes de processos e governança, product market fit e go to market, aplicado ao segmento escolhido. Mapa de Entrega com ações urgentes priorizadas. PDF em português e devolutiva em vídeo de até 60 minutos.','Entrega 2, H1 (agir agora). Curadoria de até 5 soluções, tecnologias e contatos para as ações urgentes do Mapa, em planilha Excel.','Entrega 2, H3 (antecipar). Até 5 temas de convergências e tendências, com fontes verificáveis e sinais a monitorar. PDF em português e devolutiva em vídeo de até 60 minutos.','3 entrevistas por vídeo de até 90 minutos e uma rodada de ajustes por entrega.'].map((it, i) => <li key={i} style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '13.5px', color: 'var(--color-ink,#05262e)', lineHeight: 1.5 }}>{it}</li>)}
              </ul>
            </div>
            <div style={{ background: 'transparent', border: '1px dashed #bbb', borderRadius: '6px', padding: '18px' }}>
              <p style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '11px', fontWeight: 600, color: '#b0a596', letterSpacing: '0.08em', textTransform: 'uppercase', margin: '0 0 10px' }}>Fora</p>
              <ul style={{ margin: 0, paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
                {['Implementação, configuração ou contratação das soluções indicadas.','Serviços contínuos e suporte após a última devolutiva.','Análise do segmento não escolhido, entrevistas adicionais e revisões adicionais.','Aconselhamento jurídico, contábil, fiscal ou financeiro.','Garantia de receita, economia de tempo, desempenho ou outro resultado de negócio.'].map((it, i) => <li key={i} style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '13.5px', color: 'var(--color-ink,#05262e)', lineHeight: 1.5 }}>{it}</li>)}
              </ul>
            </div>
          </div>
        </section>

        {/* Pessoas */}
        <section>
          <SH tag="quem faz o quê">Pessoas</SH>
          <div style={{ overflowX: 'auto', border: '1px solid #ddd', borderRadius: '6px', background: '#fff' }}>
            <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: '640px' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--color-ink,#05262e)' }}>
                  {['Papel', 'Nome', 'E-mail', 'Confirmado'].map(h => <th key={h} style={{ textAlign: 'left', fontFamily: 'var(--font-body,sans-serif)', fontSize: '11px', fontWeight: 600, color: 'var(--color-sand,#e8e0d6)', letterSpacing: '0.06em', textTransform: 'uppercase', padding: '10px 14px', whiteSpace: 'nowrap' }}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {[
                  { id: 'p0', papel: 'Pira Labs: interlocutora e responsável pela entrega', nome: 'Gabriela Aguiar', email: 'gabriela.aguiar@piralabs.com.br', fixo: true },
                  { id: 'p1', papel: 'Trilha: patrocinador e entrevistado 1', nome: 'Bruno Martins', email: '', fixo: false },
                  { id: 'p2', papel: 'Trilha: ponto focal operacional', nome: '', email: '', fixo: false },
                  { id: 'p3', papel: 'Trilha: responsável pelo aceite das entregas', nome: '', email: '', fixo: false },
                  { id: 'p4', papel: 'Trilha: entrevistado 2, responsável por tecnologia', nome: '', email: '', fixo: false },
                  { id: 'p5', papel: 'Trilha: entrevistado 3, visão estratégica', nome: '', email: '', fixo: false },
                ].map((row, i) => (
                  <tr key={row.id} style={{ borderTop: i === 0 ? 'none' : '1px solid #eee' }}>
                    <td style={{ padding: '10px 14px', fontFamily: 'var(--font-body,sans-serif)', fontSize: '13.5px', fontWeight: 500, color: 'var(--color-ink,#05262e)', minWidth: '200px' }}>{row.papel}</td>
                    <td style={{ padding: '8px 14px', minWidth: '140px' }}>{row.fixo ? <span style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '14px', color: 'var(--color-ink,#05262e)' }}>{row.nome}</span> : <TField id={`${row.id}n`} store={store} set={set} ph={row.nome || 'a definir'} />}</td>
                    <td style={{ padding: '8px 14px', minWidth: '180px' }}>{row.fixo ? <span style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '13px', color: '#b0a596' }}>{row.email}</span> : <TField id={`${row.id}e`} store={store} set={set} ph="a definir" />}</td>
                    <td style={{ padding: '10px 14px', textAlign: 'center' }}><input type="checkbox" checked={row.fixo ? true : ((store[`${row.id}c`] as boolean) ?? false)} onChange={row.fixo ? undefined : e => set(`${row.id}c`, e.target.checked)} readOnly={row.fixo} className="w-4 h-4 accent-[var(--color-ember,#eb5c2e)]" /></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* Cronograma */}
        <section>
          <SH tag="dias úteis">Cronograma proposto</SH>
          <p style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '14px', color: 'var(--color-ink,#05262e)', maxWidth: '68ch', marginBottom: '16px' }}>Os prazos de referência contam a partir de marcos, não de datas fixas. D0 é o recebimento do último insumo.</p>
          <div style={{ overflowX: 'auto', border: '1px solid #ddd', borderRadius: '6px', background: '#fff' }}>
            <table style={{ borderCollapse: 'collapse', width: '100%', minWidth: '700px' }}>
              <thead>
                <tr style={{ backgroundColor: 'var(--color-ink,#05262e)' }}>
                  {['Marco', 'Quem', 'Prazo de referência', 'Data combinada', 'Status'].map(h => <th key={h} style={{ textAlign: 'left', fontFamily: 'var(--font-body,sans-serif)', fontSize: '11px', fontWeight: 600, color: 'var(--color-sand,#e8e0d6)', letterSpacing: '0.06em', textTransform: 'uppercase', padding: '10px 14px', whiteSpace: 'nowrap' }}>{h}</th>)}
                </tr>
              </thead>
              <tbody>
                {CRON_ITEMS.map((item, i) => {
                  const status = (store[`c${i}s`] as string) ?? 'Pendente'
                  return (
                    <tr key={i} style={{ borderTop: i === 0 ? 'none' : '1px solid #eee' }}>
                      <td style={{ padding: '10px 14px', fontFamily: 'var(--font-body,sans-serif)', fontSize: '13.5px', fontWeight: 500, color: 'var(--color-ink,#05262e)', minWidth: '220px' }}>{item.step}</td>
                      <td style={{ padding: '10px 14px', fontFamily: 'var(--font-body,sans-serif)', fontSize: '13px', color: '#b0a596', whiteSpace: 'nowrap' }}>{item.who}</td>
                      <td style={{ padding: '10px 14px', fontFamily: 'var(--font-body,sans-serif)', fontSize: '12px', color: '#b0a596', whiteSpace: 'nowrap' }}>{item.ref}</td>
                      <td style={{ padding: '8px 14px', minWidth: '130px' }}><TField id={`c${i}d`} store={store} set={set} ph="a definir" /></td>
                      <td style={{ padding: '8px 14px', minWidth: '130px' }}>
                        <select value={status} onChange={e => set(`c${i}s`, e.target.value)} style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '13px', color: STATUS_COLOR[status] ?? 'var(--color-ink,#05262e)', background: '#f2f0ec', border: '1px solid transparent', borderRadius: '4px', padding: '7px 10px', width: '100%' }}>
                          {STATUS_OPTS.map(s => <option key={s} value={s}>{s}</option>)}
                        </select>
                      </td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* Insumos */}
        <section>
          <SH tag="pasta compartilhada">Insumos da Trilha</SH>
          <p style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '14px', color: 'var(--color-ink,#05262e)', maxWidth: '68ch', marginBottom: '16px' }}>Se um item não existir, a Trilha informa por escrito e a análise registra a limitação. Faixas e percentuais bastam para dados financeiros.</p>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(240px,1fr))', gap: '14px' }}>
            {[
              { label: 'Prioridade 1', items: ['Funil dos últimos 12 meses do segmento','Indicadores de recolocação, sucesso e satisfação','Exemplo do relatório quinzenal, com adoção e feedback','Ferramentas e plano de automação','Prioridades dos próximos 12 meses','Serviços, programas e preços'] },
              { label: 'Prioridade 2', items: ['Receita e margem, em faixas','Base agregada por setor, porte e recompra','Métricas de LinkedIn, Trilha Cast, Clube do Recrutamento e site'] },
              { label: 'Prioridade 3', items: ['Organograma e fluxo de recolocação e outplacement','Concorrentes de referência'] },
            ].map(tier => (
              <div key={tier.label} style={{ background: '#fff', border: '1px solid #ddd', borderRadius: '6px', padding: '16px 18px' }}>
                <p style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '11px', fontWeight: 600, color: 'var(--color-ember,#eb5c2e)', letterSpacing: '0.06em', textTransform: 'uppercase', margin: '0 0 10px' }}>{tier.label}</p>
                <ul style={{ margin: 0, paddingLeft: '16px', display: 'flex', flexDirection: 'column', gap: '6px' }}>
                  {tier.items.map((it, i) => <li key={i} style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '13.5px', color: 'var(--color-ink,#05262e)', lineHeight: 1.5 }}>{it}</li>)}
                </ul>
              </div>
            ))}
          </div>
        </section>

        {/* Regras */}
        <section>
          <SH tag="como combinamos">Regras de trabalho</SH>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit,minmax(290px,1fr))', gap: '14px 28px' }}>
            {[
              { title: 'Canais', body: 'A comunicação da Pira Labs ocorre por e-mail, com cópia ao responsável pelo aceite.' },
              { title: 'Dados', body: 'A Trilha fornece dados agregados ou anonimizados. Dados pessoais só após definição escrita de necessidade, finalidade e responsabilidades.' },
              { title: 'Entrevistas', body: 'Falas usadas sem atribuição de autoria, salvo autorização. Gravação e transcrição só com consentimento prévio.' },
              { title: 'IA', body: 'Apoio sob revisão e responsabilidade humanas, em ferramentas com treinamento desativado e sem dados pessoais identificáveis.' },
              { title: 'Independência', body: 'A Pira Labs não recebe comissão, desconto ou vantagem dos fornecedores indicados e informa por escrito relações prévias com os itens.' },
              { title: 'Transparência de papel', body: 'Gabriela Aguiar, que conduz o diagnóstico, também é beneficiária individual do Trilha IC. O conteúdo das sessões só entra no diagnóstico com autorização dela.' },
            ].map(r => (
              <div key={r.title}>
                <p style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '14px', fontWeight: 600, color: 'var(--color-ink,#05262e)', margin: '0 0 2px' }}>{r.title}</p>
                <p style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '13.5px', color: '#b0a596', margin: 0, lineHeight: 1.55 }}>{r.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Premissas */}
        <section>
          <SH tag="o que pode mexer no prazo">Premissas e riscos</SH>
          <ul style={{ margin: 0, paddingLeft: '18px', display: 'flex', flexDirection: 'column', gap: '8px' }}>
            {['Atraso de insumo ou de agenda da Trilha suspende apenas os prazos que dependem dele, pelo período efetivo do atraso, sem contagem duplicada.','Se o D0 não ocorrer em até 30 dias úteis após T0, as partes se reúnem em 5 dias úteis para repactuar o calendário por escrito.','Insumo inexistente não trava o trabalho: a análise se adapta e registra a limitação, e as entrevistas preenchem lacunas.'].map((it, i) => <li key={i} style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '14px', color: 'var(--color-ink,#05262e)', lineHeight: 1.6 }}>{it}</li>)}
          </ul>
        </section>

        {/* Kickoff */}
        <section>
          <SH tag="marcar durante a sessão">Decisões do kickoff</SH>
          <div style={{ background: '#fff', border: '1px solid #ddd', borderRadius: '6px', padding: '8px' }}>
            {[
              { id: 'k0', label: 'Segmento escolhido: B2B ou B2C' },
              { id: 'k1', label: 'Ponto focal operacional nomeado' },
              { id: 'k2', label: 'Responsável pelo aceite das entregas nomeado' },
              { id: 'k3', label: 'Terceira pessoa entrevistada, com nome, cargo e e-mail' },
              { id: 'k4', label: 'Três janelas de agenda por entrevistado' },
              { id: 'k5', label: 'Pasta compartilhada aberta e itens de prioridade 1 mapeados' },
              { id: 'k6', label: 'Combinados de gravação, sigilo e atribuição de falas confirmados' },
            ].map(item => <Chk key={item.id} id={item.id} store={store} set={set} label={item.label} />)}
          </div>
        </section>

      </main>

      {/* Rodapé */}
      <footer style={{ backgroundColor: 'var(--color-ink,#05262e)', padding: '24px', textAlign: 'center' }}>
        <p style={{ fontFamily: 'var(--font-body,sans-serif)', fontSize: '12px', color: '#b0a596', margin: 0 }}>Os campos ficam salvos apenas neste navegador. Para compartilhar o que foi combinado, confirme por e-mail após a sessão.</p>
      </footer>

    </div>
  )
}
