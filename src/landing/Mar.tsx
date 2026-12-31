import { useEffect, useRef } from 'react'

/** Mar de pontos em perspectiva, com ondulação lenta. O barco vem de Viajantes. */
export function Mar({ parado, className = '' }: { parado: boolean; className?: string }) {
  const ref = useRef<HTMLCanvasElement>(null)
  const pausa = useRef(parado)
  const ligar = useRef<() => void>(() => {})
  useEffect(() => { pausa.current = parado; if (!parado) ligar.current() }, [parado])
  useEffect(() => {
    const tela = ref.current!, c = tela.getContext('2d')!
    const reduz = matchMedia('(prefers-reduced-motion: reduce)').matches
    let W = 0, H = 0, raf = 0, t = 0, antes = 0, visivel = true
    const medir = () => { const r = tela.getBoundingClientRect(), q = Math.min(devicePixelRatio, 2); W = r.width; H = r.height; tela.width = W * q; tela.height = H * q; c.setTransform(q, 0, 0, q, 0, 0) }
    const pintar = () => {
      c.clearRect(0, 0, W, H); c.fillStyle = '#fff'
      const filas = W < 768 ? 17 : 26, hz = H * .6
      for (let f = 0; f < filas; f++) {
        const p = f / (filas - 1), yy = hz + Math.pow(p, 1.75) * (H - hz) * 1.05, passo = 7 + p * 15, am = 2 + p * 13, tam = .9 + p * 1.1
        c.globalAlpha = .2 + p * .6
        for (let xx = ((W / 2) % passo) - passo; xx < W + passo; xx += passo) {
          const u = (xx - W / 2) / (.35 + p)
          c.fillRect(xx, yy + Math.sin(u * .011 + t * .85 + f * .42) * am + Math.sin(u * .023 - t * .6 + f * .2) * am * .45, tam, tam)
        }
      }
    }
    const quadro = (agora: number) => { raf = 0; if (!visivel || pausa.current) return; t += Math.min(.05, (agora - (antes || agora)) / 1000); antes = agora; pintar(); raf = requestAnimationFrame(quadro) }
    const rodar = () => { if (reduz) pintar(); else if (!raf) { antes = 0; raf = requestAnimationFrame(quadro) } }
    ligar.current = rodar
    const io = new IntersectionObserver(([e]) => { visivel = e.isIntersecting; if (visivel) rodar() })
    const ro = new ResizeObserver(() => { medir(); pintar() })
    medir(); io.observe(tela); ro.observe(tela)
    return () => { cancelAnimationFrame(raf); io.disconnect(); ro.disconnect() }
  }, [])
  return <canvas ref={ref} aria-hidden className={`mar ${className}`} />
}
