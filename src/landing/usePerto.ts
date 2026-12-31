import { useEffect, useState } from 'react'
/** Verdadeiro enquanto o elemento está na tela. Recolhe a barra do celular perto do formulário. */
export function usePerto(id: string) {
  const [perto, setPerto] = useState(false)
  useEffect(() => {
    const e = document.getElementById(id)
    if (!e) return
    const io = new IntersectionObserver(([x]) => setPerto(x.isIntersecting), { rootMargin: '0px 0px -25% 0px' })
    io.observe(e)
    return () => io.disconnect()
  }, [id])
  return perto
}
