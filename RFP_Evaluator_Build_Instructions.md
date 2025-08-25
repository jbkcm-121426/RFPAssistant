# RFP Evaluator - Complete Build Instructions

## Project Overview
AI-powered RFP Evaluator application with a clean, organized UI that processes documents and generates AI-powered insights.

## Core Features
1. **Document Upload & Processing** - Handle .docx files with text extraction
2. **AI-Generated Content** - Vendor evaluation questions and customer clarification questions
3. **Customer Insights** - Market-based analysis with 3 structured paragraphs
4. **AI Chat Interface** - Interactive chat with document context
5. **Download Options** - Multiple formats (text, Word documents)

## Technical Architecture

### Frontend (React + TypeScript + Vite)
- **Port**: 3000
- **Framework**: React 18+ with functional components
- **Build Tool**: Vite
- **Styling**: Tailwind CSS
- **State Management**: React hooks (useState, useCallback)
- **Icons**: Lucide React

### Backend (Node.js + Express)
- **Port**: 5000
- **Framework**: Express.js
- **File Processing**: Multer for uploads, Mammoth for .docx parsing
- **AI Integration**: OpenAI API
- **API Prefix**: All endpoints use `/api` prefix

## UI Structure & Design Requirements

### 4-Tab Navigation System
1. **Document Upload** - File upload interface
2. **Document Content** - Document viewer and metadata
3. **AI Generated Content** - Vendor evaluation and customer clarification questions
4. **AI Chat Interface** - Interactive chat system

### Tab Behavior
- Tabs are enabled/disabled based on context
- Document Upload: Always enabled
- Document Content: Enabled after document upload
- AI Generated Content: Enabled after document processing
- AI Chat Interface: Enabled after document processing

### Color Scheme
- **Vendor Evaluation Questions**: `#408df6` (blue)
- **Customer Insights**: `#05b89e` (teal)
- **General UI**: Modern gradients and clean design

## Component Specifications

### FileUpload Component
- Drag & drop interface
- Upload states: idle, uploading, success, error
- File type validation (.docx)
- Upload progress indicators
- Upload tips and guidance

### DocumentViewer Component
- Document metadata display
- Content preview with AI ready status
- File information cards
- Null safety for document.text

### QuestionDownloader Component
- Vendor evaluation questions
- Custom count slider (1-20 questions)
- Quick download buttons
- Blue color scheme (#408df6)
- Uniform layout with customer clarification

### CustomerClarificationDownloader Component
- Customer clarification questions
- Custom count slider (1-20 questions)
- Quick download buttons
- Green color scheme
- Uniform layout with vendor questions

### CustomerInsightsGenerator Component
- Market trends analysis (10 sentences)
- Customer segments analysis (10 sentences)
- Strategic insights (10 sentences)
- Scrollable display (3 paragraphs)
- Download options: text and MS Word
- Teal color scheme (#05b89e)

### ChatInterface Component
- Document context integration
- Message history management
- AI response generation
- Clean chat UI

## API Endpoints

### Required Server Routes
```
POST /api/upload - Document upload
POST /api/generate-questions - Generate vendor questions
POST /api/generate-customer-clarification - Generate customer questions
POST /api/generate-customer-insights - Generate market insights
POST /api/download-questions - Download vendor questions
POST /api/download-customer-clarification - Download customer questions
POST /api/chat - AI chat responses
```

### Response Format
- All endpoints return JSON
- File downloads use appropriate headers
- Error handling with status codes
- Success responses with data payloads

## State Management Requirements

### App.tsx State Variables
```typescript
const [showChat, setShowChat] = useState(false);
const [activeTab, setActiveTab] = useState(0);
const [document, setDocument] = useState<Document | null>(null);
const [isGeneratingQuestion, setIsGeneratingQuestion] = useState(false);
const [isDownloadingVendorQuestions, setIsDownloadingVendorQuestions] = useState(false);
const [isDownloadingCustomerClarification, setIsDownloadingCustomerClarification] = useState(false);
const [isGeneratingInsights, setIsGeneratingInsights] = useState(false);
const [customerInsights, setCustomerInsights] = useState<string>('');
const [conversation, setConversation] = useState<Message[]>([]);
```

### Loading States
- Separate loading states for each component
- Loading animations for user feedback
- State reset after operations complete

## File Structure
```
client/
├── src/
│   ├── components/
│   │   ├── FileUpload.tsx
│   │   ├── DocumentViewer.tsx
│   │   ├── QuestionDownloader.tsx
│   │   ├── CustomerClarificationDownloader.tsx
│   │   ├── CustomerInsightsGenerator.tsx
│   │   └── ChatInterface.tsx
│   ├── types.ts
│   ├── App.tsx
│   └── index.css
├── vite.config.ts
├── tsconfig.json
├── tailwind.config.js
└── package.json

server/
├── index.js
├── package.json
└── .env
```

## Configuration Files

### Vite Config
```typescript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    proxy: {
      '/api': 'http://localhost:5000'
    }
  }
});
```

### Tailwind Config
```javascript
module.exports = {
  content: ["./src/**/*.{js,jsx,ts,tsx}"],
  theme: { extend: {} },
  plugins: []
};
```

## Environment Variables
```env
OPENAI_API_KEY=your_openai_api_key_here
PORT=5000
```

## Build & Run Commands

### Development
```bash
# Terminal 1 - Start server
cd server
npm install
node index.js

# Terminal 2 - Start client
cd client
npm install
npm run dev
```

### Production Build
```bash
cd client
npm run build
```

## Key Implementation Details

### Document Processing
- Use mammoth.js for .docx text extraction
- Store document metadata (filename, size, upload time)
- Generate unique document IDs
- Handle file size limits and validation

### AI Content Generation
- Vendor questions: Technical and evaluation focused
- Customer clarification: RFP completeness and clarity
- Customer insights: Market analysis with structured format
- Use OpenAI API with appropriate prompts

### UI/UX Principles
- Clean, modern design with gradients
- Responsive layout for different screen sizes
- Loading states and visual feedback
- Consistent spacing and typography
- Icon integration with background colors
- Smooth transitions and animations

### Error Handling
- Try-catch blocks for all async operations
- User-friendly error messages
- Graceful fallbacks for missing data
- Network error handling

## Common Issues & Solutions

### Port Conflicts
- Check ports 3000, 3001, 5000 before starting
- Use `netstat -ano | findstr :PORT` to check
- Terminate processes with `taskkill /PID PID_NUMBER`

### API 404 Errors
- Ensure server is running on port 5000
- Verify all endpoints have `/api` prefix
- Check Vite proxy configuration
- Confirm server startup messages

### Build Errors
- Verify all dependencies are installed
- Check TypeScript configuration
- Ensure proper import paths
- Validate component prop interfaces

### Runtime Errors
- Add null checks for document.text
- Implement proper error boundaries
- Handle undefined states gracefully
- Validate API responses

## Testing Checklist
- [ ] Document upload (.docx files)
- [ ] Text extraction and display
- [ ] Tab navigation and state management
- [ ] AI content generation
- [ ] Download functionality
- [ ] Chat interface
- [ ] Loading states and animations
- [ ] Error handling
- [ ] Responsive design
- [ ] Cross-browser compatibility

## Future Enhancements
- Document anonymization feature
- Advanced AI analysis options
- Export to multiple formats
- User authentication
- Document versioning
- Collaborative features
- Advanced search and filtering
- Analytics dashboard
