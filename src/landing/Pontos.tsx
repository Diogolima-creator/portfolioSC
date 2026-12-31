import { useEffect, useRef } from 'react'

const L = 320 // lado da matriz onde cada forma é desenhada antes de virar pontos
type Desenho = (c: CanvasRenderingContext2D) => void

const barco = (img: HTMLImageElement): Desenho => (c) => { const w = 286, h = (w * img.height) / img.width; c.drawImage(img, (L - w) / 2, (L - h) / 2 + 4, w, h) }
const traco = (c: CanvasRenderingContext2D, l: number) => { c.lineWidth = l; c.lineCap = 'round'; c.lineJoin = 'round' }
const codigo: Desenho = (c) => { traco(c, 27); c.beginPath(); c.moveTo(98, 84); c.lineTo(24, 160); c.lineTo(98, 236); c.moveTo(222, 84); c.lineTo(296, 160); c.lineTo(222, 236); c.moveTo(186, 56); c.lineTo(134, 264); c.stroke() }
const celular: Desenho = (c) => {
  traco(c, 13); c.beginPath(); c.roundRect(86, 18, 148, 284, 32); c.stroke()
  c.beginPath(); c.roundRect(138, 38, 44, 10, 5); c.fill()
  c.beginPath(); c.roundRect(110, 70, 100, 78, 12); c.fill()
  for (const [x, y, w] of [[110, 166, 100], [110, 188, 66]]) { c.beginPath(); c.roundRect(x, y, w, 11, 5); c.fill() }
  c.beginPath(); c.roundRect(110, 238, 100, 34, 17); c.fill()
}
const nuvem: Desenho = (c) => { c.beginPath(); c.arc(104, 186, 62, 0, 7); c.arc(170, 136, 80, 0, 7); c.arc(236, 194, 54, 0, 7); c.rect(104, 180, 132, 68); c.fill() }

function amostrar(desenho: Desenho, n: number) {
  const k = document.createElement('canvas'); k.width = k.height = L
  const c = k.getContext('2d', { willReadFrequently: true })!
  c.fillStyle = c.strokeStyle = '#000'; desenho(c)
  const d = c.getImageData(0, 0, L, L).data, todos: number[] = []
  for (let i = 0; i < L * L; i++) if (d[i * 4 + 3] > 120) todos.push(i)
  // Sorteio com semente fixa: a mesma forma sai igual em toda visita.
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647
  const p = new Float32Array(n * 2)
  for (let i = 0; i < n; i++) { const j = todos[Math.floor(r() * todos.length)]; p[i * 2] = ((j % L) + r()) / L - .5; p[i * 2 + 1] = (Math.floor(j / L) + r()) / L - .5 }
  return p
}

