'use client'

interface AnalysisResultProps {
  result: {
    location: {
      name: string
      address: string
      coordinates: {
        lat: number
        lng: number
      }
    }
    analysis: {
      areaType: string
      population: string
      businessDensity: string
      accessibility: string
      competition: string
    }
    revenue: {
      dailyEstimate: number
      monthlyEstimate: number
      factors: string[]
    }
    recommendations: string[]
  }
}

export default function AnalysisResult({ result }: AnalysisResultProps) {
  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('ko-KR', {
      style: 'currency',
      currency: 'KRW'
    }).format(amount)
  }

  return (
    <div className="space-y-6">
      {/* Location Info */}
      <div className="bg-blue-500/20 backdrop-blur-sm p-4 rounded-lg border border-blue-400/30">
        <h3 className="font-semibold text-blue-300 mb-2">📍 분석 지역</h3>
        <p className="text-blue-200 font-medium">{result.location.name}</p>
        <p className="text-blue-300 text-sm">{result.location.address}</p>
      </div>

      {/* Area Analysis */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="bg-black/30 backdrop-blur-sm p-4 rounded-lg border border-white/20">
          <h4 className="font-medium text-white mb-2">🏘️ 지역 특성</h4>
          <p className="text-sm text-gray-300">{result.analysis.areaType}</p>
        </div>
        <div className="bg-black/30 backdrop-blur-sm p-4 rounded-lg border border-white/20">
          <h4 className="font-medium text-white mb-2">👥 인구 밀도</h4>
          <p className="text-sm text-gray-300">{result.analysis.population}</p>
        </div>
        <div className="bg-black/30 backdrop-blur-sm p-4 rounded-lg border border-white/20">
          <h4 className="font-medium text-white mb-2">🏢 상권 밀도</h4>
          <p className="text-sm text-gray-300">{result.analysis.businessDensity}</p>
        </div>
        <div className="bg-black/30 backdrop-blur-sm p-4 rounded-lg border border-white/20">
          <h4 className="font-medium text-white mb-2">🚗 접근성</h4>
          <p className="text-sm text-gray-300">{result.analysis.accessibility}</p>
        </div>
      </div>

      {/* Revenue Estimate */}
      <div className="bg-green-500/20 backdrop-blur-sm p-6 rounded-lg border border-green-400/30">
        <h3 className="font-semibold text-green-300 mb-4">💰 예상 수익</h3>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
          <div className="text-center">
            <p className="text-sm text-green-400 mb-1">일일 예상 수익</p>
            <p className="text-2xl font-bold text-green-200">
              {formatCurrency(result.revenue.dailyEstimate)}
            </p>
          </div>
          <div className="text-center">
            <p className="text-sm text-green-400 mb-1">월간 예상 수익</p>
            <p className="text-3xl font-bold text-green-100">
              {formatCurrency(result.revenue.monthlyEstimate)}
            </p>
          </div>
        </div>
        
        <div className="border-t border-green-400/30 pt-4">
          <h4 className="font-medium text-green-300 mb-2">수익 영향 요인:</h4>
          <ul className="space-y-1">
            {result.revenue.factors.map((factor, index) => (
              <li key={index} className="text-sm text-green-200 flex items-start">
                <span className="text-green-400 mr-2">•</span>
                {factor}
              </li>
            ))}
          </ul>
        </div>
      </div>

      {/* Recommendations */}
      <div className="bg-yellow-500/20 backdrop-blur-sm p-6 rounded-lg border border-yellow-400/30">
        <h3 className="font-semibold text-yellow-300 mb-4">💡 추천 사항</h3>
        <ul className="space-y-2">
          {result.recommendations.map((recommendation, index) => (
            <li key={index} className="text-sm text-yellow-200 flex items-start">
              <span className="text-yellow-400 mr-2">✓</span>
              {recommendation}
            </li>
          ))}
        </ul>
      </div>

      {/* Competition Analysis */}
      <div className="bg-red-500/20 backdrop-blur-sm p-4 rounded-lg border border-red-400/30">
        <h3 className="font-semibold text-red-300 mb-2">⚡ 경쟁 상황</h3>
        <p className="text-sm text-red-200">{result.analysis.competition}</p>
      </div>
    </div>
  )
}

