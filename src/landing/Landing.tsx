import '@fontsource-variable/geist'
import './landing.css'
import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { AnimatePresence, motion, useReducedMotion, useScroll, useTransform, type MotionValue } from 'framer-motion'
import { LuArrowRight, LuArrowUpRight, LuCloud, LuLayoutGrid, LuLifeBuoy, LuMail, LuMonitorSmartphone, LuPause, LuPlay, LuSmartphone, LuUsers } from 'react-icons/lu'
import type { IconType } from 'react-icons'
import { useLanguage } from '../contexts/LanguageContext'
import { ExpandableTabs } from './ExpandableTabs'
import { Pontos } from './Pontos'
import { usePerto } from './usePerto'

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
          <a className="topo-link" href="#equipe">{t('Equipe', 'Team')}</a>
          <button type="button" onClick={() => setLanguage(language === 'pt' ? 'en' : 'pt')} className="min-h-11 min-w-11 cursor-pointer hover:text-[color:var(--suave)]" aria-label={language === 'pt' ? 'Switch to English' : 'Mudar para português'}>{language === 'pt' ? 'EN' : 'PT'}</button>
          <a className="botao pequeno" href={CONTATO}>{t('Falar', 'Talk')}<span className="max-[429px]:hidden">&nbsp;{t('com a Brig', 'to Brig')}</span></a>
        </nav>
      </div>
    </header>
  )
}

function Abertura() {
  const reduz = useReducedMotion()
  const t = useT()
  const [parado, setParado] = useState(false)
  return (
    <section id="inicio" className="scroll-mt-16 px-3 md:px-8">
      <div className="mx-auto max-w-[1000px] pb-9 pt-10 text-center md:pb-10 md:pt-9">
        <h1 className="text-[clamp(42px,min(5.4vw,8.4vh),84px)] font-medium leading-[1.02] tracking-[-0.055em]">{t('Software sob medida para a sua empresa', 'Custom software for your business')}</h1>
        <p className="mx-auto mt-4 max-w-[590px] px-3 text-[18px] leading-normal text-[color:var(--suave)] md:text-[20px]">{t('A Brig projeta, constrói e mantém sites, aplicativos e sistemas, com suporte técnico 24 horas por dia.', 'Brig designs, builds and maintains websites, apps and systems, with technical support 24 hours a day.')}</p>
        <div className="mt-6 flex flex-wrap items-center justify-center gap-x-5 md:gap-x-7 gap-y-2"><a className="botao" href={CONTATO}>{t('Falar com a Brig', 'Talk to Brig')}</a><a className="seta" href="#servicos">{t('Ver o que fazemos', 'See what we do')} <LuArrowRight size={18} /></a></div>
      </div>
      <div className="painel-preto">
        <Pontos parado={parado} descricao={t('Pontos de luz formam o barco da Brig sobre o mar e se transformam em código, celular e nuvem.', 'Points of light form the Brig ship over the sea and turn into code, a phone and a cloud.')} />
        {!reduz && <button type="button" className="pausa" onClick={() => setParado(!parado)} aria-label={parado ? t('Continuar animação', 'Resume animation') : t('Pausar animação', 'Pause animation')}>{parado ? <LuPlay size={17} fill="currentColor" /> : <LuPause size={17} fill="currentColor" />}</button>}
      </div>
    </section>
  )
}

const Linhas = ({ itens }: { itens: [string, string][] }) => <dl className="lista">{itens.map(([t, d]) => <div key={t}><dt>{t}</dt><dd>{d}</dd></div>)}</dl>

