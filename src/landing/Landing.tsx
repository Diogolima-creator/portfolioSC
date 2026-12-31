import '@fontsource-variable/geist'
import './landing.css'
import { useEffect, useLayoutEffect, useRef, useState, useSyncExternalStore, type ReactNode } from 'react'
import { flushSync } from 'react-dom'
import { AnimatePresence, motion, useMotionValueEvent, useReducedMotion, useScroll, useTransform, type MotionStyle, type MotionValue } from 'framer-motion'
import { LuArrowRight, LuArrowUpRight, LuLayoutGrid, LuMail, LuMonitorSmartphone, LuPause, LuPlay, LuUsers } from 'react-icons/lu'
import type { IconType } from 'react-icons'
import { useLanguage } from '../contexts/LanguageContext'
import { ExpandableTabs } from './ExpandableTabs'
import { Mar } from './Mar'
import { usePerto } from './usePerto'
import { Viajantes } from './Viajantes'

const CONTATO = '#contato'
const EMAIL = 'mailto:contato@brig.dev.br'

/** t('texto em português', 'english text') */
const useT = () => { const { language } = useLanguage(); return (pt: string, en: string) => (language === 'pt' ? pt : en) }

function Topo() {
  const t = useT()
  const { language, setLanguage } = useLanguage()
  return (
    <header className="sticky top-0 z-40 bg-white">
      <div className="mx-auto flex h-16 max-w-[1440px] items-center justify-between px-5 md:px-8">
        <a href="#inicio" className="flex min-h-11 items-center gap-2.5 text-[19px] font-semibold tracking-[-0.03em]"><img src="/landing/brig-icone.png" alt="" className="w-7" />brig.dev</a>
        <nav aria-label={t('Principal', 'Main')} className="flex items-center gap-3 text-[15px] md:gap-8">
          <a className="topo-link" href="#servicos">{t('Serviços', 'Services')}</a>
          <a className="topo-link" href="#projetos">{t('Projetos', 'Projects')}</a>
          <a className="topo-link so-largo" href="#caminho">{t('Como trabalhamos', 'How we work')}</a>
          <a className="topo-link" href="#equipe">{t('Equipe', 'Team')}</a>
          <button type="button" onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')} className="min-h-11 min-w-11 cursor-pointer hover:text-[color:var(--suave)]" aria-label={language === 'pt' ? 'Switch to English' : 'Mudar para português'}>{language === 'pt' ? 'EN' : 'PT'}</button>
          <a className="botao pequeno" href={CONTATO}>{t('Falar', 'Talk')}<span className="max-[429px]:hidden">&nbsp;{t('com a Brig', 'to Brig')}</span></a>
        </nav>
      </div>
    </header>
  )
}

/** Painel preto que se abre até as bordas da tela conforme sobe. */
function PainelPreto({ className = '', children }: { className?: string; children: ReactNode }) {
  const ref = useRef<HTMLDivElement>(null)
  const reduz = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.72', 'start 0.08'] })
  const recorte = useTransform(scrollYProgress, (p) => `inset(0 calc(var(--margem) * ${1 - p}) round ${20 * (1 - p)}px)`)
  return <motion.div ref={ref} style={reduz ? undefined : { clipPath: recorte }} className={`painel-preto ${className}`}>{children}</motion.div>
}

function Abertura({ parado, setParado }: { parado: boolean; setParado: (v: boolean) => void }) {
  const reduz = useReducedMotion()
  const t = useT()
  return (
    <section id="inicio" className="scroll-mt-16">
      <div className="mx-auto max-w-[1000px] px-4 pb-9 pt-10 text-center md:pb-10 md:pt-9">
        <h1 className="text-[clamp(42px,min(5.4vw,8.4vh),84px)] font-medium leading-[1.02] tracking-[-0.055em]">{t('Software sob medida para a sua empresa', 'Custom software for your business')}</h1>
        <p className="mx-auto mt-4 max-w-[590px] px-3 text-[18px] leading-normal text-[color:var(--suave)] md:text-[20px]">{t('A Brig projeta, constrói e mantém sites, aplicativos e sistemas, com suporte técnico 24 horas por dia.', 'Brig designs, builds and maintains websites, apps and systems, with technical support 24 hours a day.')}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 md:gap-x-7 gap-y-2"><a className="botao" href={CONTATO}>{t('Falar com a Brig', 'Talk to Brig')}</a><a className="seta" href="#servicos">{t('Ver o que fazemos', 'See what we do')} <LuArrowRight size={18} /></a></div>
      </div>
      <PainelPreto className="abertura">
        <Mar parado={parado} />
        <div data-forma="barco" role="img" aria-label={t('O barco da Brig, formado por pontos de luz, navega sobre o mar.', 'The Brig ship, made of points of light, sails over the sea.')} className="barco-abertura" />
        {!reduz && <button type="button" className="pausa" onClick={() => setParado(!parado)} aria-label={parado ? t('Continuar animação', 'Resume animation') : t('Pausar animação', 'Pause animation')}>{parado ? <LuPlay size={17} fill="currentColor" /> : <LuPause size={17} fill="currentColor" />}</button>}
      </PainelPreto>
    </section>
  )
}

