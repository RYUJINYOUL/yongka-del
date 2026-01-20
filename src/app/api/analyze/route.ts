import { NextRequest, NextResponse } from 'next/server'

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData()
    const mapImage = formData.get('mapImage') as File
    const cafeText = formData.get('cafeText') as string

    if (!mapImage || !cafeText) {
      return NextResponse.json(
        { error: '지도 이미지와 카페 텍스트가 필요합니다.' },
        { status: 400 }
      )
    }

    // 이미지를 base64로 인코딩
    const bytes = await mapImage.arrayBuffer()
    const buffer = Buffer.from(bytes)
    const base64Image = buffer.toString('base64')
    const imageExtension = mapImage.name.split('.').pop() || 'jpg'
    const imageMimeType = mapImage.type || `image/${imageExtension}`

    // Python 백엔드로 분석 요청
    const pythonResponse = await fetch('http://localhost:8000/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        imageBase64: base64Image,
        imageMimeType: imageMimeType,
        cafeText: cafeText,
      }),
    })

    if (!pythonResponse.ok) {
      throw new Error('Python 백엔드 분석 실패')
    }

    const analysisResult = await pythonResponse.json()

    // 결과 반환
    return NextResponse.json({
      location: analysisResult.location,
      analysis: analysisResult.analysis,
      revenue: analysisResult.revenue,
      recommendations: analysisResult.recommendations,
      markers: analysisResult.markers || []
    })

  } catch (error) {
    console.error('Analysis error:', error)
    return NextResponse.json(
      { error: '분석 중 오류가 발생했습니다.' },
      { status: 500 }
    )
  }
}

// 파일 업로드 크기 제한 설정
export const runtime = 'nodejs'
export const dynamic = 'force-dynamic'