type T = ReturnType<typeof useT>
const servicos = (t: T): { id: string; nome: string; curto: string; icone: IconType; texto: string; prova: ReactNode }[] => [
  { id: 'sites', nome: t('Sites e sistemas', 'Websites and systems'), curto: 'Sites', icone: LuMonitorSmartphone, texto: t('Sites e sistemas web modernos, rápidos e preparados para busca, feitos para o jeito que a sua empresa trabalha.', 'Modern, fast and search-ready websites and web systems, shaped around the way your company works.'),
    prova: <a href="https://fechalead.com.br/" className="quadro group"><span className="imagem"><img src="/images/fechalead-preview.webp" width="700" height="840" loading="lazy" alt={t('Página inicial do FechaLead', 'FechaLead home page')} /></span><span className="legenda"><span><b>FechaLead</b>{t('Prospecção B2B para encontrar empresas alinhadas ao seu serviço.', 'B2B prospecting to find companies that match your service.')}</span><LuArrowUpRight size={20} className="shrink-0" /></span></a> },
  { id: 'apps', nome: t('Aplicativos', 'Mobile apps'), curto: 'Apps', icone: LuSmartphone, texto: t('Aplicativos nativos e híbridos para Android e iPhone, com foco em desempenho.', 'Native and hybrid apps for Android and iPhone, built for performance.'),
    prova: <div className="quadro"><div className="palco-app"><div className="aparelho"><img src="/images/vendperto.jpg" loading="lazy" alt={t('Tela inicial do app VendPerto', 'VendPerto app home screen')} /></div><blockquote>{t('“Estou adorando o app! A experiência é limpa e funcional. Sou fã do trabalho de vocês!”', '“I am loving the app! The experience is clean and functional. I am a fan of your work!”')}<cite>Lusandro Araujo, {t('CTO do VendPerto', 'CTO at VendPerto')}</cite></blockquote></div><div className="legenda"><span><b>VendPerto</b>{t('Rede de minimercados e padarias em condomínios e empresas.', 'A network of minimarkets and bakeries in residential buildings and companies.')}</span><span className="lojas"><a href="https://play.google.com/store/apps/details?id=com.vendperto.app">Google Play</a><a href="https://apps.apple.com/br/app/vendperto/id6759847437?l=en-GB">App Store</a></span></div></div> },
  { id: 'nuvem', nome: t('Nuvem e segurança', 'Cloud and security'), curto: t('Nuvem', 'Cloud'), icone: LuCloud, texto: t('Infraestrutura que cresce com a sua operação e protege os seus dados.', 'Infrastructure that grows with your operation and protects your data.'),
    prova: <div className="quadro cheio"><Linhas itens={[[t('Nuvem', 'Cloud'), t('Implantação e gestão, com escala quando a demanda cresce.', 'Deployment and management, scaling as demand grows.')], [t('Cibersegurança', 'Cybersecurity'), t('Proteção de dados e de sistemas.', 'Protection for data and systems.')], [t('Consultoria', 'Consulting'), t('Revisão de processos e de infraestrutura de TI.', 'Review of IT processes and infrastructure.')]]} /></div> },
  { id: 'suporte', nome: t('Suporte 24/7', '24/7 support'), curto: t('Suporte', 'Support'), icone: LuLifeBuoy, texto: t('O trabalho continua depois da entrega. O suporte técnico atende todos os dias, a qualquer hora.', 'The work continues after delivery. Technical support is there every day, at any hour.'),
    prova: <div className="quadro preto"><p className="numero">24/7</p><p>{t('Madrugada, fim de semana ou feriado: a sua operação não fica sozinha.', 'Late at night, on weekends or holidays: your operation is never on its own.')}</p></div> },
]