type T = ReturnType<typeof useT>
type Cena = { id: string; nome: string; texto: string; itens: [string, string][]; prova?: { selo?: string; nome: string; tec: string; href: string } }
const IDS = ['sites', 'apps', 'ia', 'nuvem', 'suporte']
const cenas = (t: T): Cena[] => [
  { id: 'sites', nome: t('Sites e sistemas', 'Websites and systems'), texto: t('Do site que apresenta a empresa ao sistema que roda a operação inteira.', 'From the website that presents your company to the system that runs the whole operation.'),
    itens: [[t('Sites e landing pages', 'Websites and landing pages'), t('Rápidos, bonitos no celular e preparados para busca.', 'Fast, great on phones and ready for search.')], [t('Sistemas sob medida', 'Custom systems'), t('Painéis, cadastros e processos no formato da sua empresa.', 'Dashboards, records and processes shaped to your company.')], [t('Integrações', 'Integrations'), t('O sistema novo conversa com os que você já usa.', 'The new system talks to the ones you already use.')]],
    prova: { nome: 'FechaLead', tec: 'Next.js, NestJS, PostgreSQL, Redis', href: 'https://fechalead.com.br/' } },
  { id: 'apps', nome: t('Aplicativos', 'Mobile apps'), texto: t('Aplicativos para Android e iPhone que o seu cliente abre todo dia.', 'Android and iPhone apps your customers open every day.'),
    itens: [[t('Nas duas lojas', 'On both stores'), t('Do protótipo à publicação no Google Play e na App Store.', 'From prototype to release on Google Play and the App Store.')], [t('Recursos do aparelho', 'Device features'), t('Câmera, leitura de código de barras e notificações.', 'Camera, barcode scanning and notifications.')], [t('Desempenho', 'Performance'), t('Nativo ou híbrido, conforme o que o projeto pede.', 'Native or hybrid, depending on what the project needs.')]],
    prova: { nome: 'VendPerto', tec: 'React Native, TypeScript, AWS Rekognition, OneSignal', href: '#projetos' } },
  { id: 'ia', nome: t('Inteligência artificial', 'Artificial intelligence'), texto: t('IA que trabalha dentro do seu processo, com regra clara do que pode e do que não pode fazer.', 'AI that works inside your process, with clear rules on what it can and cannot do.'),
    itens: [[t('Atendimento no WhatsApp', 'WhatsApp service'), t('Responde com a sua tabela e chama você quando não sabe.', 'Answers from your price list and calls you when it does not know.')], [t('Imagens e documentos', 'Images and documents'), t('Reconhecimento por câmera e conferência de boletos.', 'Camera recognition and invoice checking.')], [t('Apoio a vendas', 'Sales support'), t('Encontra empresas e prepara a primeira conversa.', 'Finds companies and prepares the first conversation.')]],
    prova: { selo: t('Em pré-venda', 'On pre-sale'), nome: 'Time Ágil', tec: t('Cinco funcionários de IA no WhatsApp', 'Five AI employees on WhatsApp'), href: 'https://agil.movimentaoficial.com.br/' } },
  { id: 'nuvem', nome: t('Nuvem e segurança', 'Cloud and security'), texto: t('Infraestrutura que cresce com a sua operação e protege os seus dados.', 'Infrastructure that grows with your operation and protects your data.'),
    itens: [[t('Implantação e gestão', 'Deployment and management'), t('Seu sistema no ar, com escala quando a demanda cresce.', 'Your system online, scaling as demand grows.')], [t('Cibersegurança', 'Cybersecurity'), t('Proteção de dados e de sistemas.', 'Protection for data and systems.')], [t('Consultoria de TI', 'IT consulting'), t('Revisão de processos e de infraestrutura, com plano do que mudar.', 'Review of processes and infrastructure, with a plan for what to change.')]] },
  { id: 'suporte', nome: t('Suporte 24/7', '24/7 support'), texto: t('O trabalho continua depois da entrega. Madrugada, fim de semana ou feriado, tem gente da Brig do outro lado.', 'The work continues after delivery. Late at night, on weekends or holidays, someone from Brig is on the other side.'),
    itens: [[t('Todos os dias', 'Every day'), t('Atendimento técnico 24 horas, 7 dias por semana.', 'Technical support 24 hours a day, 7 days a week.')], [t('Continuidade', 'Continuity'), t('Falhas tratadas para a sua operação não parar.', 'Failures handled so your operation does not stop.')], [t('Direto com a equipe', 'Straight to the team'), t('Você fala com quem construiu o sistema.', 'You talk to the people who built the system.')]] },
]

