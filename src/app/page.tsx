'use client'

import { useState } from 'react'
import ImageUpload from '@/components/ImageUpload'
import TextInput from '@/components/TextInput'
import AnalysisResult from '@/components/AnalysisResult'
import NaverMap from '@/components/NaverMap'

export default function Home() {
  const [mapImage, setMapImage] = useState<File | null>(null)
  const [cafeText, setCafeText] = useState('')
  const [analysisResult, setAnalysisResult] = useState<any>(null)
  const [isLoading, setIsLoading] = useState(false)

  const handleAnalyze = async () => {
    if (!mapImage || !cafeText.trim()) {
      alert('네이버 지도 캡처와 카페 글을 모두 입력해주세요.')
      return
    }

    setIsLoading(true)
    try {
      const formData = new FormData()
      formData.append('mapImage', mapImage)
      formData.append('cafeText', cafeText)

      // Vercel 배포 시 같은 도메인의 /api 경로 사용
      const apiUrl = process.env.NODE_ENV === 'production' 
        ? '' // 같은 도메인 사용
        : 'http://localhost:8000';
      
      const response = await fetch(`${apiUrl}/api/analyze`, {
        method: 'POST',
        body: formData,
      })

      if (!response.ok) {
        const errorData = await response.json().catch(() => ({ error: '알 수 없는 오류' }))
        throw new Error(errorData.error || `서버 오류: ${response.status}`)
      }

      const result = await response.json()
      setAnalysisResult(result)
    } catch (error: any) {
      console.error('Analysis error:', error)
      const errorMessage = error.message || '분석 중 오류가 발생했습니다.'
      alert(`오류: ${errorMessage}\n\nPython 백엔드 서버가 실행 중인지 확인해주세요. (http://localhost:8000)`)
    } finally {
      setIsLoading(false)
    }
  }

  return (
    <main className="min-h-screen py-8 px-4">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="text-center mb-16">
          <div className="inline-block mb-8">
            <div className="flex items-center justify-center mb-6">
              <img 
                src="/logo512.png" 
                alt="용카 로고" 
                className="w-24 h-24 mr-4 rounded-2xl shadow-2xl"
              />
              <div className="text-left">
                <h1 className="text-6xl font-bold text-white mb-2 tracking-tight">
                  용카
                </h1>
                <p className="text-2xl text-blue-300 font-medium">
                  택배 라우트 AI분석
                </p>
              </div>
            </div>
          </div>
          <p className="text-xl text-white/80 font-light max-w-3xl mx-auto leading-relaxed">
            AI와 빅데이터를 활용한 스마트 택배 수익성 분석 플랫폼
          </p>
          <div className="mt-8 flex justify-center space-x-4">
            <div className="glass px-6 py-3 rounded-full">
              <span className="text-white/90 font-medium">🤖 AI 분석</span>
            </div>
            <div className="glass px-6 py-3 rounded-full">
              <span className="text-white/90 font-medium">📊 수익 예측</span>
            </div>
            <div className="glass px-6 py-3 rounded-full">
              <span className="text-white/90 font-medium">🗺️ 지역 분석</span>
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 xl:grid-cols-2 gap-12">
          {/* Input Section */}
          <div className="space-y-8">
            <div className="card">
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">📍</div>
                <div>
                  <h2 className="text-2xl font-bold text-white">
                    지도 이미지 업로드
                  </h2>
                  <p className="text-gray-300 mt-1">
                    분석하고 싶은 지역의 네이버 지도를 캡처해주세요
                  </p>
                </div>
              </div>
              <ImageUpload 
                onImageSelect={setMapImage}
                selectedImage={mapImage}
              />
            </div>

            <div className="card">
              <div className="flex items-center mb-6">
                <div className="text-4xl mr-4">💬</div>
                <div>
                  <h2 className="text-2xl font-bold text-white">
                    지역 정보 입력
                  </h2>
                  <p className="text-gray-300 mt-1">
                    해당 지역의 카페나 상점 가격 정보를 입력해주세요
                  </p>
                </div>
              </div>
              <TextInput 
                value={cafeText}
                onChange={setCafeText}
                placeholder="예: 아메리카노 4,500원, 라떼 5,000원, 샌드위치 8,000원..."
              />
            </div>

            <button
              onClick={handleAnalyze}
              disabled={isLoading || !mapImage || !cafeText.trim()}
              className={`w-full btn-primary text-xl ${isLoading ? 'loading-pulse' : ''}`}
            >
              {isLoading ? (
                <div className="flex items-center justify-center">
                  <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-white mr-3"></div>
                  <span className="text-lg">AI가 분석 중입니다...</span>
                </div>
              ) : (
                <div className="flex items-center justify-center">
                  <span className="text-2xl mr-3">🚀</span>
                  <span>스마트 분석 시작하기</span>
                </div>
              )}
            </button>
          </div>

          {/* Results Section */}
          <div className="space-y-8">
            {analysisResult && (
              <>
                <div className="result-card">
                  <div className="flex items-center mb-6">
                    <div className="text-4xl mr-4">📊</div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">
                        AI 분석 결과
                      </h2>
                      <p className="text-white/80 mt-1">
                        데이터 기반 수익성 분석 리포트
                      </p>
                    </div>
                  </div>
                  <AnalysisResult result={analysisResult} />
                </div>

                <div className="result-card">
                  <div className="flex items-center mb-6">
                    <div className="text-4xl mr-4">🗺️</div>
                    <div>
                      <h2 className="text-2xl font-bold text-white">
                        지역 시각화
                      </h2>
                      <p className="text-white/80 mt-1">
                        인터랙티브 지도 및 주요 지점
                      </p>
                    </div>
                  </div>
                  <NaverMap 
                    location={analysisResult.location}
                    markers={analysisResult.markers}
                  />
                </div>
              </>
            )}

            {!analysisResult && (
              <div className="card text-center py-16">
                <div className="text-8xl mb-8 opacity-50">🎯</div>
                <h3 className="text-3xl font-bold text-white mb-4">
                  AI 분석 대기 중
                </h3>
                <p className="text-gray-300 text-lg max-w-md mx-auto leading-relaxed">
                  지도 이미지와 지역 정보를 입력하시면 
                  <br />
                  <span className="font-semibold text-blue-400">AI가 수익성을 분석</span>해드립니다
                </p>
                <div className="mt-8 grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-lg mx-auto">
                  <div className="glass px-4 py-3 rounded-xl">
                    <div className="text-2xl mb-1">🎯</div>
                    <div className="text-sm text-gray-300 font-medium">정확한 분석</div>
                  </div>
                  <div className="glass px-4 py-3 rounded-xl">
                    <div className="text-2xl mb-1">⚡</div>
                    <div className="text-sm text-gray-300 font-medium">빠른 결과</div>
                  </div>
                  <div className="glass px-4 py-3 rounded-xl">
                    <div className="text-2xl mb-1">💡</div>
                    <div className="text-sm text-gray-300 font-medium">실용적 조언</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </main>
  )
}
