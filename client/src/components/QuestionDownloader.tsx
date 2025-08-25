import { useState } from 'react'
import { Download, FileText, Lightbulb } from 'lucide-react'

interface QuestionDownloaderProps {
  onDownload: (questionCount: number) => void
  isDownloading: boolean
}

const QuestionDownloader = ({ onDownload, isDownloading }: QuestionDownloaderProps) => {
  const [questionCount, setQuestionCount] = useState(10)

  const handleQuickDownload = (count: number) => {
    onDownload(count)
  }

  return (
    <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl border border-blue-200 p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <div className="bg-blue-100 p-2 rounded-lg mr-3" style={{ backgroundColor: '#e6f0ff' }}>
            <FileText className="h-6 w-6" style={{ color: '#408df6' }} />
          </div>
          <div>
            <h3 className="text-xl font-bold text-blue-900">Vendor Evaluation Questions</h3>
            <p className="text-blue-700 text-sm">Generate comprehensive questions to evaluate vendor proposals effectively</p>
          </div>
        </div>
        <div className="px-3 py-1 rounded-full" style={{ backgroundColor: '#e6f0ff' }}>
          <span className="text-xs font-medium" style={{ color: '#408df6' }}>Vendor Analysis</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 border border-blue-200">
          <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
            <Lightbulb className="h-4 w-4 mr-2 text-yellow-500" />
            Quick Download
          </h4>
          <div className="flex space-x-2">
            <button
              onClick={() => handleQuickDownload(10)}
              disabled={isDownloading}
              className="flex-1 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#408df6' }}
              onMouseEnter={(e) => (e.target as HTMLElement).style.backgroundColor = '#3378d9'}
              onMouseLeave={(e) => (e.target as HTMLElement).style.backgroundColor = '#408df6'}
            >
              {isDownloading ? 'Generating...' : '10 Questions'}
            </button>
            <button
              onClick={() => handleQuickDownload(20)}
              disabled={isDownloading}
              className="flex-1 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
              style={{ backgroundColor: '#408df6' }}
              onMouseEnter={(e) => (e.target as HTMLElement).style.backgroundColor = '#3378d9'}
              onMouseLeave={(e) => (e.target as HTMLElement).style.backgroundColor = '#408df6'}
            >
              {isDownloading ? 'Generating...' : '20 Questions'}
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 border border-blue-200">
          <h4 className="font-semibold text-blue-900 mb-2 flex items-center">
            <FileText className="h-4 w-4 mr-2" style={{ color: '#408df6' }} />
            Custom Count
          </h4>
          <div className="space-y-3">
            <div className="flex items-center space-x-3">
              <input
                type="range"
                min="1"
                max="20"
                value={questionCount}
                onChange={(e) => setQuestionCount(parseInt(e.target.value))}
                className="flex-1 slider"
              />
              <span className="text-sm font-medium text-blue-900 min-w-[3rem] text-center">
                {questionCount}
              </span>
            </div>
            <button
              onClick={() => onDownload(questionCount)}
              disabled={isDownloading}
              className="w-full text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
              style={{ backgroundColor: '#408df6' }}
              onMouseEnter={(e) => (e.target as HTMLElement).style.backgroundColor = '#3378d9'}
              onMouseLeave={(e) => (e.target as HTMLElement).style.backgroundColor = '#408df6'}
            >
              {isDownloading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Generating...
                </>
              ) : (
                <>
                  <Download className="h-4 w-4 mr-2" />
                  Download {questionCount} Questions
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      <div className="bg-blue-100 rounded-lg p-3" style={{ backgroundColor: '#e6f0ff' }}>
        <p className="text-xs text-blue-700 text-center">
          💡 Questions help evaluate vendor capabilities and ensure comprehensive proposal assessment
        </p>
      </div>
    </div>
  )
}

export default QuestionDownloader
