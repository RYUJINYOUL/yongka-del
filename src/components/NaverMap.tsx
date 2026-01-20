'use client'

import { useEffect, useRef } from 'react'

interface NaverMapProps {
  location: {
    name: string
    coordinates: {
      lat: number
      lng: number
    }
  }
  markers?: Array<{
    lat: number
    lng: number
    title: string
    type: 'cafe' | 'competitor' | 'landmark'
  }>
}

declare global {
  interface Window {
    naver: any
  }
}

export default function NaverMap({ location, markers = [] }: NaverMapProps) {
  const mapRef = useRef<HTMLDivElement>(null)
  const mapInstance = useRef<any>(null)

  useEffect(() => {
    // 네이버 지도 API 스크립트 로드
    const script = document.createElement('script')
    script.src = `https://openapi.map.naver.com/openapi/v3/maps.js?ncpClientId=${process.env.NEXT_PUBLIC_NAVER_CLIENT_ID}`
    script.async = true
    
    script.onload = () => {
      if (mapRef.current && window.naver) {
        initializeMap()
      }
    }
    
    document.head.appendChild(script)

    return () => {
      if (script.parentNode) {
        script.parentNode.removeChild(script)
      }
    }
  }, [location])

  const initializeMap = () => {
    if (!mapRef.current || !window.naver) return

    const mapOptions = {
      center: new window.naver.maps.LatLng(location.coordinates.lat, location.coordinates.lng),
      zoom: 15,
      mapTypeControl: true,
      mapTypeControlOptions: {
        style: window.naver.maps.MapTypeControlStyle.BUTTON,
        position: window.naver.maps.Position.TOP_RIGHT
      },
      zoomControl: true,
      zoomControlOptions: {
        style: window.naver.maps.ZoomControlStyle.LARGE,
        position: window.naver.maps.Position.TOP_LEFT
      }
    }

    mapInstance.current = new window.naver.maps.Map(mapRef.current, mapOptions)

    // 메인 위치 마커 추가
    const mainMarker = new window.naver.maps.Marker({
      position: new window.naver.maps.LatLng(location.coordinates.lat, location.coordinates.lng),
      map: mapInstance.current,
      title: location.name,
      icon: {
        content: '<div style="background: #3b82f6; color: white; padding: 8px 12px; border-radius: 20px; font-weight: bold; box-shadow: 0 2px 8px rgba(0,0,0,0.3);">📍 ' + location.name + '</div>',
        anchor: new window.naver.maps.Point(50, 50)
      }
    })

    // 추가 마커들 표시
    markers.forEach((marker, index) => {
      const markerIcon = getMarkerIcon(marker.type)
      
      const naverMarker = new window.naver.maps.Marker({
        position: new window.naver.maps.LatLng(marker.lat, marker.lng),
        map: mapInstance.current,
        title: marker.title,
        icon: {
          content: `<div style="background: ${markerIcon.color}; color: white; padding: 6px 10px; border-radius: 15px; font-size: 12px; box-shadow: 0 2px 6px rgba(0,0,0,0.2);">${markerIcon.emoji} ${marker.title}</div>`,
          anchor: new window.naver.maps.Point(40, 40)
        }
      })

      // 마커 클릭 이벤트
      window.naver.maps.Event.addListener(naverMarker, 'click', () => {
        alert(`${marker.title}\n유형: ${getMarkerTypeText(marker.type)}`)
      })
    })
  }

  const getMarkerIcon = (type: string) => {
    switch (type) {
      case 'cafe':
        return { emoji: '☕', color: '#8b5cf6' }
      case 'competitor':
        return { emoji: '🚚', color: '#ef4444' }
      case 'landmark':
        return { emoji: '🏢', color: '#10b981' }
      default:
        return { emoji: '📍', color: '#6b7280' }
    }
  }

  const getMarkerTypeText = (type: string) => {
    switch (type) {
      case 'cafe':
        return '카페/상점'
      case 'competitor':
        return '경쟁업체'
      case 'landmark':
        return '주요 건물'
      default:
        return '기타'
    }
  }

  return (
    <div className="space-y-4">
      <div 
        ref={mapRef} 
        className="w-full h-96 rounded-lg border border-gray-200"
        style={{ minHeight: '400px' }}
      >
        {/* 네이버 지도 API가 로드되지 않은 경우 대체 콘텐츠 */}
        <div className="flex items-center justify-center h-full bg-gray-100 rounded-lg">
          <div className="text-center">
            <div className="text-4xl mb-2">🗺️</div>
            <p className="text-gray-600">지도를 로드하는 중...</p>
            <p className="text-sm text-gray-500 mt-2">
              {location.name} ({location.coordinates.lat.toFixed(4)}, {location.coordinates.lng.toFixed(4)})
            </p>
          </div>
        </div>
      </div>

      {/* 마커 범례 */}
      {markers.length > 0 && (
        <div className="bg-gray-50 p-4 rounded-lg">
          <h4 className="font-medium text-gray-800 mb-2">지도 범례</h4>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center">
              <span className="mr-2">📍</span>
              <span className="text-blue-600">분석 지역</span>
            </div>
            {markers.some(m => m.type === 'cafe') && (
              <div className="flex items-center">
                <span className="mr-2">☕</span>
                <span className="text-purple-600">카페/상점</span>
              </div>
            )}
            {markers.some(m => m.type === 'competitor') && (
              <div className="flex items-center">
                <span className="mr-2">🚚</span>
                <span className="text-red-600">경쟁업체</span>
              </div>
            )}
            {markers.some(m => m.type === 'landmark') && (
              <div className="flex items-center">
                <span className="mr-2">🏢</span>
                <span className="text-green-600">주요 건물</span>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  )
}

