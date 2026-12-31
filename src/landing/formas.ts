/** Formas em que os pontos se organizam. Cada uma vira uma lista de posições entre -0.5 e 0.5. */
type Desenho = (c: CanvasRenderingContext2D, w: number, h: number) => void

const traco = (c: CanvasRenderingContext2D, l: number) => { c.lineWidth = l; c.lineCap = 'round'; c.lineJoin = 'round' }
const caixa = (c: CanvasRenderingContext2D, x: number, y: number, w: number, h: number, r: number) => { c.beginPath(); c.roundRect(x, y, w, h, r) }

const DESENHOS: Record<string, Desenho> = {
  sites: (c) => {
    traco(c, 9); caixa(c, 8, 44, 304, 232, 20); c.stroke(); c.beginPath(); c.moveTo(8, 86); c.lineTo(312, 86); c.stroke()
    for (const x of [32, 52, 72]) { c.beginPath(); c.arc(x, 65, 6, 0, 7); c.fill() }
    traco(c, 17); c.beginPath(); c.moveTo(116, 132); c.lineTo(70, 181); c.lineTo(116, 230); c.moveTo(204, 132); c.lineTo(250, 181); c.lineTo(204, 230); c.moveTo(178, 118); c.lineTo(142, 244); c.stroke()
  },
  apps: (c) => {
    traco(c, 13); caixa(c, 86, 14, 148, 292, 32); c.stroke(); caixa(c, 138, 34, 44, 10, 5); c.fill(); caixa(c, 110, 66, 100, 80, 12); c.fill()
    caixa(c, 110, 164, 100, 12, 6); c.fill(); caixa(c, 110, 188, 66, 12, 6); c.fill(); caixa(c, 110, 242, 100, 34, 17); c.fill()
  },
  nuvem: (c) => { c.beginPath(); c.arc(104, 186, 62, 0, 7); c.arc(170, 136, 80, 0, 7); c.arc(236, 194, 54, 0, 7); c.rect(104, 180, 132, 68); c.fill() },
  ia: (c) => {
    traco(c, 11); c.beginPath(); c.roundRect(14, 40, 292, 194, 44); c.stroke(); c.beginPath(); c.moveTo(74, 228); c.lineTo(62, 292); c.lineTo(134, 234); c.closePath(); c.fill()
    const brilho = (x: number, y: number, r: number) => { c.beginPath(); c.moveTo(x, y - r); c.quadraticCurveTo(x + r * .14, y - r * .14, x + r, y); c.quadraticCurveTo(x + r * .14, y + r * .14, x, y + r); c.quadraticCurveTo(x - r * .14, y + r * .14, x - r, y); c.quadraticCurveTo(x - r * .14, y - r * .14, x, y - r); c.fill() }
    brilho(142, 138, 74); brilho(230, 96, 34); brilho(232, 186, 24)
  },
  suporte: (c) => { c.font = '600 152px "Geist Variable", sans-serif'; c.letterSpacing = '-10px'; c.textAlign = 'center'; c.fillText('24/7', 155, 214) },
  janelas: (c) => {
    traco(c, 13); caixa(c, 20, 40, 208, 156, 18); c.stroke(); c.beginPath(); c.moveTo(20, 82); c.lineTo(228, 82); c.stroke()
    c.clearRect(102, 116, 210, 176); caixa(c, 110, 124, 192, 158, 18); c.stroke(); caixa(c, 134, 150, 82, 60, 8); c.fill(); caixa(c, 134, 230, 144, 14, 7); c.fill(); caixa(c, 234, 150, 44, 60, 8); c.fill()
  },
  planilha: (c) => {
    traco(c, 10); caixa(c, 14, 42, 292, 236, 18); c.stroke(); c.beginPath(); for (const y of [101, 160, 219]) { c.moveTo(14, y); c.lineTo(306, y) } for (const x of [112, 209]) { c.moveTo(x, 42); c.lineTo(x, 278) } c.stroke()
    c.fillRect(14, 42, 292, 56); caixa(c, 126, 176, 68, 28, 8); c.fill()
  },
  ligacao: (c) => {
    traco(c, 12); c.beginPath(); c.moveTo(84, 84); c.lineTo(236, 84); c.lineTo(160, 236); c.closePath(); c.stroke()
    for (const [x, y] of [[76, 80], [244, 80], [160, 240]]) { c.beginPath(); c.arc(x, y, 58, 0, 7); c.save(); c.globalCompositeOperation = 'destination-out'; c.fill(); c.restore(); c.stroke(); c.beginPath(); c.arc(x, y, 24, 0, 7); c.fill() }
  },
  alerta: (c) => { traco(c, 15); c.beginPath(); c.moveTo(160, 40); c.lineTo(302, 278); c.lineTo(18, 278); c.closePath(); c.stroke(); traco(c, 24); c.beginPath(); c.moveTo(160, 124); c.lineTo(160, 190); c.stroke(); c.beginPath(); c.arc(160, 236, 14, 0, 7); c.fill() },
  carta: (c) => { traco(c, 15); caixa(c, 18, 62, 284, 198, 22); c.stroke(); c.beginPath(); c.moveTo(30, 82); c.lineTo(160, 178); c.lineTo(290, 82); c.stroke() },
  marca: (c, w, h) => { c.font = `600 ${h * 1.02}px "Geist Variable", sans-serif`; c.letterSpacing = `${-h * 0.055}px`; c.textAlign = 'center'; c.textBaseline = 'alphabetic'; c.fillText('brig.dev', w / 2 - h * 0.02, h * 0.79) },
}

