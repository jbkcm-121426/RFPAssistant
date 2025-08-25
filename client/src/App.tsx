import { useState } from 'react'
import FileUpload from './components/FileUpload'
import DocumentViewer from './components/DocumentViewer'
import QuestionDownloader from './components/QuestionDownloader'
import CustomerClarificationDownloader from './components/CustomerClarificationDownloader'
import CustomerInsightsGenerator from './components/CustomerInsightsGenerator'
import ChatInterface from './components/ChatInterface'
import { MessageCircle, FileText, Brain, Upload } from 'lucide-react'
import { Document, Message } from './types'

function App() {
  const [currentDocument, setCurrentDocument] = useState<Document | null>(null)
  const [conversation, setConversation] = useState<Message[]>([])
  const [activeTab, setActiveTab] = useState<'upload' | 'content' | 'generated' | 'chat'>('upload')
  const [isDownloadingVendorQuestions, setIsDownloadingVendorQuestions] = useState(false)
  const [isDownloadingCustomerClarification, setIsDownloadingCustomerClarification] = useState(false)
  const [isGeneratingInsights, setIsGeneratingInsights] = useState(false)
  const [customerInsights, setCustomerInsights] = useState<string>('')

  const hasMeaningfulContent = (document: Document) => {
    return document.text && document.text.trim().length > 0 && 
           document.text !== 'Document uploaded successfully. Please wait for processing...'
  }

  const handleDocumentUpload = (document: Document) => {
    setCurrentDocument(document)
    setConversation([])
    setCustomerInsights('')
    setActiveTab('content') // Switch to content tab when document is uploaded
  }

  const handleDownloadQuestions = async (questionCount: number) => {
    if (!currentDocument || !hasMeaningfulContent(currentDocument)) {
      alert('Please wait for the document to be fully processed before downloading questions.')
      return
    }

    setIsDownloadingVendorQuestions(true)
    try {
      const response = await fetch('/api/download-questions', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          documentText: currentDocument.text,
          questionCount: questionCount,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        const blob = new Blob([data.questions], { type: 'text/plain' })
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `Vendor_Evaluation_Questions_${questionCount}_${new Date().toISOString().split('T')[0]}.txt`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
      }
    } catch (error) {
      console.error('Error downloading questions:', error)
    } finally {
      setIsDownloadingVendorQuestions(false)
    }
  }

  const handleDownloadCustomerClarification = async (questionCount: number) => {
    if (!currentDocument || !hasMeaningfulContent(currentDocument)) {
      alert('Please wait for the document to be fully processed before downloading clarification questions.')
      return
    }

    setIsDownloadingCustomerClarification(true)
    try {
      const response = await fetch('/api/download-customer-clarification', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          documentText: currentDocument.text,
          questionCount: questionCount,
        }),
      })

      if (response.ok) {
        const data = await response.json()
        const blob = new Blob([data.questions], { type: 'text/plain' })
        const url = window.URL.createObjectURL(blob)
        const a = document.createElement('a')
        a.href = url
        a.download = `Customer_Clarification_Questions_${questionCount}_${new Date().toISOString().split('T')[0]}.txt`
        document.body.appendChild(a)
        a.click()
        window.URL.revokeObjectURL(url)
        document.body.removeChild(a)
      }
    } catch (error) {
      console.error('Error downloading customer clarification questions:', error)
    } finally {
      setIsDownloadingCustomerClarification(false)
    }
  }

  const handleGenerateCustomerInsights = async () => {
    if (!currentDocument || !hasMeaningfulContent(currentDocument)) {
      alert('Please wait for the document to be fully processed before generating customer insights.')
      return
    }

    setIsGeneratingInsights(true)
    try {
      const response = await fetch('/api/generate-customer-insights', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
      })

      if (response.ok) {
        const data = await response.json()
        setCustomerInsights(data.insights)
      }
    } catch (error) {
      console.error('Error generating customer insights:', error)
    } finally {
      setIsGeneratingInsights(false)
    }
  }

  // Determine which tabs should be enabled
  const hasDocument = !!currentDocument
  const hasContent = hasDocument && hasMeaningfulContent(currentDocument)

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 to-blue-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center">
              <div className="bg-blue-600 p-2 rounded-lg mr-3">
                <Brain className="h-6 w-6 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-900">AI-Powered RFP Evaluator</h1>
            </div>
            
            {hasContent && (
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => setActiveTab('chat')}
                  className="p-2 bg-blue-100 text-blue-600 hover:bg-blue-200 hover:text-blue-700 rounded-lg transition-all duration-200 shadow-sm hover:shadow-md"
                  title="Open AI Chat"
                >
                  <MessageCircle className="h-5 w-5" />
                </button>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Main Navigation Tabs */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-6">
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('upload')}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                activeTab === 'upload'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center">
                <div className={`p-2 rounded-lg mr-2 transition-all duration-200 ${
                  activeTab === 'upload' 
                    ? 'bg-blue-100 text-blue-600' 
                    : 'bg-gray-100 text-gray-500 hover:bg-gray-200'
                }`}>
                  <Upload className="h-4 w-4" />
                </div>
                Document Upload
              </div>
            </button>
            
            <button
              onClick={() => setActiveTab('content')}
              disabled={!hasDocument}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                activeTab === 'content'
                  ? 'border-blue-500 text-blue-600'
                  : hasDocument
                  ? 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  : 'border-transparent text-gray-400 cursor-not-allowed'
              }`}
            >
              <div className="flex items-center">
                <div className={`p-2 rounded-lg mr-2 transition-all duration-200 ${
                  activeTab === 'content' 
                    ? 'bg-blue-100 text-blue-600' 
                    : hasDocument 
                      ? 'bg-gray-100 text-gray-500 hover:bg-gray-200' 
                      : 'bg-gray-100 text-gray-400'
                }`}>
                  <FileText className="h-4 w-4" />
                </div>
                Document Content
              </div>
            </button>
            
            <button
              onClick={() => setActiveTab('generated')}
              disabled={!hasContent}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                activeTab === 'generated'
                  ? 'border-blue-500 text-blue-600'
                  : hasContent
                  ? 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  : 'border-transparent text-gray-400 cursor-not-allowed'
              }`}
            >
              <div className="flex items-center">
                <div className={`p-2 rounded-lg mr-2 transition-all duration-200 ${
                  activeTab === 'generated' 
                    ? 'bg-blue-100 text-blue-600' 
                    : hasContent 
                      ? 'bg-gray-100 text-gray-500 hover:bg-gray-200' 
                      : 'bg-gray-100 text-gray-400'
                }`}>
                  <Brain className="h-4 w-4" />
                </div>
                AI Generated Content
              </div>
            </button>
            
            <button
              onClick={() => setActiveTab('chat')}
              disabled={!hasContent}
              className={`py-2 px-1 border-b-2 font-medium text-sm transition-colors duration-200 ${
                activeTab === 'chat'
                  ? 'border-blue-500 text-blue-600'
                  : hasContent
                  ? 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
                  : 'border-transparent text-gray-400 cursor-not-allowed'
              }`}
            >
              <div className="flex items-center">
                <div className={`p-2 rounded-lg mr-2 transition-all duration-200 ${
                  activeTab === 'chat' 
                    ? 'bg-blue-100 text-blue-600' 
                    : hasContent 
                      ? 'bg-gray-100 text-gray-500 hover:bg-gray-200' 
                      : 'bg-gray-100 text-gray-400'
                }`}>
                  <MessageCircle className="h-4 w-4" />
                </div>
                AI Chat Interface
              </div>
            </button>
          </nav>
        </div>
      </div>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Document Upload Tab */}
        {activeTab === 'upload' && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">Upload Your RFP Document</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Start by uploading your RFP document. We'll extract the content and prepare it for AI-powered analysis.
              </p>
            </div>
            <FileUpload onDocumentUpload={handleDocumentUpload} />
          </div>
        )}

        {/* Document Content Tab */}
        {activeTab === 'content' && hasDocument && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <h2 className="text-3xl font-bold text-gray-900">Document Content</h2>
            </div>
            <DocumentViewer document={currentDocument} />
          </div>
        )}

        {/* AI Generated Content Tab */}
        {activeTab === 'generated' && hasContent && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">AI-Powered RFP Analysis</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Generate comprehensive questions, customer insights, and clarification questions powered by AI analysis of your RFP document.
              </p>
            </div>
            
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <QuestionDownloader
                onDownload={handleDownloadQuestions}
                isDownloading={isDownloadingVendorQuestions}
              />
              <CustomerClarificationDownloader
                onDownload={handleDownloadCustomerClarification}
                isDownloading={isDownloadingCustomerClarification}
              />
            </div>
            
            <div className="mt-8">
              <CustomerInsightsGenerator
                onGenerate={handleGenerateCustomerInsights}
                isGenerating={isGeneratingInsights}
                insights={customerInsights}
              />
            </div>
          </div>
        )}

        {/* AI Chat Interface Tab */}
        {activeTab === 'chat' && hasContent && (
          <div className="space-y-6">
            <div className="text-center">
              <h2 className="text-3xl font-bold text-gray-900 mb-4">AI Chat Interface</h2>
              <p className="text-lg text-gray-600 max-w-3xl mx-auto">
                Chat with our AI assistant about your RFP document. Get instant answers, clarifications, and insights.
              </p>
            </div>
            <ChatInterface
              conversation={conversation}
              onNewMessage={(message) => setConversation(prev => [...prev, message])}
              documentId={currentDocument?.id}
              isProcessing={false}
            />
          </div>
        )}

        {/* Empty State for Disabled Tabs */}
        {((activeTab === 'content' && !hasDocument) || 
          (activeTab === 'generated' && !hasContent) || 
          (activeTab === 'chat' && !hasContent)) && (
          <div className="text-center py-12">
            <div className="mx-auto w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mb-4">
              <FileText className="h-12 w-12 text-gray-400" />
            </div>
            <h3 className="text-lg font-medium text-gray-900 mb-2">
              {activeTab === 'content' && !hasDocument && 'No Document Uploaded'}
              {activeTab === 'generated' && !hasContent && 'Document Not Ready'}
              {activeTab === 'chat' && !hasContent && 'Document Not Ready'}
            </h3>
            <p className="text-gray-500 mb-4">
              {activeTab === 'content' && !hasDocument && 'Please upload a document first to view its content.'}
              {activeTab === 'generated' && !hasContent && 'Please wait for the document to be fully processed before generating AI content.'}
              {activeTab === 'chat' && !hasContent && 'Please wait for the document to be fully processed before starting a chat.'}
            </p>
            <button
              onClick={() => setActiveTab('upload')}
              className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-colors duration-200"
            >
              Upload Document
            </button>
          </div>
        )}
      </main>
    </div>
  )
}

export default App
