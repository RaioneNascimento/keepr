import {
  RARITY_DISPLAY_ORDER,
  RARITY_LABELS,
  rarityGradients,
} from '@/constants/rarity'

import './index.css'

const FEATURES = [
  {
    icon: '🎮',
    title: 'Catálogo completo',
    body: 'Registre seus consoles e games com foto, plataforma, categoria e todos os detalhes que importam para um colecionador.',
  },
  {
    icon: '🏆',
    title: 'Sistema de raridade',
    body: 'Cada item classificado automaticamente — de Comum a Lendário. Saiba o que você tem de especial na sua coleção.',
  },
  {
    icon: '💰',
    title: 'Valor de mercado',
    body: 'Integração com PriceCharting para mostrar quanto seu item vale hoje — em tempo real.',
    badge: 'Em breve',
  },
  {
    icon: '🔍',
    title: 'Variantes e edições',
    body: 'Integração com Console Variations para identificar edições regionais, variantes raras e detalhes de fabricação.',
    badge: 'Em breve',
  },
  {
    icon: '🌙',
    title: 'Dark mode nativo',
    body: 'Porque colecionadores merecem uma UX à altura da coleção deles.',
  },
  {
    icon: '📱',
    title: 'Web e mobile',
    body: 'Acesse de qualquer lugar. Keepr está disponível no navegador e no app mobile.',
  },
] as const

function LogoWordmark({ className }: { className?: string }) {
  return (
    <div className={className}>
      Keep<span className="text-landing-red">r</span>
    </div>
  )
}