const cache = new Map<string, Promise<Float32Array>>()
const foto = (src: string) => new Promise<HTMLImageElement>((ok, erro) => { const i = new Image(); i.onload = () => ok(i); i.onerror = erro; i.src = src })

async function criar(nome: string, n: number): Promise<Float32Array> {
  const w = nome === 'marca' ? 1000 : 320, h = nome === 'marca' ? 270 : 320
  const k = document.createElement('canvas'); k.width = w; k.height = h
  const c = k.getContext('2d', { willReadFrequently: true })!
  c.fillStyle = c.strokeStyle = '#000'
  const retrato = nome.startsWith('/')
  if (retrato) c.drawImage(await foto(nome), 0, 0, w, h)
  else if (nome === 'barco' || nome === 'barco-ida') { if (nome === 'barco-ida') { c.translate(w, 0); c.scale(-1, 1) } const i = await foto('/landing/brig-icone.png'); const l = 300, a = (l * i.height) / i.width; c.drawImage(i, (w - l) / 2, (h - a) / 2, l, a) }
  else { if (nome === 'marca' || nome === 'suporte') await document.fonts.load('600 100px "Geist Variable"', 'brig.dev'); DESENHOS[nome](c, w, h) }
  const d = c.getImageData(0, 0, w, h).data
  // Peso de cada pixel: nas formas é a opacidade; nos retratos, o quanto o ponto é escuro.
  const soma = new Float32Array(w * h); let total = 0
  for (let i = 0; i < soma.length; i++) { const v = retrato ? Math.max(0, 1 - d[i * 4] / 225) : d[i * 4 + 3] > 120 ? 1 : 0; total += v; soma[i] = total }
  let s = 7; const r = () => (s = (s * 16807) % 2147483647) / 2147483647
  const p = new Float32Array(n * 2)
  for (let i = 0; i < n; i++) {
    const x = r() * total; let a = 0, b = soma.length - 1
    while (a < b) { const m = (a + b) >> 1; if (soma[m] < x) a = m + 1; else b = m }
    p[i * 2] = ((a % w) + r()) / w - 0.5; p[i * 2 + 1] = (Math.floor(a / w) + r()) / h - 0.5
  }
  return p
}
export const forma = (nome: string, n: number) => { const k = `${nome}|${n}`; if (!cache.has(k)) cache.set(k, criar(nome, n).catch((e: unknown) => { cache.delete(k); throw e })); return cache.get(k)! }
