'use client'

interface TextInputProps {
  value: string
  onChange: (value: string) => void
  placeholder?: string
}

export default function TextInput({ value, onChange, placeholder }: TextInputProps) {
  return (
    <div className="space-y-6">
      <div className="relative">
        <textarea
          value={value}
          onChange={(e) => onChange(e.target.value)}
          placeholder={placeholder}
          className="w-full h-48 p-6 bg-black/30 backdrop-blur-sm border border-white/20 rounded-2xl focus:ring-2 focus:ring-blue-400/50 focus:border-blue-400/50 resize-none text-white placeholder-gray-400 transition-all duration-200"
          rows={8}
        />
        <div className="absolute bottom-4 right-4 text-xs text-gray-300 bg-black/60 px-2 py-1 rounded-full">
          {value.length} 글자
        </div>
      </div>
      
      <div className="flex justify-between items-center">
        <div className="flex items-center space-x-2 text-sm text-gray-300">
          <span className="inline-flex items-center px-3 py-1 bg-blue-500/20 rounded-full">
            <span className="mr-1">💡</span>
            팁: 가격 정보를 포함해주세요
          </span>
        </div>
        {value.length > 0 && (
          <button
            onClick={() => onChange('')}
            className="inline-flex items-center px-4 py-2 bg-red-500/20 hover:bg-red-500/30 text-red-300 rounded-xl transition-colors text-sm font-medium"
          >
            <span className="mr-2">🗑️</span>
            전체 삭제
          </button>
        )}
      </div>

      {value.length > 0 && (
        <div className="glass p-6 rounded-2xl">
          <div className="flex items-center mb-4">
            <span className="text-2xl mr-3">📝</span>
            <h4 className="font-semibold text-white">입력 내용 미리보기</h4>
          </div>
          <div className="bg-black/30 p-4 rounded-xl text-sm text-gray-300 max-h-40 overflow-y-auto">
            {value.split('\n').map((line, index) => (
              <div key={index} className="mb-2 leading-relaxed">
                {line || <br />}
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  )
}
