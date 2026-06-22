import { useEffect, useRef, useState, useCallback } from 'react'
import { libraries } from '../../services/mockData'
import { FiMapPin, FiClock, FiExternalLink, FiNavigation } from 'react-icons/fi'
import Spinner from '../common/Spinner'

const API_KEY = import.meta.env.VITE_GOOGLE_MAPS_API_KEY
const HAS_API_KEY = API_KEY && API_KEY !== 'your_google_maps_api_key'

const DEFAULT_CENTER = { lat: 33.5721, lng: -7.6318 }
const DEFAULT_ZOOM = 14

function loadGoogleMapsScript() {
  if (window.google?.maps) return Promise.resolve()
  if (window.__gmapsLoading) return window.__gmapsLoading

  window.__gmapsLoading = new Promise((resolve, reject) => {
    const script = document.createElement('script')
    script.src = `https://maps.googleapis.com/maps/api/js?key=${API_KEY}&libraries=places`
    script.async = true
    script.defer = true
    script.onload = () => resolve()
    script.onerror = () => reject(new Error('Google Maps failed to load'))
    document.head.appendChild(script)
  })
  return window.__gmapsLoading
}

function EmbedMap({ library, className = '' }) {
  const query = encodeURIComponent(`${library.name}, ${library.address}`)
  return (
    <iframe
      title={`Carte — ${library.name}`}
      className={`w-full border-0 ${className}`}
      loading="lazy"
      referrerPolicy="no-referrer-when-downgrade"
      src={`https://maps.google.com/maps?q=${query}&z=16&output=embed`}
      allowFullScreen
    />
  )
}

