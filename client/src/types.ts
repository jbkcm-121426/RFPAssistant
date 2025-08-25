export interface Document {
  id: number
  filename: string
  text: string
  uploadTime: string
  textLength: number
}

export interface Message {
  id: string
  role: 'user' | 'assistant'
  content: string
  timestamp: string
}

export interface UploadResponse {
  success: boolean
  message: string
  document: {
    filename: string
    textLength: number
    uploadTime: string
  }
}

export interface ChatResponse {
  success: boolean
  response: string
  conversationHistory: Message[]
}

export interface QuestionResponse {
  success: boolean
  question: string
  conversationHistory: Message[]
}