function Servicos() {
  const t = useT()
  const SERVICOS = servicos(t)
  const [id, setId] = useState('sites')
  const reduz = useReducedMotion()
  const refs = useRef<Record<string, HTMLButtonElement | null>>({})
  const s = SERVICOS.find((x) => x.id === id)!
  const teclar = (e: React.KeyboardEvent) => {
    const d = ['ArrowDown', 'ArrowRight'].includes(e.key) ? 1 : ['ArrowUp', 'ArrowLeft'].includes(e.key) ? -1 : 0
    if (!d) return
    e.preventDefault()
    const n = SERVICOS[(SERVICOS.indexOf(s) + d + SERVICOS.length) % SERVICOS.length].id
    setId(n); refs.current[n]?.focus()
  }
  return (
    <section id="servicos" className="mx-auto max-w-[1440px] scroll-mt-10 px-5 pt-24 md:px-8 md:pt-36">
      <h2 className="titulo">{t('Uma equipe para o projeto inteiro', 'One team for the whole project')}</h2>
      <div className="mt-10 grid gap-8 md:mt-16 md:grid-cols-[minmax(0,5fr)_minmax(0,8fr)] md:gap-16">
        <div>
          <div role="tablist" aria-label={t('Serviços', 'Services')} aria-orientation="vertical" className="abas" onKeyDown={teclar}>
            {SERVICOS.map(({ id: i, nome, curto }) => <button key={i} ref={(n) => { refs.current[i] = n }} type="button" role="tab" id={`aba-${i}`} aria-controls="painel" aria-selected={i === id} aria-label={nome} tabIndex={i === id ? 0 : -1} onClick={() => setId(i)}><span className="max-md:hidden">{nome}</span><span className="md:hidden">{curto}</span></button>)}
          </div>
        </div>
        <div id="painel" role="tabpanel" aria-labelledby={`aba-${id}`} className="palco">
          <AnimatePresence mode="wait" initial={false}>
            <motion.div key={id} initial={reduz ? false : { opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} exit={reduz ? undefined : { opacity: 0, transition: { duration: .12 } }} transition={{ duration: .5, ease: [.16, 1, .3, 1] }}>
              <p className="mb-6 max-w-[600px] text-[19px] leading-normal md:text-[22px] md:tracking-[-0.015em]">{s.texto}</p>{s.prova}
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

function Projetos() {
  const t = useT()
  const itens = [
    { nome: 'Movimenta', texto: t('Organiza marcas, agenda publicações e mostra os resultados.', 'Organizes brands, schedules posts and shows the results.'), img: '/landing/projeto-movimenta.webp', href: 'https://movimentaoficial.com.br/' },
    { nome: 'Time Ágil', texto: t('Cinco funcionários de IA que atendem no WhatsApp da empresa.', 'Five AI employees that work inside the company WhatsApp.'), img: '/landing/projeto-agil.webp', href: 'https://agil.movimentaoficial.com.br/' },
  ]
  return (
    <section id="projetos" className="mx-auto max-w-[1440px] scroll-mt-10 px-5 pt-28 md:px-8 md:pt-40">
      <h2 className="titulo">{t('Também criamos os nossos produtos', 'We build our own products too')}</h2>
      <div className="mt-10 grid gap-5 md:mt-14 md:grid-cols-2">
        {itens.map((p) => <a key={p.nome} href={p.href} className="quadro group"><span className="tela"><img src={p.img} width="1200" height="742" loading="lazy" alt={`${t('Página inicial', 'Home page')}: ${p.nome}`} /></span><span className="legenda"><span><b>{p.nome}</b>{p.texto}</span><LuArrowUpRight size={20} className="shrink-0" /></span></a>)}
      </div>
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
    <section className="px-3 pt-28 md:px-8 md:pt-40">
      <div className="mx-auto max-w-[1376px] rounded-[20px] bg-[#050505] px-6 py-24 text-white md:px-16 md:py-40">
        <img src="/landing/brig-icone.png" alt="" className="mb-10 w-16 invert md:w-20" />
        <p ref={ref} className="max-w-[1100px] text-[clamp(28px,4.1vw,58px)] font-medium leading-[1.16] tracking-[-0.04em]" style={{ textWrap: 'pretty' }}>
          {reduz ? frase : ps.map((x, i) => <Palavra key={`${i}${x}`} p={scrollYProgress} de={i / ps.length} ate={Math.min(1, (i + 4) / ps.length)}>{x}</Palavra>)}
        </p>
      </div>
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
      <ul className="gente">
        {gente.map((g) => <li key={g.nome}><picture><source media="(max-width: 767px)" srcSet={`/landing/equipe/${g.foto}-p.webp`} /><img src={`/landing/equipe/${g.foto}.webp`} width="900" height="900" loading="lazy" alt={`${t('Retrato de', 'Portrait of')} ${g.nome}`} /></picture><div><h3>{g.nome}</h3><p className="cargo">{g.cargo}</p><p>{g.texto}</p><a className="seta" href={g.link}>LinkedIn <LuArrowUpRight size={17} /><span className="sr-only">{g.nome}</span></a></div></li>)}
      </ul>
    </section>
  )
}

function Contato() {
  const t = useT()
  const [nome, setNome] = useState('')
  const [ideia, setIdeia] = useState('')
  // Sem servidor próprio: monta o e-mail e deixa a pessoa revisar antes de enviar.
  const abrir = (e: React.FormEvent) => {
    e.preventDefault()
    location.href = `${EMAIL}?subject=${encodeURIComponent(`${t('Projeto de', 'Project from')} ${nome.trim()}`)}&body=${encodeURIComponent(ideia.trim())}`
  }
  return (
    <section id="contato" className="mx-auto grid max-w-[1440px] scroll-mt-10 gap-10 px-5 pb-24 pt-28 md:grid-cols-2 md:gap-16 md:px-8 md:pb-32 md:pt-40">
      <div>
        <h2 className="text-[clamp(42px,6vw,84px)] font-medium leading-[1.02] tracking-[-0.055em]">{t('Conte o que você precisa', 'Tell us what you need')}</h2>
        <p className="mt-6 max-w-[430px] text-[18px] leading-normal text-[color:var(--suave)]">{t('Uma ideia, um sistema que trava ou um processo ainda feito na planilha. A conversa começa por e-mail.', 'An idea, a system that keeps failing or a process still done in spreadsheets. The conversation starts by email.')}</p>
        <a className="mt-6 inline-flex min-h-11 items-center text-[20px] font-medium underline decoration-1 underline-offset-[6px] hover:text-[color:var(--suave)]" href={EMAIL}>contato@brig.dev.br</a>
      </div>
      <form onSubmit={abrir} className="formulario">
        <label>{t('Seu nome', 'Your name')}<input required name="nome" autoComplete="name" maxLength={120} value={nome} onChange={(e) => setNome(e.target.value)} /></label>
        <label>{t('Seu projeto', 'Your project')}<textarea required name="projeto" rows={6} maxLength={900} value={ideia} onChange={(e) => setIdeia(e.target.value)} /></label>
        <button className="botao justify-center" type="submit">{t('Abrir no meu e-mail', 'Open in my email')}</button>
        <p className="text-[15px] text-[color:var(--suave)]">{t('O texto abre pronto no seu aplicativo de e-mail para você revisar e enviar.', 'The message opens in your email app, ready for you to review and send.')}</p>
      </form>
    </section>
  )
}

function Rodape() {
  const t = useT()
  return (
    <footer className="mx-auto max-w-[1440px] px-5 pb-28 md:px-8 md:pb-10">
      <div className="flex flex-wrap items-center justify-between gap-x-8 gap-y-4 border-t border-[#DADADA] pt-8 text-[15px] text-[color:var(--suave)]">
        <span>© {new Date().getFullYear()} Brig. {t('Todos os direitos reservados.', 'All rights reserved.')}</span>
        <nav aria-label={t('Rodapé', 'Footer')} className="rodape"><a href="#servicos">{t('Serviços', 'Services')}</a><a href="#projetos">{t('Projetos', 'Projects')}</a><a href="#equipe">{t('Equipe', 'Team')}</a><a href={EMAIL}>{t('E-mail', 'Email')}</a></nav>
      </div>
    </footer>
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
    { id: 'servicos', label: t('Serviços', 'Services'), icon: icone(LuMonitorSmartphone), content: <Painel fechar={fechar} titulo={t('Serviços', 'Services')} d={t('Sites, aplicativos, nuvem e suporte 24 horas por dia.', 'Websites, apps, cloud and support 24 hours a day.')} href="#servicos" acao={t('Ver serviços', 'See services')} /> },
    { id: 'projetos', label: t('Projetos', 'Projects'), icon: icone(LuLayoutGrid), content: <Painel fechar={fechar} titulo={t('Projetos', 'Projects')} d="FechaLead, VendPerto, Movimenta, Time Ágil." href="#projetos" acao={t('Ver projetos', 'See projects')} /> },
    { id: 'equipe', label: t('Equipe', 'Team'), icon: icone(LuUsers), content: <Painel fechar={fechar} titulo={t('Equipe', 'Team')} d={t('Conheça quem constrói o seu projeto.', 'Meet the people who build your project.')} href="#equipe" acao={t('Conhecer a equipe', 'Meet the team')} /> },
    { id: 'contato', label: t('Contato', 'Contact'), icon: icone(LuMail), content: <Painel fechar={fechar} titulo={t('Falar com a Brig', 'Talk to Brig')} d={t('Conte sobre o projeto em poucas linhas.', 'Tell us about the project in a few lines.')} href="#contato" acao={t('Escrever para a Brig', 'Write to Brig')} /> },
  ]
  return <div className={`barra ${perto ? 'recolhida' : ''}`}><ExpandableTabs rotulo={t('Navegação', 'Navigation')} items={itens} value={aberta} onValueChange={setAberta} classNames={{ root: 'bg-[#0D0D0D] border-white/15 text-white', tab: 'text-white/70 hover:text-white', activeTab: 'text-white', pill: 'bg-white/[.16]' }} /></div>
}

export default function Landing() {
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
  return <div className="landing"><Topo /><main><Abertura /><Servicos /><Projetos /><Nome /><Equipe /><Contato /></main><Rodape /><BarraCelular /></div>
}