export default function LibraryMap() {
  const mapContainerRef = useRef(null)
  const mapRef = useRef(null)
  const markersRef = useRef([])
  const [selected, setSelected] = useState(libraries[0])
  const [mapReady, setMapReady] = useState(false)
  const [mapError, setMapError] = useState(false)
  const [loading, setLoading] = useState(HAS_API_KEY)

  const focusLibrary = useCallback((lib) => {
    setSelected(lib)
    if (mapRef.current && window.google?.maps) {
      mapRef.current.panTo({ lat: lib.lat, lng: lib.lng })
      mapRef.current.setZoom(16)
      markersRef.current.forEach(({ marker, library }) => {
        marker.setIcon({
          path: window.google.maps.SymbolPath.CIRCLE,
          scale: library.id === lib.id ? 12 : 8,
          fillColor: library.id === lib.id ? '#D49A0A' : '#0B7A7A',
          fillOpacity: 1,
          strokeColor: '#ffffff',
          strokeWeight: 2,
        })
      })
    }
  }, [])

  useEffect(() => {
    if (!HAS_API_KEY) {
      setLoading(false)
      return
    }

    let cancelled = false

    loadGoogleMapsScript()
      .then(() => {
        if (cancelled || !mapContainerRef.current) return

        const map = new window.google.maps.Map(mapContainerRef.current, {
          center: DEFAULT_CENTER,
          zoom: DEFAULT_ZOOM,
          mapTypeControl: false,
          streetViewControl: true,
          fullscreenControl: true,
          styles: [
            { featureType: 'poi', elementType: 'labels', stylers: [{ visibility: 'off' }] },
          ],
        })

        mapRef.current = map
        markersRef.current = libraries.map((lib) => {
          const marker = new window.google.maps.Marker({
            position: { lat: lib.lat, lng: lib.lng },
            map,
            title: lib.name,
            icon: {
              path: window.google.maps.SymbolPath.CIRCLE,
              scale: lib.featured ? 12 : 8,
              fillColor: lib.featured ? '#D49A0A' : '#0B7A7A',
              fillOpacity: 1,
              strokeColor: '#ffffff',
              strokeWeight: 2,
            },
          })
          marker.addListener('click', () => focusLibrary(lib))
          return { marker, library: lib }
        })

        setMapReady(true)
        setLoading(false)
      })
      .catch(() => {
        if (!cancelled) {
          setMapError(true)
          setLoading(false)
        }
      })

    return () => { cancelled = true }
  }, [focusLibrary])

  const directionsUrl = `https://www.google.com/maps/dir/?api=1&destination=${encodeURIComponent(`${selected.name}, ${selected.address}`)}`

  return (
    <div className="grid lg:grid-cols-5 min-h-[480px]">
      {/* Liste des bibliothèques */}
      <div className="lg:col-span-2 border-b lg:border-b-0 lg:border-r border-line max-h-[280px] lg:max-h-none overflow-y-auto">
        <div className="p-4 border-b border-line bg-brand-50">
          <p className="text-sm font-bold text-ink">{libraries.length} bibliothèques</p>
          <p className="text-xs text-ink-muted mt-0.5">Cliquez pour afficher sur la carte</p>
        </div>
        <div className="p-3 space-y-2">
          {libraries.map((lib) => (
            <button
              key={lib.id}
              onClick={() => focusLibrary(lib)}
              className={`w-full text-left p-4 rounded-xl border transition-all ${
                selected.id === lib.id
                  ? 'border-brand-400 bg-brand-50 shadow-sm'
                  : 'border-line bg-surface-card hover:border-brand-200 hover:bg-brand-50/40'
              }`}
            >
              {lib.featured && (
                <span className="badge-gold !text-[10px] mb-2">Recommandée</span>
              )}
              <p className="font-bold text-ink text-sm">{lib.name}</p>
              <p className="text-xs text-ink-muted mt-1 flex items-start gap-1.5">
                <FiMapPin className="shrink-0 mt-0.5" size={12} />
                {lib.address}
              </p>
              {lib.hours && (
                <p className="text-xs text-ink-faint mt-1.5 flex items-center gap-1.5">
                  <FiClock size={12} /> {lib.hours}
                </p>
              )}
            </button>
          ))}
        </div>
      </div>

      {/* Carte */}
      <div className="lg:col-span-3 flex flex-col">
        <div className="relative flex-1 min-h-[320px] lg:min-h-[400px]">
          {loading && (
            <div className="absolute inset-0 flex items-center justify-center bg-surface z-10">
              <Spinner size="lg" />
            </div>
          )}

          {HAS_API_KEY && !mapError ? (
            <div ref={mapContainerRef} className="w-full h-full min-h-[320px]" />
          ) : (
            <EmbedMap library={selected} className="h-full min-h-[320px]" />
          )}
        </div>

        {/* Barre d'action pour la bibliothèque sélectionnée */}
        <div className="p-4 border-t border-line bg-surface-card flex flex-col sm:flex-row sm:items-center justify-between gap-3">
          <div className="min-w-0">
            <p className="font-bold text-ink text-sm truncate">{selected.name}</p>
            <p className="text-xs text-ink-muted truncate">{selected.address}</p>
          </div>
          <div className="flex gap-2 shrink-0">
            <a
              href={directionsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-primary !py-2 !px-4 !text-xs"
            >
              <FiNavigation size={14} /> Itinéraire
            </a>
            <a
              href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(`${selected.name}, ${selected.address}`)}`}
              target="_blank"
              rel="noopener noreferrer"
              className="btn-outline !py-2 !px-4 !text-xs"
            >
              <FiExternalLink size={14} /> Google Maps
            </a>
          </div>
        </div>

        {!HAS_API_KEY && (
          <p className="text-[11px] text-ink-faint px-4 pb-3">
            Carte intégrée via Google Maps. Ajoutez <code className="bg-surface px-1 rounded">VITE_GOOGLE_MAPS_API_KEY</code> dans .env pour la carte interactive avec marqueurs.
          </p>
        )}
        {mapError && (
          <p className="text-[11px] text-amber-700 px-4 pb-3">
            Clé API invalide — affichage en mode intégré.
          </p>
        )}
        {mapReady && HAS_API_KEY && (
          <p className="text-[11px] text-brand-600 px-4 pb-3 font-medium">
            Carte Google Maps interactive · {selected.name}
          </p>
        )}
      </div>
    </div>
  )
}
