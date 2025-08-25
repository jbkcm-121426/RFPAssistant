import { useState, useCallback } from 'react'
import { Upload } from 'lucide-react'
import { Document } from '../types'

interface FileUploadProps {
  onDocumentUpload: (document: Document) => void
}

export default function FileUpload({ onDocumentUpload }: FileUploadProps) {
  const [uploadStatus, setUploadStatus] = useState<'idle' | 'uploading' | 'success' | 'error'>('idle')

  const handleFileUpload = useCallback(async (file: File) => {
    setUploadStatus('uploading')
    
    const formData = new FormData()
    formData.append('document', file)

    try {
      const response = await fetch('/api/upload', {
        method: 'POST',
        body: formData,
      })

      if (response.ok) {
        const data = await response.json()
        const document: Document = {
          id: data.id,
          filename: data.filename,
          text: data.text,
          uploadTime: data.uploadTime,
          textLength: data.textLength,
        }
        
        setUploadStatus('success')
        onDocumentUpload(document)
      } else {
        setUploadStatus('error')
      }
    } catch (error) {
      console.error('Upload error:', error)
      setUploadStatus('error')
    }
  }, [onDocumentUpload])

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault()
    const files = e.dataTransfer.files
    if (files.length > 0) {
      handleFileUpload(files[0])
    }
  }, [handleFileUpload])

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files
    if (files && files.length > 0) {
      handleFileUpload(files[0])
    }
  }

  return (
    <div className="space-y-6">
      {/* Upload Section */}
      <div className="upload-area">
        <div
          className={`border-2 border-dashed rounded-lg p-8 text-center transition-all duration-200 ${
            uploadStatus === 'uploading'
              ? 'border-blue-300 bg-blue-50'
              : uploadStatus === 'success'
              ? 'border-green-300 bg-green-50'
              : uploadStatus === 'error'
              ? 'border-red-300 bg-red-50'
              : 'border-gray-300 bg-white hover:border-blue-400 hover:bg-blue-50'
          }`}
          onDrop={handleDrop}
          onDragOver={(e) => e.preventDefault()}
        >
          <div className="space-y-4">
            <div className="mx-auto w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center">
              <Upload className="h-8 w-8 text-gray-400" />
            </div>
            
            <div>
              <h3 className="text-lg font-medium text-gray-900 mb-2">
                {uploadStatus === 'uploading' && 'Uploading...'}
                {uploadStatus === 'success' && 'Upload Successful!'}
                {uploadStatus === 'error' && 'Upload Failed'}
                {uploadStatus === 'idle' && 'Upload Your RFP Document'}
              </h3>
              
              <p className="text-gray-600">
                {uploadStatus === 'uploading' && 'Please wait while we process your document...'}
                {uploadStatus === 'success' && 'Your document has been uploaded and processed successfully!'}
                {uploadStatus === 'error' && 'There was an error uploading your document. Please try again.'}
                {uploadStatus === 'idle' && 'Drag and drop your .docx file here, or click to browse'}
              </p>
            </div>

            {uploadStatus === 'idle' && (
              <div className="space-y-3">
                <label className="btn-gradient cursor-pointer">
                  <input
                    type="file"
                    accept=".docx"
                    onChange={handleFileSelect}
                    className="hidden"
                  />
                  Choose File
                </label>
                <p className="text-sm text-gray-500">Only .docx files are supported</p>
              </div>
            )}

            {uploadStatus === 'success' && (
              <div className="flex items-center justify-center space-x-2 text-green-600">
                <div className="w-5 h-5 bg-green-100 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-green-600" fill="currentColor" viewBox="0 0 20 20">
                    <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                  </svg>
                </div>
                <span className="font-medium">Document Ready for Analysis</span>
              </div>
            )}

            {uploadStatus === 'error' && (
              <button
                onClick={() => setUploadStatus('idle')}
                className="btn-gradient"
              >
                Try Again
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Upload Status */}
      {uploadStatus === 'uploading' && (
        <div className="text-center">
          <div className="inline-flex items-center space-x-2 text-blue-600">
            <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600"></div>
            <span>Processing your document...</span>
          </div>
        </div>
      )}
    </div>
  )
}
