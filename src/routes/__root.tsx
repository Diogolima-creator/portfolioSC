import { createRootRoute, Outlet, useLocation } from '@tanstack/react-router'
import { LanguageProvider } from '../contexts/LanguageContext'
import { ThemeProvider } from '../contexts/ThemeContext'

export const Route = createRootRoute({
  component: RootComponent,
})

const FONTE_INTERNA = 'https://fonts.googleapis.com/css2?family=JetBrains+Mono:wght@100;200;300;400;500;600;700;800&display=swap'

function RootComponent() {
  const { pathname } = useLocation()
  return (
    <ThemeProvider>
      <LanguageProvider>
        {/* A página inicial usa a própria fonte, então só admin e entrevista baixam esta. */}
        {pathname !== '/' && <link rel="stylesheet" href={FONTE_INTERNA} precedence="default" />}
        <div className="min-h-screen bg-background text-foreground transition-colors font-jetbrains">
          <Outlet />
        </div>
      </LanguageProvider>
    </ThemeProvider>
  )
}
