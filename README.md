# RFP Evaluator

An AI-powered web application for analyzing Request for Proposals (RFPs) and generating intelligent questions to evaluate vendor responses.

## 🚀 Features

- **Document Upload**: Drag & drop .docx file upload with real-time processing
- **AI-Powered Analysis**: Uses OpenAI GPT to analyze document content
- **Intelligent Question Generation**: Automatically generates contextual questions based on document content
- **Question Download**: Download AI-generated questions as text files (1-20 questions)
- **Customer Clarification Questions**: Generate questions to ask customers about unclear RFP areas
- **Interactive Chat**: Natural conversation interface for follow-up questions
- **Document Viewer**: Preview and analyze extracted text content
- **Modern UI**: Clean, professional interface built with React and Tailwind CSS

## 🛠️ Tech Stack

### Frontend
- React 18 with TypeScript
- Vite for fast development
- Tailwind CSS for styling
- Lucide React for icons

### Backend
- Node.js with Express
- Mammoth.js for .docx text extraction
- OpenAI API integration
- Multer for file uploads

## 📋 Prerequisites

- Node.js 16+ 
- npm or yarn
- OpenAI API key

## 🚀 Quick Start

### 1. Clone and Install Dependencies

```bash
# Install root dependencies
npm run install-all

# Or install manually:
npm install
cd server && npm install
cd ../client && npm install
```

### 2. Environment Setup

Create a `.env` file in the server directory:

```bash
cd server
cp ../env.example .env
```

Edit `.env` and add your OpenAI API key:

```env
OPENAI_API_KEY=your_actual_openai_api_key_here
PORT=5000
```

### 3. Start Development Servers

```bash
# Start both frontend and backend
npm run dev

# Or start separately:
npm run server    # Backend on port 5000
npm run client    # Frontend on port 3000
```

### 4. Open Application

Navigate to [http://localhost:3000](http://localhost:3000) in your browser.

## 📖 Usage

### Demo Flow

1. **Upload Document**: Drag & drop a .docx RFP document
2. **AI Analysis**: The system processes and extracts text content
3. **Generate Questions**: Click "Generate AI Question" to get contextual questions
4. **Download Questions**: Use the download feature to get 1-20 questions as a text file
5. **Customer Clarification**: Generate questions to ask customers about unclear RFP areas
6. **Interactive Chat**: Ask follow-up questions or request clarification
7. **Document Review**: Toggle between preview and full text view

### Question Download Features

- **Quick Download**: One-click download of 10 or 20 questions
- **Custom Count**: Use the slider to select 1-20 questions
- **Formatted Output**: Questions are numbered and include document metadata
- **Text File Format**: Easy to share, print, or import into other tools

### Customer Clarification Features

- **Identify Ambiguities**: AI detects unclear or missing information in RFPs
- **Professional Questions**: Generate questions to send to customers for clarification
- **Improve RFP Quality**: Use responses to enhance evaluation criteria
- **Download & Share**: Get formatted text files ready for customer communication

### Sample Documents

Prepare realistic RFP documents for testing:
- IT Services RFP (5-10 pages)
- Marketing Agency RFP (3-5 pages)  
- Software Development RFP (8-12 pages)

## 🔧 API Endpoints

- `POST /upload` - Upload and process .docx document
- `POST /generate-question` - Generate single AI-powered question
- `POST /generate-questions-download` - Generate and download multiple questions (1-20)
- `POST /generate-customer-clarification-download` - Generate customer clarification questions (1-20)
- `POST /chat` - Continue conversation with AI
- `GET /document` - Retrieve current document
- `GET /conversation` - Get conversation history

## 🎯 Demo Script

**Setup (30 seconds)**
> "Today I'll show you an AI-powered RFP reviewer that can instantly analyze proposals and ask intelligent questions"

**Document Upload (1 minute)**
> Upload sample RFP document
> Show real-time processing: "Analyzing 15-page RFP document..."
> Display extracted text preview

**AI Question Generation (2 minutes)**
> AI generates first contextual question
> Show how question relates to specific document content
> Demonstrate question download feature with customizable counts
> Show downloaded text file with formatted questions
> Generate customer clarification questions to improve RFP quality

**Value Proposition (30 seconds)**
> "Instead of spending hours preparing questions, get intelligent probes in seconds"
> "Download up to 20 questions for team review and stakeholder sharing"
> "Identify unclear areas in RFPs and get customer clarification questions"
> "Ensures no critical requirements are overlooked"

## 📁 Project Structure

```
rfp-evaluator/
├── client/                 # React frontend
│   ├── src/
│   │   ├── components/    # React components
│   │   │   ├── FileUpload.tsx
│   │   │   ├── DocumentViewer.tsx
│   │   │   ├── ChatInterface.tsx
│   │   │   ├── QuestionDownloader.tsx
│   │   │   └── CustomerClarificationDownloader.tsx
│   │   ├── types.ts       # TypeScript definitions
│   │   ├── App.tsx        # Main application
│   │   └── main.tsx       # Entry point
│   ├── package.json
│   └── vite.config.ts
├── server/                 # Node.js backend
│   ├── index.js           # Express server
│   ├── package.json
│   └── uploads/           # Temporary file storage
├── package.json            # Root package.json
├── env.example            # Environment variables template
└── README.md
```

## 🚀 Deployment

### Frontend (Vercel)
```bash
cd client
npm run build
# Deploy dist/ folder to Vercel
```

### Backend (Railway/Render)
```bash
cd server
# Deploy to Railway or Render
# Set environment variables
# Ensure uploads/ directory is writable
```

## 🔒 Security Notes

- File uploads are validated for .docx format only
- Maximum file size: 10MB
- Uploaded files are processed and immediately deleted
- OpenAI API key should be kept secure
- Question generation is limited to 20 questions maximum

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Test thoroughly
5. Submit a pull request

## 📄 License

MIT License - see LICENSE file for details

## 🆘 Support

For issues or questions:
1. Check the README
2. Review error logs
3. Ensure environment variables are set correctly
4. Verify OpenAI API key is valid and has credits

## 🎉 Success Metrics

- Document processing works reliably
- Generated questions are relevant and specific  
- Question download feature works smoothly
- Chat flow feels natural
- Overall demo runs smoothly in <5 minutes