export default function App() {
  return (
    <div className="min-h-screen overflow-x-hidden bg-landing-bg font-landing text-landing-text">
      <nav className="fixed left-0 right-0 top-0 z-[100] flex items-center justify-between border-b border-landing-border bg-[rgba(10,10,10,0.85)] px-6 py-4 backdrop-blur-md md:px-12 md:py-5">
        <LogoWordmark className="font-display text-[1.4rem] font-extrabold tracking-[-0.5px] text-landing-text" />
        <div className="rounded-full border border-landing-red px-3 py-1 text-[0.7rem] font-medium uppercase tracking-[0.08em] text-landing-red">
          Em desenvolvimento
        </div>
      </nav>

      <section className="relative flex min-h-screen flex-col items-center justify-center overflow-hidden px-6 pb-20 pt-[120px] text-center md:px-6">
        <div
          className="pointer-events-none absolute inset-0"
          aria-hidden
        >
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_60%_50%_at_50%_-10%,rgba(232,25,44,0.18)_0%,transparent_70%)]" />
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_40%_30%_at_80%_80%,rgba(232,25,44,0.06)_0%,transparent_60%)]" />
        </div>

        <div className="relative z-[1] flex flex-col items-center">
          <div className="mb-6 flex items-center gap-2 opacity-0 animate-landing-1">
            <span className="h-px w-6 bg-landing-red opacity-60" aria-hidden />
            <span className="text-xs font-medium uppercase tracking-[0.12em] text-landing-red">
              Para colecionadores de verdade
            </span>
            <span className="h-px w-6 bg-landing-red opacity-60" aria-hidden />
          </div>

          <h1 className="max-w-[820px] font-display text-[clamp(2.8rem,7vw,5.5rem)] font-extrabold leading-[1.05] tracking-[-2px] opacity-0 animate-landing-2">
            Sua coleção <em className="not-italic text-landing-red">retrô,</em>
            <br />
            organizada.
          </h1>

          <p className="mt-6 max-w-[520px] text-lg font-light leading-[1.7] text-landing-muted opacity-0 animate-landing-3">
            Chega de planilha. Gerencie seus consoles e games com valor de mercado
            real e informações de raridade — tudo em um lugar.
          </p>

          <div className="relative mt-16 w-full max-w-[860px] opacity-0 animate-landing-6">
            <div
              className="pointer-events-none absolute -bottom-10 left-[10%] right-[10%] h-20 rounded-full bg-landing-red opacity-15 blur-[60px]"
              aria-hidden
            />
            <img
              src="/landing/hero.jpg"
              alt="Keepr App — Painel Geral e Perfil"
              className="w-full rounded-3xl shadow-[0_40px_80px_rgba(0,0,0,0.6),0_0_0_1px_rgba(255,255,255,0.07)]"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto max-w-[1100px] px-6 py-[60px]">
        <div className="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-landing-red">
          O que é o Keepr
        </div>
        <h2 className="mt-4 max-w-[560px] font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight tracking-[-1px]">
          Tudo que um colecionador precisa
        </h2>
        <div className="mt-14 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((f) => (
            <article
              key={f.title}
              className="rounded-2xl border border-landing-border bg-landing-card p-8 transition hover:-translate-y-[3px] hover:border-[rgba(232,25,44,0.3)]"
            >
              <span className="mb-4 block text-[1.8rem]" aria-hidden>
                {f.icon}
              </span>
              <h3 className="mb-2.5 font-display text-[1.05rem] font-bold">
                {f.title}
              </h3>
              <p className="text-[0.9rem] leading-[1.65] text-landing-muted">
                {f.body}
              </p>
              {'badge' in f && f.badge ? (
                <span className="mt-3 inline-block rounded-full border border-[rgba(232,25,44,0.4)] px-2.5 py-0.5 text-[0.68rem] font-medium uppercase tracking-[0.08em] text-landing-red">
                  {f.badge}
                </span>
              ) : null}
            </article>
          ))}
        </div>
      </section>

      <div className="border-y border-landing-border bg-landing-card px-6 py-20 pb-[100px] pt-20">
        <div className="mx-auto grid max-w-[1100px] grid-cols-1 items-center gap-10 md:grid-cols-2 md:gap-10">
          <div>
            <div className="text-[0.72rem] font-medium uppercase tracking-[0.14em] text-landing-red">
              Interface
            </div>
            <h2 className="mt-4 font-display text-[clamp(2rem,4vw,3rem)] font-extrabold leading-tight tracking-[-1px]">
              Feito para quem leva a coleção a sério
            </h2>
            <p className="mt-5 text-[0.95rem] font-light leading-[1.7] text-landing-muted">
              Do Painel Geral com seus itens favoritos ao perfil com planos e
              estatísticas — cada tela foi pensada para tornar o gerenciamento da
              sua coleção uma experiência, não uma tarefa.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              {RARITY_DISPLAY_ORDER.map((rarity) => {
                const [from, to] = rarityGradients[rarity]
                return (
                  <span
                    key={rarity}
                    className="inline-block rounded-xl px-3 py-1 font-display text-xs font-bold text-white"
                    style={{
                      backgroundImage: `linear-gradient(135deg, ${from}, ${to})`,
                    }}
                  >
                    {RARITY_LABELS[rarity]}
                  </span>
                )
              })}
            </div>
          </div>
          <div className="mt-8 flex justify-center gap-5 md:mt-0">
            <img
              src="/landing/phone-left.jpg"
              alt="Home"
              className="w-[46%] rounded-[28px] shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
            />
            <img
              src="/landing/phone-right.jpg"
              alt="Perfil"
              className="w-[46%] rounded-[28px] shadow-[0_24px_60px_rgba(0,0,0,0.5)]"
            />
          </div>
        </div>
      </div>

      <footer className="flex flex-col flex-wrap items-center justify-between gap-4 border-t border-landing-border px-6 py-8 text-center md:flex-row md:px-12 md:text-left">
        <LogoWordmark className="font-display text-[1.1rem] font-extrabold tracking-[-0.5px] text-landing-text" />
        <p className="text-[0.8rem] text-landing-muted">
          keepr.dev.br — Em desenvolvimento com 🎮 por Raione Nascimento
        </p>
      </footer>
    </div>
  )
}