const TELA_ALTA = '(min-width: 1024px) and (min-height: 620px) and (prefers-reduced-motion: no-preference)'
const assinar = (f: () => void) => { const m = matchMedia(TELA_ALTA); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }

const SOBE = { fora: { opacity: 0, y: 44 }, dentro: { opacity: 1, y: 0, transition: { duration: .7, ease: [.16, 1, .3, 1] as const } }, sai: { opacity: 0, y: -24, transition: { duration: .16 } } }
function TextoCena({ c, vivo }: { c: Cena; vivo: boolean }) {
  const t = useT()
  const v = vivo ? SOBE : undefined
  return (
    <motion.div initial={vivo ? 'fora' : false} animate="dentro" exit="sai" transition={{ staggerChildren: vivo ? .06 : 0 }} className="texto-cena">
      <motion.h3 variants={v}>{c.nome}</motion.h3>
      <motion.p variants={v} className="resumo">{c.texto}</motion.p>
      <dl>{c.itens.map(([a, b]) => <motion.div key={a} variants={v}><dt>{a}</dt><dd>{b}</dd></motion.div>)}</dl>
      {c.prova ? <motion.a variants={v} href={c.prova.href} className="prova"><span>{c.prova.selo ?? t('Já no ar', 'Already live')}</span><b>{c.prova.nome}</b><i>{c.prova.tec}</i><LuArrowUpRight size={20} aria-hidden /></motion.a> : null}
    </motion.div>
  )
}

/** Continuação da abertura: o mesmo mar escuro, e o barco vira cada serviço. */
function Servicos({ parado }: { parado: boolean }) {
  const t = useT()
  const CENAS = cenas(t)
  // Em telas altas a cena fica presa e a rolagem troca o serviço. Nas demais, as cenas vêm uma depois da outra.
  const preso = useSyncExternalStore(assinar, () => matchMedia(TELA_ALTA).matches)
  const [id, setId] = useState(IDS[0])
  const secao = useRef<HTMLElement>(null)
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})
  const { scrollYProgress } = useScroll({ target: secao, offset: ['start start', 'end end'] })
  useMotionValueEvent(scrollYProgress, 'change', (p) => { if (preso) setId(IDS[Math.min(IDS.length - 1, Math.floor(p * IDS.length))]) })
  const ir = (n: string) => {
    const e = secao.current
    if (e) scrollTo({ top: e.getBoundingClientRect().top + scrollY + ((IDS.indexOf(n) + .5) / IDS.length) * (e.offsetHeight - innerHeight), behavior: 'smooth' })
  }
  const teclar = (e: React.KeyboardEvent) => {
    const d = ['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(e.key) ? -1 : 0
    const ponta = e.key === 'Home' ? IDS[0] : e.key === 'End' ? IDS[IDS.length - 1] : null
    if (!d && !ponta) return
    e.preventDefault()
    // Parte da aba em foco, não da ativa: setas rápidas não perdem passo enquanto a rolagem chega.
    const foco = IDS.find((i) => refs.current[i] === document.activeElement) ?? id
    const n = ponta ?? IDS[(IDS.indexOf(foco) + d + IDS.length) % IDS.length]
    ir(n); refs.current[n]?.focus({ preventScroll: true })
  }
  const titulo = <h2>{t('Uma equipe para o projeto inteiro', 'One team for the whole project')}</h2>
  if (!preso) return (
    <section id="servicos" ref={secao} className="servicos">
      {titulo}
      {CENAS.map((c) => <article key={c.id} className="cena"><div data-forma={c.id} aria-hidden className="forma-cena" /><TextoCena c={c} vivo={false} /></article>)}
    </section>
  )
  return (
    <section id="servicos" ref={secao} className="servicos preso">
      <div className="palco-cenas">
        <Mar parado={parado} className="mar-lateral" />
        {titulo}
        <div id="painel" role="tabpanel" aria-labelledby={`aba-${id}`} className="cena">
          <AnimatePresence mode="wait" initial={false}><TextoCena key={id} c={CENAS[IDS.indexOf(id)]} vivo /></AnimatePresence>
          <div data-forma={id} aria-hidden className="forma-cena" />
        </div>
        <div role="tablist" aria-label={t('Serviços', 'Services')} className="trilha" onKeyDown={teclar}>
          {CENAS.map((c, i) => <Passo key={c.id} p={scrollYProgress} i={i}><button ref={(n) => { refs.current[c.id] = n }} type="button" role="tab" id={`aba-${c.id}`} aria-controls="painel" aria-selected={c.id === id} tabIndex={c.id === id ? 0 : -1} onClick={() => ir(c.id)}>{c.nome}</button></Passo>)}
        </div>
      </div>
    </section>
  )
}
function Passo({ p, i, children }: { p: MotionValue<number>; i: number; children: ReactNode }) {
  const escala = useTransform(p, [i / IDS.length, (i + 1) / IDS.length], [0, 1])
  return <div role="presentation" className="passo"><motion.span aria-hidden style={{ scaleX: escala }} />{children}</div>
}

