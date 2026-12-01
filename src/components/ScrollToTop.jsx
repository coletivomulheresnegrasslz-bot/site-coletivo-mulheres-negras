import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

/**
 * Componente utilitário para gerenciar o scroll no React Router:
 * - Se houver hash na URL (#nosso-proposito, #projetos, #territorio, etc.), rola suavemente até o elemento com offset do Header.
 * - Se não houver hash, rola automaticamente para o topo (0, 0) ao mudar de rota.
 */
export default function ScrollToTop() {
  const { pathname, hash } = useLocation()

  useEffect(() => {
    if (hash) {
      const targetId = hash.replace('#', '')
      
      const scrollToElement = () => {
        const element = document.getElementById(targetId)
        if (element) {
          const headerOffset = 80
          const elementPosition = element.getBoundingClientRect().top
          const offsetPosition = elementPosition + window.pageYOffset - headerOffset

          window.scrollTo({
            top: offsetPosition,
            behavior: 'smooth',
          })
          return true
        }
        return false
      }

      // Tenta imediatamente e caso o componente ainda esteja montando, tenta após 50ms e 150ms
      if (!scrollToElement()) {
        const t1 = setTimeout(scrollToElement, 60)
        const t2 = setTimeout(scrollToElement, 180)
        return () => {
          clearTimeout(t1)
          clearTimeout(t2)
        }
      }
    } else {
      window.scrollTo(0, 0)
    }
  }, [pathname, hash])

  return null
}