/** Bergantim em pontos sobre um mar de pontos. As formas se transformam em sequência. */
export function Pontos({ parado, descricao }: { parado: boolean; descricao: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const pausa = useRef(parado)
  const ligar = useRef<() => void>(() => {})
  useEffect(() => { pausa.current = parado; if (!parado) ligar.current() }, [parado])

  useEffect(() => {
    const tela = ref.current!, c = tela.getContext('2d')!
    const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches
    const N = innerWidth < 768 ? 4200 : 9500
    let formas: Float32Array[] = [], W = 0, H = 0, raf = 0, t = 0, antes = 0, ativos = N, soma = 0, quadros = 0, visivel = true, vivo = true
    const x = new Float32Array(N), y = new Float32Array(N), z = new Float32Array(N), v = new Float32Array(N), luz = new Float32Array(N)
    for (let i = 0; i < N; i++) { const a = Math.random() * 6.283, d = .5 + Math.random() * .8; x[i] = Math.cos(a) * d * 1.6; y[i] = Math.sin(a) * d; z[i] = (Math.random() - .5) * .1; v[i] = 1.7 + Math.random() * 3.6; luz[i] = .45 + Math.random() * .55 }
    const mouse = { x: 9, y: 9 }
    const meio = () => (W < 700 ? .36 : .4)
    const medir = () => { const r = tela.getBoundingClientRect(), q = Math.min(devicePixelRatio, 2); W = r.width; H = r.height; tela.width = W * q; tela.height = H * q; c.setTransform(q, 0, 0, q, 0, 0) }

    const pintar = (dt: number) => {
      c.clearRect(0, 0, W, H); c.fillStyle = '#fff'
      const E = Math.min(H * .72, W * .8), cx = W / 2, cy = H * meio() + Math.sin(t * .9) * H * .009
      // Mar: fileiras em perspectiva, com ondulação lenta.
      const filas = W < 768 ? 17 : 24, hz = H * .62
      for (let f = 0; f < filas; f++) {
        const p = f / (filas - 1), yy = hz + Math.pow(p, 1.75) * (H - hz) * 1.05, passo = 7 + p * 15, am = 2 + p * 13
        c.globalAlpha = .2 + p * .6
        const tam = .9 + p * 1.1, ini = (cx % passo) - passo
        for (let xx = ini; xx < W + passo; xx += passo) {
          const u = (xx - cx) / (.35 + p)
          c.fillRect(xx, yy + Math.sin(u * .011 + t * .85 + f * .42) * am + Math.sin(u * .023 - t * .6 + f * .2) * am * .45, tam, tam)
        }
      }
      if (!formas.length) return
      const alvo = formas[Math.floor(t / 5.2) % formas.length], giro = Math.sin(t * .45) * .34, cg = Math.cos(giro), sg = Math.sin(giro)
      for (let i = 0; i < ativos; i++) {
        const k = 1 - Math.exp(-v[i] * dt)
        x[i] += (alvo[i * 2] - x[i]) * k; y[i] += (alvo[i * 2 + 1] - y[i]) * k
        let px = x[i] * cg + z[i] * sg, py = y[i]
        const dx = px - mouse.x, dy = py - mouse.y, d2 = dx * dx + dy * dy
        if (d2 < .02) { const f = (1 - d2 / .02) * .045 / (Math.sqrt(d2) + .02); px += dx * f; py += dy * f }
        c.globalAlpha = luz[i]
        const s = luz[i] > .93 ? 2.1 : 1.5
        c.fillRect(cx + px * E, cy + py * E, s, s)
      }
      c.globalAlpha = 1
    }
    const quadro = (agora: number) => {
      raf = 0
      if (!vivo || !visivel || pausa.current || document.hidden) return
      const dt = Math.min(.05, (agora - (antes || agora)) / 1000); antes = agora; t += dt
      // Máquina sem folga: usa menos pontos em vez de travar a página.
      soma += dt
      if (++quadros === 45) { if (soma / quadros > .028 && ativos > 1800) ativos = Math.round(ativos * .65); soma = quadros = 0 }
      pintar(dt); raf = requestAnimationFrame(quadro)
    }
    const rodar = () => { if (reduz) { pintar(99); return } if (!raf) { antes = 0; raf = requestAnimationFrame(quadro) } }
    ligar.current = rodar
    const mover = (e: PointerEvent) => { const r = tela.getBoundingClientRect(), E = Math.min(H * .72, W * .8); mouse.x = (e.clientX - r.left - W / 2) / E; mouse.y = (e.clientY - r.top - H * meio()) / E }
    const sair = () => { mouse.x = mouse.y = 9 }
    const io = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (visivel) rodar() })
    const ro = new ResizeObserver(() => { medir(); pintar(0) })
    const img = new Image()
    img.onload = () => { if (!vivo) return; formas = [barco(img), codigo, celular, nuvem].map((d) => amostrar(d, N)); rodar() }
    img.src = '/landing/brig-icone.png'
    medir(); io.observe(tela); ro.observe(tela)
    tela.addEventListener('pointermove', mover); tela.addEventListener('pointerleave', sair); document.addEventListener('visibilitychange', rodar)
    return () => { vivo = false; cancelAnimationFrame(raf); io.disconnect(); ro.disconnect(); tela.removeEventListener('pointermove', mover); tela.removeEventListener('pointerleave', sair); document.removeEventListener('visibilitychange', rodar) }
  }, [])
  return <canvas ref={ref} role="img" aria-label={descricao} className="absolute inset-0 size-full" />
}
