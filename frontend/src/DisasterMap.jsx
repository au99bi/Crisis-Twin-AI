
import { useEffect, useRef, useState } from 'react'
import 'maplibre-gl/dist/maplibre-gl.css'
import * as maplibregl from 'maplibre-gl'

export default function DisasterMap() {
  const mapContainer = useRef(null)
  const mapInstance = useRef(null)

  const [mapStatus, setMapStatus] = useState('Loading map...')
  const [is3D, setIs3D] = useState(false)

  useEffect(() => {
    if (!mapContainer.current || mapInstance.current) return

    const map = new maplibregl.Map({
      container: mapContainer.current,
      center: [69.3451, 30.3753],
      zoom: 4.4,
      pitch: 0,
      bearing: 0,
      minZoom: 3,
      maxZoom: 17,
      antialias: true,
      style: {
  version: 8,
  sources: {
    osm: {
      type: 'raster',
      tiles: [
        'https://a.tile.openstreetmap.fr/hot/{z}/{x}/{y}.png'
      ],
      tileSize: 256,
      attribution: '© OpenStreetMap contributors'
    }
  },
  layers: [
    {
      id: 'osm-layer',
      type: 'raster',
      source: 'osm',
      minzoom: 0,
      maxzoom: 19
    }
  ]
},
    })

    mapInstance.current = map

    map.addControl(
      new maplibregl.NavigationControl(),
      'top-right'
    )

    map.addControl(
      new maplibregl.ScaleControl({
        maxWidth: 120,
        unit: 'metric'
      }),
      'bottom-left'
    )

    map.on('load', () => {
      setMapStatus('Base map loaded successfully')
    })

    map.on('error', (event) => {
      console.error('Map error:', event.error)
      setMapStatus('Map data loading issue')
    })

    return () => {
      map.remove()
      mapInstance.current = null
    }
  }, [])

  const toggle3D = () => {
    const map = mapInstance.current
    if (!map) return

    const next = !is3D

    map.easeTo({
      pitch: next ? 55 : 0,
      duration: 1000
    })

    setIs3D(next)
  }

  const showPakistan = () => {
    mapInstance.current?.flyTo({
      center: [69.3451, 30.3753],
      zoom: 4.4,
      pitch: is3D ? 55 : 0,
      bearing: 0,
      duration: 1800
    })
  }

  const showCity = (name) => {
    const cities = {
      Islamabad: [73.0479, 33.6844],
      Lahore: [74.3587, 31.5204],
      Karachi: [67.0011, 24.8607],
      Peshawar: [71.5249, 34.0151],
      Quetta: [67.0011, 30.1798]
    }

    mapInstance.current?.flyTo({
      center: cities[name],
      zoom: 9,
      pitch: is3D ? 55 : 0,
      duration: 1800
    })
  }

  return (
    <div className="disaster-map-wrapper">

      <div className="map-toolbar">
        <div className="map-status">
          <span className="map-live-dot" />
          <div>
            <strong>PAKISTAN GEO MONITOR</strong>
            <small>{mapStatus}</small>
          </div>
        </div>

        <div className="map-actions">
          <button onClick={showPakistan}>
            Pakistan
          </button>

          <button onClick={toggle3D}>
            {is3D ? '2D View' : '3D View'}
          </button>
        </div>
      </div>

      <div className="map-city-buttons">
        {['Islamabad', 'Lahore', 'Karachi', 'Peshawar', 'Quetta'].map(city => (
          <button key={city} onClick={() => showCity(city)}>
            {city}
          </button>
        ))}
      </div>

      <div
        ref={mapContainer}
        className="pakistan-map"
      />

      <div className="map-data-disclaimer">
        <span>●</span> Geographic base map
      </div>

    </div>
  )
}
