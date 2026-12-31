import { useEffect, useRef } from 'react'
import { forma } from './formas'

/**
 * Os pontos da Brig. Uma única nuvem percorre a página inteira e se organiza em cada parada.
 *
 * Parada: qualquer elemento com data-forma="nome". Se ele tiver filhos com data-alvo="nome",
 * a nuvem se divide entre eles (é assim que ela forma os três retratos).
 * A viagem é presa à rolagem: rolar para trás desfaz o caminho.
 */
type Alvo = { el: HTMLElement; nome: string; pts: Float32Array | null; meta: Float32Array | null }
type Parada = { el: HTMLElement; alvos: Alvo[]; retratos: boolean; plana: boolean }

const limitar = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
const suave = (v: number) => v * v * (3 - 2 * v)

export function Viajantes({ parado }: { parado: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const pausa = useRef(parado)
  const acordarRef = useRef<() => void>(() => {})
  useEffect(() => { pausa.current = parado; acordarRef.current() }, [parado])

  useEffect(() => {
    const tela = ref.current!, c = tela.getContext('2d')!, raiz = tela.parentElement!
    const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches
    const N = innerWidth < 768 ? 3000 : 7200
    let W = 0, H = 0, raf = 0, t = 0, antes = 0, entrada = reduz ? 1 : 0, vivo = true, ativos = N, soma = 0, quadros = 0
    const atraso = new Float32Array(N), luz = new Float32Array(N), dx = new Float32Array(N), dy = new Float32Array(N), sx = new Float32Array(N), sy = new Float32Array(N)
    for (let i = 0; i < N; i++) {
      const a = Math.random() * 6.283, d = Math.sqrt(Math.random())
      atraso[i] = Math.random(); luz[i] = .5 + Math.random() * .5; dx[i] = Math.cos(a) * d; dy[i] = Math.sin(a) * d; sx[i] = Math.random(); sy[i] = Math.random()
    }
    const mouse = { x: -999, y: -999 }
    const medir = () => { const q = Math.min(devicePixelRatio, innerWidth < 768 ? 2 : 1.5); W = innerWidth; H = innerHeight; tela.width = W * q; tela.height = H * q; c.setTransform(q, 0, 0, q, 0, 0) }

    // As paradas podem mudar (a seção de serviços troca de formato conforme a tela), então a lista é refeita quando preciso.
    let paradas: Parada[] = []
    const coletar = () => {
      const els = [...raiz.querySelectorAll<HTMLElement>('[data-forma]')]
      if (els.length === paradas.length && els.every((e, i) => paradas[i].el === e)) return
      paradas = els.map((el) => paradas.find((p) => p.el === el) ?? (() => {
        const filhos = [...el.querySelectorAll<HTMLElement>('[data-alvo]')]
        const alvos = (filhos.length ? filhos : [el]).map((e) => ({ el: e, nome: '', pts: null, meta: null }))
        return { el, alvos, retratos: filhos.length > 0, plana: filhos.length > 0 || el.dataset.forma === 'marca' }
      })())
    }
    coletar()
    if (!reduz) raiz.classList.add('com-viajantes')

    // A forma de uma parada pode mudar com o tempo (a aba de serviço ativa).
    // Com a animação pausada (ou com menos movimento), só desenha enquanto algo muda.
    let ate = 0
    const acordar = () => { ate = performance.now() + 2200; if (!raf && vivo) { antes = 0; raf = requestAnimationFrame(quadro) } }
    const conferirFormas = () => {
      for (const p of paradas) for (const a of p.alvos) {
        const nome = a.el.dataset.alvo ?? a.el.dataset.forma!
        if (nome === a.nome) continue
        a.nome = nome
        void forma(nome, Math.ceil(N / p.alvos.length)).then((m) => { if (a.nome !== nome) return; acordar(); a.meta = m; if (!a.pts) a.pts = m.slice() }).catch(() => { if (p.retratos) p.el.style.setProperty('--retrato', '1') /* sem os pontos, a foto aparece direto */ })
      }
    }

    const pintar = (dt: number) => {
      conferirFormas()
      c.clearRect(0, 0, W, H); c.fillStyle = '#fff'
      const y = scrollY, max = document.documentElement.scrollHeight - H
      const vivas = paradas.filter((p) => p.el.offsetWidth > 0 && p.alvos.every((a) => a.pts)).map((p) => {
        const r = p.el.getBoundingClientRect()
        return { p, em: Math.min(max, Math.max(0, y + r.top + r.height / 2 - H / 2)), rs: p.alvos.map((a) => a.el.getBoundingClientRect()) }
      })
      if (!vivas.length) return
      for (const { p } of vivas) for (const a of p.alvos) if (a.meta && a.pts) {
        const k = reduz ? 1 : 1 - Math.exp(-5.5 * dt)
        for (let i = 0; i < a.pts.length; i++) a.pts[i] += (a.meta[i] - a.pts[i]) * k
      }
      let i0 = 0
      while (i0 < vivas.length - 1 && y >= vivas[i0 + 1].em) i0++
      const A = vivas[i0], B = vivas[Math.min(i0 + 1, vivas.length - 1)]
      const bruto = B.em > A.em ? (y - A.em) / (B.em - A.em) : 0
      const v = reduz ? (bruto < .5 ? 0 : 1) : limitar((bruto - .22) / .56)
      // Retratos: a imagem aparece quando os pontos chegam e fica.
      vivas.forEach(({ p }, i) => { if (p.retratos) { const o = i <= i0 ? 1 : i === i0 + 1 ? limitar((v - .86) / .14) : 0; if (o > +(p.el.style.getPropertyValue('--retrato') || 0)) p.el.style.setProperty('--retrato', String(o)) } })
      entrada = Math.min(1, entrada + dt / 1.7)
      const giro = Math.cos(Math.sin(t * .45) * .42), boia = Math.sin(t * .9) * 5
      const na = A.p.alvos.length, nb = B.p.alvos.length, gA = A.p.plana ? 1 : giro, gB = B.p.plana ? 1 : giro, bA = A.p.plana ? 0 : boia, bB = B.p.plana ? 0 : boia
      const nuvem = Math.min(W, 900) * .2, some = (A.p.retratos ? 1 - limitar(1 - v / .1) : 1) * (B.p.retratos ? 1 - limitar((v - .9) / .1) : 1)
      // Quanto maior a área da forma, maior o ponto, para a densidade parecer a mesma.
      const grao = (rs: DOMRect[]) => Math.min(3, Math.max(1.5, Math.sqrt(rs.reduce((q, x) => q + x.width * x.height, 0) / ativos) * .37))
      const tA = grao(A.rs), tB = grao(B.rs)
      for (let i = 0; i < ativos; i++) {
        const ia = i % na, ja = ((i - ia) / na) * 2, ib = i % nb, jb = ((i - ib) / nb) * 2
        const ra = A.rs[ia], rb = B.rs[ib], pa = A.p.alvos[ia].pts!, pb = B.p.alvos[ib].pts!
        const e = suave(limitar(v * 1.55 - atraso[i] * .55)), meio = Math.sin(e * 3.1416), arco = meio * nuvem
        const ax = ra.left + ra.width * (.5 + pa[ja] * gA), ay = ra.top + ra.height * (.5 + pa[ja + 1]) + bA
        const bx = rb.left + rb.width * (.5 + pb[jb] * gB), by = rb.top + rb.height * (.5 + pb[jb + 1]) + bB
        let x = ax + (bx - ax) * e + dx[i] * arco, yy = ay + (by - ay) * e + dy[i] * arco
        if (entrada < 1) { const n = suave(limitar(entrada * 1.5 - atraso[i] * .5)); x = sx[i] * W + (x - sx[i] * W) * n; yy = H * (.45 + sy[i] * .7) + (yy - H * (.45 + sy[i] * .7)) * n }
        if (yy < -4 || yy > H + 4 || x < -4 || x > W + 4) continue
        const mx = x - mouse.x, my = yy - mouse.y, d2 = mx * mx + my * my
        if (d2 < 6400) { const f = (1 - d2 / 6400) * 26 / (Math.sqrt(d2) + 8); x += mx * f; yy += my * f }
        c.globalAlpha = luz[i] * (1 - meio * (W < 768 ? .75 : .55)) * some
        const tam = (tA + (tB - tA) * e - (Math.max(tA, tB) - 1.4) * meio) * (luz[i] > .94 ? 1.35 : 1)
        c.fillRect(x, yy, tam, tam)
      }
      c.globalAlpha = 1
    }
    const quadro = (agora: number) => {
      raf = 0
      if (!vivo) return
      const quieto = reduz || pausa.current
      if (!quieto || agora < ate) raf = requestAnimationFrame(quadro)
      const dt = Math.min(.05, (agora - (antes || agora)) / 1000); antes = agora
      if (!quieto) t += dt
      // Máquina sem folga: usa menos pontos em vez de travar a rolagem. Quando ela folga, os pontos voltam.
      soma += dt
      if (quadros % 9 === 0) coletar()
      if (++quadros === 45) {
        const media = soma / quadros
        if (media > .027) ativos = Math.max(Math.round(N * .4), Math.round(ativos * .75))
        else if (media < .019) ativos = Math.min(N, Math.round(ativos * 1.2))
        soma = quadros = 0
      }
      pintar(dt)
    }
    const mover = (e: PointerEvent) => { if (e.pointerType === 'mouse') { mouse.x = e.clientX; mouse.y = e.clientY; acordar() } }
    const sair = () => { mouse.x = mouse.y = -999; acordar() }
    const redimensionar = () => { medir(); acordar() }
    acordarRef.current = acordar
    medir()
    addEventListener('resize', redimensionar); addEventListener('scroll', acordar, { passive: true }); addEventListener('pointermove', mover, { passive: true }); document.documentElement.addEventListener('pointerleave', sair)
    acordar()
    return () => { vivo = false; cancelAnimationFrame(raf); raiz.classList.remove('com-viajantes'); removeEventListener('resize', redimensionar); removeEventListener('scroll', acordar); removeEventListener('pointermove', mover); document.documentElement.removeEventListener('pointerleave', sair) }
  }, [])
  return <canvas ref={ref} aria-hidden className="viajantes" />
}