/** Página do projeto dentro da moldura: ela rola junto com a rolagem do visitante. */
function TelaViva({ src, alt }: { src: string; alt: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const reduz = useReducedMotion()
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.6', 'end 0'] })
  return <span ref={ref} className="tela"><motion.img src={src} alt={alt} loading="lazy" style={reduz ? undefined : { '--rolagem': scrollYProgress } as MotionStyle} /></span>
}

function Projetos() {
  const t = useT()
  const itens = [
    { nome: 'VendPerto', texto: t('O app de uma rede de minimercados e padarias em condomínios e empresas. O cliente entra, escolhe e finaliza a compra pelo celular.', 'The app of a network of minimarkets and bakeries in residential buildings and companies. Customers walk in, choose and check out on their phones.'),
      faz: [t('Abre a porta do mercado pelo celular', 'Unlocks the market door from the phone'), t('Lê o código de barras e mostra o preço', 'Scans the barcode and shows the price'), t('Ofertas, carrinho e compra no app', 'Offers, cart and checkout in the app')],
      tec: 'React Native, TypeScript, AWS Rekognition, OneSignal', links: [['Google Play', 'https://play.google.com/store/apps/details?id=com.vendperto.app'], ['App Store', 'https://apps.apple.com/br/app/vendperto/id6759847437?l=en-GB']],
      fala: t('“Estou adorando o app! A experiência é limpa e funcional. Sou fã do trabalho de vocês!”', '“I am loving the app! The experience is clean and functional. I am a fan of your work!”'), visual: <div className="aparelho"><img src="/images/vendperto.jpg" loading="lazy" alt={t('Tela inicial do app VendPerto', 'VendPerto app home screen')} /></div> },
    { nome: 'FechaLead', texto: t('Prospecção B2B para quem presta serviço. A partir do perfil do negócio, encontra empresas com potencial e prepara a conversa.', 'B2B prospecting for service providers. From your business profile, it finds companies with potential and prepares the conversation.'),
      faz: [t('Busca empresas alinhadas ao serviço', 'Searches for companies that match the service'), t('Reúne informações para abordar com contexto', 'Gathers information to approach with context'), t('Organiza contatos e próximas conversas', 'Organizes contacts and next conversations')],
      tec: 'Next.js, NestJS, TypeScript, PostgreSQL, Redis', links: [['fechalead.com.br', 'https://fechalead.com.br/']], visual: <TelaViva src="/landing/projeto-fechalead.webp" alt={t('Página inicial do FechaLead', 'FechaLead home page')} /> },
    { nome: 'Movimenta', texto: t('Produto da Brig para quem cuida de uma ou várias marcas. O vídeo pronto entra, e a rotina de publicação sai organizada.', 'A Brig product for people who run one or several brands. The finished video goes in and an organized posting routine comes out.'),
      faz: [t('Vídeo, legenda e capa no mesmo fluxo', 'Video, caption and cover in the same flow'), t('Calendário com dia, hora e rede de cada envio', 'Calendar with day, time and network for each post'), t('Resultados para escolher o próximo post', 'Results to choose the next post')],
      tec: t('Instagram, YouTube Shorts e TikTok', 'Instagram, YouTube Shorts and TikTok'), links: [['movimentaoficial.com.br', 'https://movimentaoficial.com.br/']], visual: <TelaViva src="/landing/projeto-movimenta.webp" alt={t('Página inicial do Movimenta', 'Movimenta home page')} /> },
    { nome: 'Time Ágil', texto: t('Cinco funcionários de IA que trabalham juntos no WhatsApp da empresa. Cada um tem a sua função, e um confere os outros.', 'Five AI employees working together on the company WhatsApp. Each one has a role, and one checks the others.'),
      faz: [t('Responde clientes com o preço da sua tabela', 'Answers customers with your price list'), t('Retoma quem pediu preço e sumiu', 'Follows up with people who asked for a price and vanished'), t('Confere boleto em foto ou PDF', 'Checks invoices from a photo or PDF')],
      tec: t('Em pré-venda', 'On pre-sale'), links: [['agil.movimentaoficial.com.br', 'https://agil.movimentaoficial.com.br/']], visual: <TelaViva src="/landing/projeto-agil.webp" alt={t('Página inicial do Time Ágil', 'Time Ágil home page')} /> },
  ]
  return (
    <section id="projetos" className="projetos">
      <div className="cabeca"><h2 className="titulo">{t('O que já saiu do papel', 'What is already out there')}</h2><div data-forma="janelas" aria-hidden className="canto" /></div>
      {itens.map((p, i) => (
        <article key={p.nome} className={`projeto ${i % 2 ? 'escuro' : ''}`} style={{ top: `${84 + i * 14}px` }}>
          <div className="sobre">
            <h3>{p.nome}</h3>
            <p>{p.texto}</p>
            <ul>{p.faz.map((x) => <li key={x}>{x}</li>)}</ul>
            {p.fala ? <blockquote>{p.fala}<cite>Lusandro Araujo, {t('CTO do VendPerto', 'CTO at VendPerto')}</cite></blockquote> : null}
            <p className="tec">{p.tec}</p>
            <div className="links">{p.links.map(([n, h]) => <a key={n} href={h}>{n}<LuArrowUpRight size={18} aria-hidden /></a>)}</div>
          </div>
          <div className="mostra">{p.visual}</div>
        </article>
      ))}
    </section>
  )
}

const LARGO = '(min-width: 1024px)'
const assinarLargo = (f: () => void) => { const m = matchMedia(LARGO); m.addEventListener('change', f); return () => m.removeEventListener('change', f) }

/** Situações em que uma empresa procura a Brig. O desenho ao lado acompanha a linha que está no meio da tela. */
function Quando() {
  const t = useT()
  const largo = useSyncExternalStore(assinarLargo, () => matchMedia(LARGO).matches)
  const [ativa, setAtiva] = useState(0)
  const lista = useRef<HTMLUListElement>(null)
  useEffect(() => {
    const itens = [...(lista.current?.children ?? [])]
    const o = new IntersectionObserver((es) => { for (const e of es) if (e.isIntersecting) setAtiva(itens.indexOf(e.target)) }, { rootMargin: '-60% 0px -38% 0px' })
    itens.forEach((i) => o.observe(i))
    return () => o.disconnect()
  }, [])
  const casos = [
    { forma: 'planilha', dor: t('A empresa cresceu e a planilha não dá mais conta.', 'The company grew and the spreadsheet can no longer keep up.'), faz: t('A gente transforma o processo em um sistema, com cadastro, permissão por pessoa e histórico do que mudou.', 'We turn the process into a system, with records, permissions per person and a history of what changed.') },
    { forma: 'ligacao', dor: t('Cada área usa um sistema, e nenhum conversa com o outro.', 'Each area uses its own system, and none of them talk to each other.'), faz: t('A gente integra o que você já tem. O dado entra uma vez e chega a quem precisa.', 'We integrate what you already have. Data goes in once and reaches whoever needs it.') },
    { forma: 'apps', dor: t('O cliente quer resolver tudo pelo celular.', 'Customers want to do everything on their phones.'), faz: t('A gente cria o aplicativo e cuida da publicação no Google Play e na App Store.', 'We build the app and take care of releasing it on Google Play and the App Store.') },
    { forma: 'alerta', dor: t('Quando o sistema cai, ninguém atende.', 'When the system goes down, nobody answers.'), faz: t('A gente mantém o que construiu, com suporte técnico 24 horas por dia, 7 dias por semana.', 'We maintain what we build, with technical support 24 hours a day, 7 days a week.') },
  ]
  return (
    <section id="quando" className="quando">
      <h2 className="titulo">{t('Quando uma empresa chama a Brig', 'When a company calls Brig')}</h2>
      <div className="quando-dentro">
        {largo ? <div className="quando-lado"><div data-forma={casos[ativa].forma} aria-hidden className="forma-quando" /></div> : null}
        <ul ref={lista}>{casos.map((c, i) => <li key={c.forma} className={i === ativa ? 'ativa' : ''}>{largo ? null : <div data-forma={c.forma} aria-hidden className="forma-quando" />}<h3>{c.dor}</h3><p>{c.faz}</p></li>)}</ul>
      </div>
      <a className="seta" href={CONTATO}>{t('Contar o caso da minha empresa', 'Tell us about my company')} <LuArrowRight size={18} aria-hidden /></a>
    </section>
  )
}

/** O projeto como uma rota: o barco avança da conversa ao suporte conforme a rolagem. */
function Caminho() {
  const t = useT()
  const reduz = useReducedMotion()
  const ref = useRef<HTMLDivElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.7', 'start 0.2'] })
  const left = useTransform(scrollYProgress, [0, 1], ['0%', '100%'])
  const passos = [
    [t('Conversa', 'Conversation'), t('Você conta o problema. A gente entende como a empresa trabalha hoje e o que não pode parar.', 'You tell us the problem. We learn how the company works today and what cannot stop.')],
    [t('Proposta', 'Proposal'), t('Escopo, prazo e valor por escrito, antes de qualquer linha de código.', 'Scope, schedule and price in writing, before any line of code.')],
    [t('Construção', 'Build'), t('O sistema chega em partes. Sua equipe testa cada uma e pede ajustes no caminho.', 'The system arrives in parts. Your team tests each one and asks for changes along the way.')],
    [t('Suporte', 'Support'), t('Entrou no ar, a gente continua. Atendimento técnico 24 horas por dia.', 'Once it is live, we stay. Technical support 24 hours a day.')],
  ]
  return (
    <section id="caminho" className="caminho">
      <h2 className="titulo">{t('Da conversa ao sistema no ar', 'From conversation to a live system')}</h2>
      <div ref={ref} className="rota" aria-hidden><motion.span className="rota-feita" style={{ width: reduz ? '100%' : left }} /><div className="rota-trilho"><motion.div data-forma="barco-ida" className="rota-barco" style={{ left: reduz ? '100%' : left }} /></div></div>
      <ol>{passos.map(([a, b], i) => <li key={i}><h3>{i + 1}. {a}</h3><p>{b}</p></li>)}</ol>
    </section>
  )
}

function Palavra({ p, de, ate, children }: { p: MotionValue<number>; de: number; ate: number; children: string }) {
  return <motion.span style={{ opacity: useTransform(p, [de, ate], [0.26, 1]) }}>{children} </motion.span>
}
function Nome() {
  const t = useT()
  const reduz = useReducedMotion()
  const ref = useRef<HTMLParagraphElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.82', 'end 0.5'] })
  const frase = t('Brig vem de bergantim, o navio que levava líderes, cargas valiosas e missões estratégicas ao destino. É assim que tratamos cada projeto: com agilidade, direção e propósito.', 'Brig comes from brigantine, the ship that carried leaders, valuable cargo and strategic missions to their destination. That is how we treat every project: with agility, direction and purpose.')
  const ps = frase.split(' ')
  return (
    <section className="pt-28 md:pt-40">
      <PainelPreto className="nome">
        <div className="nome-dentro">
          <p ref={ref} className="text-[clamp(28px,3.7vw,54px)] font-medium leading-[1.16] tracking-[-0.04em]" style={{ textWrap: 'pretty' }}>
            {reduz ? frase : ps.map((x, i) => <Palavra key={`${i}${x}`} p={scrollYProgress} de={i / ps.length} ate={Math.min(1, (i + 4) / ps.length)}>{x}</Palavra>)}
          </p>
          <div data-forma="barco" aria-hidden className="barco-nome" />
        </div>
      </PainelPreto>
    </section>
  )
}

function Equipe() {
  const t = useT()
  const gente = [
    { nome: 'Diogo', foto: 'diogo', cargo: t('Engenheiro Fullstack', 'Fullstack Engineer'), texto: t('Cursa Engenharia da Computação na UFMS. Desenvolve aplicações de ponta a ponta, centradas em quem usa.', 'Studying Computer Engineering at UFMS. Builds end-to-end applications centered on the people who use them.'), link: 'https://www.linkedin.com/in/diogo-lima1408/' },
    { nome: 'Daniel', foto: 'daniel', cargo: t('Engenheiro Backend', 'Backend Engineer'), texto: t('Graduado em Sistemas e Mídias Digitais pela UFC. Trabalha com inteligência artificial e produtos orientados a dados.', 'Graduated in Digital Systems and Media from UFC. Works with artificial intelligence and data-oriented products.'), link: 'https://www.linkedin.com/in/amorabot/' },
    { nome: 'Rafael', foto: 'rafael', cargo: t('Engenheiro Fullstack', 'Fullstack Engineer'), texto: t('Experiência em frontend e backend, com metodologias ágeis e foco em escalabilidade.', 'Experienced in frontend and backend, with agile methods and a focus on scalability.'), link: 'https://www.linkedin.com/in/rafael-bamberg-868539114/' },
  ]
  return (
    <section id="equipe" className="mx-auto max-w-[1440px] scroll-mt-10 px-5 pt-28 md:px-8 md:pt-40">
      <h2 className="titulo">{t('Você fala com quem constrói', 'You talk to the people who build')}</h2>
      <ul className="gente" data-forma="retratos">
        {gente.map((g) => <li key={g.nome}><picture data-alvo={`/landing/equipe/${g.foto}-p.webp`}><source media="(max-width: 767px)" srcSet={`/landing/equipe/${g.foto}-p.webp`} /><img src={`/landing/equipe/${g.foto}.webp`} width="900" height="900" loading="lazy" alt={`${t('Retrato de', 'Portrait of')} ${g.nome}`} /></picture><div><h3>{g.nome}</h3><p className="cargo">{g.cargo}</p><p>{g.texto}</p><a className="seta" href={g.link}>LinkedIn <LuArrowUpRight size={17} /><span className="sr-only">{g.nome}</span></a></div></li>)}
      </ul>
    </section>
  )
}

/** Fecho da página: o mesmo mar da abertura, com o contato e a marca escrita em pontos. */
function Final({ parado }: { parado: boolean }) {
  const t = useT()
  const [nome, setNome] = useState('')
  const [empresa, setEmpresa] = useState('')
  const [busca, setBusca] = useState('')
  const [ideia, setIdeia] = useState('')
  const opcoes = [...cenas(t).map((c) => [c.id, c.nome]), ['nao-sei', t('Ainda não sei', 'Not sure yet')]]
  // Sem servidor próprio: monta o e-mail e deixa a pessoa revisar antes de enviar.
  const abrir = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    // Só espaços passam no "required" do navegador: limpa os campos e pede para ele avisar.
    if (!nome.trim() || !empresa.trim() || !ideia.trim()) { const f = e.currentTarget; flushSync(() => { setNome(nome.trim()); setEmpresa(empresa.trim()); setIdeia(ideia.trim()) }); f.reportValidity(); return }
    const linhas = [`${t('Nome', 'Name')}: ${nome.trim()}`, `${t('Empresa', 'Company')}: ${empresa.trim()}`, `${t('Procuro', 'Looking for')}: ${opcoes.find(([v]) => v === busca)?.[1]}`, '', ideia.trim()]
    location.href = `${EMAIL}?subject=${encodeURIComponent(`${t('Projeto', 'Project')}: ${empresa.trim()}`)}&body=${encodeURIComponent(linhas.join('\r\n'))}`
  }
  return (
    <PainelPreto className="final">
      <Mar parado={parado} className="mar-final" />
      <section id="contato" className="contato">
        <div>
          <h2>{t('Conte o que você precisa', 'Tell us what you need')}</h2>
          <p>{t('Uma ideia, um sistema que trava ou um processo ainda feito na planilha. A conversa começa por e-mail.', 'An idea, a system that keeps failing or a process still done in spreadsheets. The conversation starts by email.')}</p>
          <a href={EMAIL}>contato@brig.dev.br</a>
          <div data-forma="carta" aria-hidden className="carta" />
        </div>
        <form onSubmit={abrir} className="formulario">
          <div className="dupla"><label>{t('Seu nome', 'Your name')}<input required name="nome" autoComplete="name" maxLength={120} value={nome} onChange={(e) => setNome(e.target.value)} /></label>
            <label>{t('Empresa', 'Company')}<input required name="empresa" autoComplete="organization" maxLength={120} value={empresa} onChange={(e) => setEmpresa(e.target.value)} /></label></div>
          <label>{t('O que você procura', 'What you are looking for')}<select required name="busca" value={busca} onChange={(e) => setBusca(e.target.value)}><option value="" disabled>{t('Escolha uma opção', 'Choose an option')}</option>{opcoes.map(([v, nome]) => <option key={v} value={v}>{nome}</option>)}</select></label>
          <label>{t('O que está acontecendo hoje', 'What is happening today')}<textarea required name="projeto" rows={4} maxLength={900} value={ideia} onChange={(e) => setIdeia(e.target.value)} /></label>
          <button className="botao branco" type="submit">{t('Abrir no meu e-mail', 'Open in my email')}</button>
          <p>{t('O texto abre pronto no seu aplicativo de e-mail para você revisar e enviar.', 'The message opens in your email app, ready for you to review and send.')}</p>
        </form>
      </section>
      <footer>
        <div data-forma="marca" aria-hidden className="marca" />
        <div className="linha-final">
          <span>© {new Date().getFullYear()} Brig. {t('Todos os direitos reservados.', 'All rights reserved.')}</span>
          <nav aria-label={t('Rodapé', 'Footer')}><a href="#servicos">{t('Serviços', 'Services')}</a><a href="#projetos">{t('Projetos', 'Projects')}</a><a href="#equipe">{t('Equipe', 'Team')}</a><a href={EMAIL}>{t('E-mail', 'Email')}</a></nav>
        </div>
      </footer>
    </PainelPreto>
  )
}

