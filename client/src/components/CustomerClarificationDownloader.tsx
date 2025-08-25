import { useState } from 'react'
import { Download, FileText, MessageSquare, Lightbulb } from 'lucide-react'

interface CustomerClarificationDownloaderProps {
  onDownload: (questionCount: number) => void
  isDownloading: boolean
}

const CustomerClarificationDownloader = ({ onDownload, isDownloading }: CustomerClarificationDownloaderProps) => {
  const [questionCount, setQuestionCount] = useState(10)

  const handleQuickDownload = (count: number) => {
    onDownload(count)
  }

  return (
    <div className="bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200 p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center">
          <div className="bg-green-100 p-2 rounded-lg mr-3">
            <MessageSquare className="h-6 w-6 text-green-600" />
          </div>
          <div>
            <h3 className="text-xl font-bold text-green-900">Customer Clarification Questions</h3>
            <p className="text-green-700 text-sm">AI-generated questions to ask customers about RFP requirements</p>
          </div>
        </div>
        <div className="bg-green-100 px-3 py-1 rounded-full">
          <span className="text-xs font-medium text-green-700">Customer Focus</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 border border-green-200">
          <h4 className="font-semibold text-green-900 mb-2 flex items-center">
            <Lightbulb className="h-4 w-4 mr-2 text-yellow-500" />
            Quick Download
          </h4>
          <div className="flex space-x-2">
            <button
              onClick={() => handleQuickDownload(10)}
              disabled={isDownloading}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isDownloading ? 'Generating...' : '10 Questions'}
            </button>
            <button
              onClick={() => handleQuickDownload(20)}
              disabled={isDownloading}
              className="flex-1 bg-green-600 hover:bg-green-700 text-white px-3 py-2 rounded-lg text-sm font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isDownloading ? 'Generating...' : '20 Questions'}
            </button>
          </div>
        </div>

        <div className="bg-white rounded-lg p-4 border border-green-200">
          <h4 className="font-semibold text-green-900 mb-2 flex items-center">
            <FileText className="h-4 w-4 mr-2 text-blue-500" />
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
              <span className="text-sm font-medium text-green-900 min-w-[3rem] text-center">
                {questionCount}
              </span>
            </div>
            <button
              onClick={() => onDownload(questionCount)}
              disabled={isDownloading}
              className="w-full bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center"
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

      <div className="bg-green-100 rounded-lg p-3">
        <p className="text-xs text-green-700 text-center">
          💡 Questions help clarify RFP requirements and ensure better vendor understanding
        </p>
      </div>
    </div>
  )
}

export default CustomerClarificationDownloader
