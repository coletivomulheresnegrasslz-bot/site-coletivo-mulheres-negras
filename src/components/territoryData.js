/**
 * ============================================================
 * DADOS TERRITORIAIS - COROADINHO (SÃO LUÍS - MA)
 * ============================================================
 * Separado de TerritoryMap.jsx para permitir lazy-loading do Leaflet
 * sem atrasar a renderização da legenda na Home.
 */
export const CASA_DAS_PRETAS_COORD = [-2.5515, -44.2765]
export const DEFAULT_ZOOM = 14

// Polígono ilustrativo aproximado do Coroadinho para destaque visual
export const COROADINHO_POLYGON_APPROX = [
  [-2.5448, -44.2785],
  [-2.5462, -44.2715],
  [-2.5505, -44.2692],
  [-2.5558, -44.2718],
  [-2.5582, -44.2768],
  [-2.5562, -44.2818],
  [-2.5498, -44.2828],
  [-2.5448, -44.2785],
]

// Pontos da rede do território baseados exclusivamente nos projetos reais do coletivo
export const TERRITORY_POINTS = [
  {
    id: 'casa-das-pretas',
    name: 'Casa das Pretas',
    category: 'Sede & Acolhimento',
    coords: [-2.5515, -44.2765],
    color: '#E85D04',
    isMain: true,
    desc: 'Sede do coletivo, espaço de encontros, acolhimento e autonomia feminina.',
  },
  {
    id: 'pretoteca',
    name: 'Pretoteca Anastácia',
    category: 'Educação & Memória',
    coords: [-2.5534, -44.2735],
    color: '#6B2D75',
    isMain: false,
    desc: 'Espaço de leitura, acervo ancestral e letramento racial comunitário.',
  },
  {
    id: 'cozinha-solidaria',
    name: 'Cozinha Solidária',
    category: 'Soberania Alimentar',
    coords: [-2.5495, -44.2792],
    color: '#F2A900',
    isMain: false,
    desc: 'Enfrentamento da insegurança alimentar e cuidado coletivo no território.',
  },
  {
    id: 'cine-coroadinho',
    name: 'Cine Coroadinho',
    category: 'Cultura & Comunicação',
    coords: [-2.5478, -44.2748],
    color: '#5E7D32',
    isMain: false,
    desc: 'Iniciativa audiovisual que valoriza narrativas e memórias da comunidade.',
  },
  {
    id: 'tambor-crioula',
    name: 'Tambor de Crioula',
    category: 'Cultura & Ancestralidade',
    coords: [-2.5545, -44.2788],
    color: '#C94C24',
    isMain: false,
    desc: 'Preservação da memória afro-maranhense e transmissão de saberes.',
  },
]
