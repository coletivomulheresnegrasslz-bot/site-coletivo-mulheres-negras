import { useEffect, useRef } from 'react'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import { Plus, Minus, Compass } from 'lucide-react'
import {
  CASA_DAS_PRETAS_COORD,
  DEFAULT_ZOOM,
  COROADINHO_POLYGON_APPROX,
  TERRITORY_POINTS,
} from './territoryData'
import './TerritoryMap.css'

export { CASA_DAS_PRETAS_COORD, DEFAULT_ZOOM, COROADINHO_POLYGON_APPROX, TERRITORY_POINTS }

export default function TerritoryMap({ activeId, onSelectPoint }) {
  const mapContainerRef = useRef(null)
  const mapInstanceRef = useRef(null)
  const markersRef = useRef({})

  useEffect(() => {
    if (!mapContainerRef.current || mapInstanceRef.current) return

    const isMobile = window.innerWidth <= 768
    const initialZoom = isMobile ? 13.4 : DEFAULT_ZOOM

    // 1. Inicialização do Mapa Leaflet
    const map = L.map(mapContainerRef.current, {
      center: CASA_DAS_PRETAS_COORD,
      zoom: initialZoom,
      minZoom: 12,
      maxZoom: 17,
      zoomControl: false,
      scrollWheelZoom: false,
      attributionControl: false,
      dragging: !L.Browser.mobile,
      tap: false,
    })

    // 2. Camada base Esri World Light Gray Canvas (gratuita, sem API key e sem ruído de POIs)
    L.tileLayer(
      'https://server.arcgisonline.com/ArcGIS/rest/services/Canvas/World_Light_Gray_Base/MapServer/tile/{z}/{y}/{x}',
      {
        maxNativeZoom: 16,
        maxZoom: 17,
        attribution: 'Tiles &copy; Esri',
      }
    ).addTo(map)

    // 3. Forma territorial orgânica aproximada em #F2A900 (Destaque visual do Coroadinho)
    L.polygon(COROADINHO_POLYGON_APPROX, {
      color: '#E85D04',
      weight: 1.5,
      dashArray: '4, 6',
      opacity: 0.5,
      fillColor: '#F2A900',
      fillOpacity: 0.16,
      className: 'cmn-territory-polygon',
    }).addTo(map)

    // 4. Marcadores dos pontos reais da rede
    TERRITORY_POINTS.forEach((pt, index) => {
      const isMain = pt.isMain
      const pinHtml = isMain
        ? `
          <div class="cmn-map-pin cmn-map-pin--main" style="--pin-color: ${pt.color};" data-point-id="${pt.id}" role="button" aria-label="${pt.name}">
            <div class="cmn-map-pin__pulse" aria-hidden="true"></div>
            <div class="cmn-map-pin__core">
              <span class="cmn-map-pin__dot"></span>
            </div>
            <div class="cmn-map-pin__label">${pt.name}</div>
          </div>
        `
        : `
          <div class="cmn-map-pin cmn-map-pin--secondary" style="--pin-color: ${pt.color}; animation-delay: ${0.1 * index}s;" data-point-id="${pt.id}" role="button" aria-label="${pt.name}">
            <div class="cmn-map-pin__core">
              <span class="cmn-map-pin__dot"></span>
            </div>
            <div class="cmn-map-pin__label">${pt.name}</div>
          </div>
        `

      const icon = L.divIcon({
        className: 'cmn-custom-marker-wrapper',
        html: pinHtml,
        iconSize: [32, 32],
        iconAnchor: [16, 16],
        popupAnchor: [0, -18],
      })

      const marker = L.marker(pt.coords, {
        icon,
        title: pt.name,
      }).addTo(map)

      // Popup editorial compacto
      const popupHtml = `
        <div class="cmn-map-popup">
          <span class="cmn-map-popup__cat" style="color: ${pt.color};">${pt.category}</span>
          <h4 class="cmn-map-popup__title">${pt.name}</h4>
          <p class="cmn-map-popup__desc">${pt.desc}</p>
        </div>
      `

      marker.bindPopup(popupHtml, {
        className: 'cmn-leaflet-popup-editorial',
        closeButton: false,
        maxWidth: 220,
      })

      marker.on('click', () => {
        if (onSelectPoint) onSelectPoint(pt.id)
      })

      markersRef.current[pt.id] = marker
    })

    mapInstanceRef.current = map

    // Redimensionamento suave para garantir renderização perfeita
    const resizeTimer = setTimeout(() => {
      map.invalidateSize()
    }, 150)

    return () => {
      clearTimeout(resizeTimer)
      map.remove()
      mapInstanceRef.current = null
      markersRef.current = {}
    }
  }, [])

  // Sincroniza seleção de ponto ativa
  useEffect(() => {
    if (!mapInstanceRef.current || !activeId) return
    const marker = markersRef.current[activeId]
    if (marker) {
      marker.openPopup()
      const pt = TERRITORY_POINTS.find((p) => p.id === activeId)
      if (pt) {
        mapInstanceRef.current.panTo(pt.coords, { animate: true, duration: 0.5 })
      }
    }
  }, [activeId])

  const handleZoomIn = () => {
    if (mapInstanceRef.current) mapInstanceRef.current.zoomIn()
  }

  const handleZoomOut = () => {
    if (mapInstanceRef.current) mapInstanceRef.current.zoomOut()
  }

  const handleReset = () => {
    if (mapInstanceRef.current) {
      const isMobile = window.innerWidth <= 768
      mapInstanceRef.current.setView(CASA_DAS_PRETAS_COORD, isMobile ? 13.4 : DEFAULT_ZOOM, {
        animate: true,
      })
      mapInstanceRef.current.closePopup()
      if (onSelectPoint) onSelectPoint(null)
    }
  }

  return (
    <div
      id="mapa-territorio"
      className="cmn-territory-map"
      aria-label="Mapa editorial do Coroadinho com os pontos da rede"
    >
      {/* Canvas Leaflet */}
      <div ref={mapContainerRef} className="cmn-territory-map__canvas" />

      {/* Controles editoriais sutis */}
      <div className="cmn-territory-map__tools" aria-label="Controles do mapa">
        <button
          type="button"
          onClick={handleZoomIn}
          className="cmn-territory-map__btn"
          aria-label="Aumentar zoom"
          title="Aumentar zoom"
        >
          <Plus size={14} />
        </button>
        <button
          type="button"
          onClick={handleZoomOut}
          className="cmn-territory-map__btn"
          aria-label="Diminuir zoom"
          title="Diminuir zoom"
        >
          <Minus size={14} />
        </button>
        <button
          type="button"
          onClick={handleReset}
          className="cmn-territory-map__btn"
          aria-label="Centralizar território"
          title="Centralizar no Coroadinho"
        >
          <Compass size={14} />
        </button>
      </div>

      {/* Tag de identificação cartográfica sutil */}
      <div className="cmn-territory-map__tag">
        <span className="cmn-territory-map__tag-dot" aria-hidden="true" />
        <span>COROADINHO • SÃO LUÍS/MA</span>
      </div>
    </div>
  )
}
