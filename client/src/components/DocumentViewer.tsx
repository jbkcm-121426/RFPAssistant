import { Document } from '../types'
import { FileText, Calendar, HardDrive, Eye } from 'lucide-react'

interface DocumentViewerProps {
  document: Document
}

const DocumentViewer = ({ document }: DocumentViewerProps) => {
  // Add safety checks for document properties
  const text = document.text || ''
  const wordCount = text ? text.split(' ').length : 0
  
  return (
    <div className="bg-gradient-to-br from-slate-50 to-gray-50 rounded-xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-all duration-300">
      <div className="flex items-start justify-between mb-6">
        <div className="flex items-center">
          <div className="bg-slate-100 p-3 rounded-lg mr-4">
            <FileText className="h-8 w-8 text-slate-600" />
          </div>
          <div>
            <h3 className="text-2xl font-bold text-slate-900 mb-1">Document Analysis</h3>
            <p className="text-slate-600">Review uploaded RFP content and metadata</p>
          </div>
        </div>
        <div className="bg-slate-100 px-3 py-1 rounded-full">
          <span className="text-xs font-medium text-slate-700">Ready for AI</span>
        </div>
      </div>

      {/* Document Metadata */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-6">
        <div className="bg-white rounded-lg p-4 border border-slate-200">
          <div className="flex items-center mb-2">
            <FileText className="h-4 w-4 text-blue-500 mr-2" />
            <span className="text-sm font-medium text-slate-700">File Name</span>
          </div>
          <p className="text-slate-900 font-medium truncate" title={document.filename || 'Unknown'}>
            {document.filename || 'Unknown'}
          </p>
        </div>

        <div className="bg-white rounded-lg p-4 border border-slate-200">
          <div className="flex items-center mb-2">
            <HardDrive className="h-4 w-4 text-green-500 mr-2" />
            <span className="text-sm font-medium text-slate-700">Text Length</span>
          </div>
          <p className="text-slate-900 font-medium">{(document.textLength || 0).toLocaleString()} characters</p>
        </div>

        <div className="bg-white rounded-lg p-4 border border-slate-200">
          <div className="flex items-center mb-2">
            <Calendar className="h-4 w-4 text-purple-500 mr-2" />
            <span className="text-sm font-medium text-slate-700">Upload Time</span>
          </div>
          <p className="text-slate-900 font-medium">
            {document.uploadTime ? new Date(document.uploadTime).toLocaleString() : 'Unknown'}
          </p>
        </div>
      </div>

      {/* Document Content */}
      <div className="bg-white rounded-lg border border-slate-200 overflow-hidden">
        <div className="bg-slate-50 px-4 py-3 border-b border-slate-200">
          <div className="flex items-center">
            <Eye className="h-4 w-4 text-slate-600 mr-2" />
            <h4 className="font-semibold text-slate-900">Document Content</h4>
            <span className="ml-auto text-xs text-slate-500 bg-slate-200 px-2 py-1 rounded-full">
              {wordCount} words
            </span>
          </div>
        </div>
        <div className="p-4 max-h-96 overflow-y-auto">
          <div className="prose prose-sm max-w-none">
            {text ? (
              <p className="text-slate-700 leading-relaxed whitespace-pre-wrap">
                {text}
              </p>
            ) : (
              <p className="text-slate-500 italic">No document content available</p>
            )}
          </div>
        </div>
      </div>

      {/* AI Ready Status */}
      <div className="mt-4 bg-blue-50 rounded-lg p-4 border border-blue-200">
        <div className="flex items-center">
          <div className="bg-blue-100 p-2 rounded-lg mr-3">
            <FileText className="h-5 w-5 text-blue-600" />
          </div>
          <div className="text-sm text-blue-800">
            <p className="font-medium">AI Analysis Ready</p>
            <p className="text-blue-700">
              {text ? 
                'Your document has been processed and is ready for AI-powered question generation and analysis.' :
                'Document is being processed. Please wait for content to be available.'
              }
            </p>
          </div>
        </div>
      </div>
    </div>
  )
}

export default DocumentViewer