function Painel({ titulo, d, href, acao, fechar }: { titulo: string; d: string; href: string; acao: string; fechar: () => void }) {
  return <div className="w-[min(330px,calc(100vw-56px))] p-3 text-left"><p className="text-[18px] font-medium tracking-[-0.02em]">{titulo}</p><p className="mt-1.5 text-[15px] leading-snug text-[#C2C2C2]">{d}</p><a href={href} onClick={fechar} className="mt-4 flex min-h-11 items-center justify-between rounded-full bg-white px-5 text-[15px] font-medium text-black">{acao}<LuArrowRight size={18} /></a></div>
}
function BarraCelular() {
  const t = useT()
  const [aberta, setAberta] = useState<string | null>(null)
  const perto = usePerto('contato')
  const fechar = () => setAberta(null)
  const icone = (I: IconType) => <I size={20} aria-hidden />
  const itens = [
    { id: 'servicos', label: t('Serviços', 'Services'), icon: icone(LuMonitorSmartphone), content: <Painel fechar={fechar} titulo={t('Serviços', 'Services')} d={t('Sites, aplicativos, IA, nuvem e suporte 24 horas por dia.', 'Websites, apps, AI, cloud and support 24 hours a day.')} href="#servicos" acao={t('Ver serviços', 'See services')} /> },
    { id: 'projetos', label: t('Projetos', 'Projects'), icon: icone(LuLayoutGrid), content: <Painel fechar={fechar} titulo={t('Projetos', 'Projects')} d="FechaLead, VendPerto, Movimenta, Time Ágil." href="#projetos" acao={t('Ver projetos', 'See projects')} /> },
    { id: 'equipe', label: t('Equipe', 'Team'), icon: icone(LuUsers), content: <Painel fechar={fechar} titulo={t('Equipe', 'Team')} d={t('Conheça quem constrói o seu projeto.', 'Meet the people who build your project.')} href="#equipe" acao={t('Conhecer a equipe', 'Meet the team')} /> },
    { id: 'contato', label: t('Contato', 'Contact'), icon: icone(LuMail), content: <Painel fechar={fechar} titulo={t('Falar com a Brig', 'Talk to Brig')} d={t('Conte sobre o projeto em poucas linhas.', 'Tell us about the project in a few lines.')} href="#contato" acao={t('Escrever para a Brig', 'Write to Brig')} /> },
  ]
  return <div className={`barra ${perto ? 'recolhida' : ''}`}><ExpandableTabs rotulo={t('Navegação', 'Navigation')} items={itens} value={aberta} onValueChange={setAberta} classNames={{ root: 'bg-[#0D0D0D] border-white/15 text-white', tab: 'text-white/70 hover:text-white', activeTab: 'text-white', pill: 'bg-white/[.16]' }} /></div>
}

export default function Landing() {
  const [parado, setParado] = useState(false)
  const { language } = useLanguage()
  // O tema claro/escuro do site vale para admin e entrevista. Aqui o fundo é sempre branco.
  useLayoutEffect(() => {
    document.documentElement.classList.add('pagina-landing')
    return () => document.documentElement.classList.remove('pagina-landing')
  }, [])
  useEffect(() => {
    document.documentElement.lang = language === 'pt' ? 'pt-BR' : 'en'
    document.title = language === 'pt' ? 'Brig: software sob medida' : 'Brig: custom software'
  }, [language])
  return <div className="landing"><Topo /><main><Abertura parado={parado} setParado={setParado} /><Servicos parado={parado} /><Quando /><Projetos /><Nome /><Caminho /><Equipe /><Final parado={parado} /></main><BarraCelular /><Viajantes parado={parado} /></div>
}
