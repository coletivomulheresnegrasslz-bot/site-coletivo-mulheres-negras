import { lazy, Suspense } from 'react'
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import RouteSeo from './components/RouteSeo'
import ScrollToTop from './components/ScrollToTop'
import Home from './pages/Home'
import { routeLoaders } from './routeLoaders'
import './App.css'

// Code splitting das subpáginas: a Home carrega leve no F5 e cada rota baixa apenas seu próprio bundle
const NossoProposito = lazy(routeLoaders['/nosso-proposito'])
const ImpactoReconhecimentos = lazy(routeLoaders['/impacto-reconhecimentos'])
const Noticias = lazy(routeLoaders['/noticias'])
const NoticiaDetalhe = lazy(routeLoaders['/noticias/:id'])
const Transparencia = lazy(routeLoaders['/transparencia'])
const TamborDeCrioula = lazy(routeLoaders['/projetos/tambor-de-crioula'])
const TamborDeCrioulaMirim = lazy(routeLoaders['/projetos/tambor-de-crioula-mirim'])
const LabNegras = lazy(routeLoaders['/projetos/lab-negras'])
const CozinhaSolidaria = lazy(routeLoaders['/projetos/cozinha-solidaria'])
const InclusaoProdutiva = lazy(routeLoaders['/projetos/inclusao-produtiva'])
const CineCoroadinho = lazy(routeLoaders['/projetos/cine-coroadinho'])
const PretotecaAnastacia = lazy(routeLoaders['/projetos/pretoteca-anastacia'])
const QuintalCultural = lazy(routeLoaders['/projetos/quintal-cultural'])
const Capoeira = lazy(routeLoaders['/projetos/capoeira'])

const routeFallback = (
  <div style={{ minHeight: '100vh', backgroundColor: 'var(--cmn-offwhite, #F8F1E5)' }} />
)

/**
 * Aplicação Principal - Coletivo Mulheres Negras da Periferia (Casa das Pretas)
 * Configuração de Roteamento com React Router:
 * - /                         -> Home (One-page original completa)
 * - /nosso-proposito          -> Página Institucional (Nosso Propósito)
 * - /impacto-reconhecimentos  -> Página Institucional (Impacto e Reconhecimentos)
 * - /noticias                 -> Página Institucional (Notícias / Na Mídia)
 * - /transparencia            -> Página Institucional (Portal da Transparência)
 * - /projetos/tambor-de-crioula -> Subpágina do Projeto Tambor de Crioula
 * - /projetos/tambor-de-crioula-mirim -> Subpágina do Projeto Tambor de Crioula Mirim
 * - /projetos/lab-negras      -> Subpágina do Projeto Lab Negras
 * - /projetos/cozinha-solidaria -> Subpágina do Projeto Cozinha Solidária
 * - /projetos/inclusao-produtiva -> Subpágina do Projeto Inclusão Produtiva
 * - /projetos/cine-coroadinho -> Subpágina do Projeto Cine Coroadinho
 * - /projetos/pretoteca-anastacia -> Subpágina do Projeto Pretoteca Anastácia
 * - /projetos/quintal-cultural -> Subpágina do Projeto Quintal Cultural
 * - /projetos/capoeira        -> Subpágina do Projeto Capoeira
 */
function App() {
  return (
    <BrowserRouter>
      <RouteSeo />
      <ScrollToTop />
      <Header />
      <Suspense fallback={routeFallback}>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/nosso-proposito" element={<NossoProposito />} />
          <Route path="/impacto-reconhecimentos" element={<ImpactoReconhecimentos />} />
          <Route path="/noticias" element={<Noticias />} />
          <Route path="/noticias/:id" element={<NoticiaDetalhe />} />
          <Route path="/transparencia" element={<Transparencia />} />
          <Route path="/projetos/tambor-de-crioula" element={<TamborDeCrioula />} />
          <Route path="/projetos/tambor-de-crioula-mirim" element={<TamborDeCrioulaMirim />} />
          <Route path="/projetos/lab-negras" element={<LabNegras />} />
          <Route path="/projetos/cozinha-solidaria" element={<CozinhaSolidaria />} />
          <Route path="/projetos/inclusao-produtiva" element={<InclusaoProdutiva />} />
          <Route path="/projetos/cine-coroadinho" element={<CineCoroadinho />} />
          <Route path="/projetos/pretoteca-anastacia" element={<PretotecaAnastacia />} />
          <Route path="/projetos/quintal-cultural" element={<QuintalCultural />} />
          <Route path="/projetos/capoeira" element={<Capoeira />} />
          <Route path="*" element={<Home />} />
        </Routes>
      </Suspense>
    </BrowserRouter>
  )
}

export default App
