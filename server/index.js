const express = require('express');
const multer = require('multer');
const mammoth = require('mammoth');
const OpenAI = require('openai');
const cors = require('cors');
const path = require('path');
const fs = require('fs');
require('dotenv').config();

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors());
app.use(express.json());

// Initialize OpenAI
const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

// Configure multer for file uploads
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    const uploadDir = path.join(__dirname, 'uploads');
    if (!fs.existsSync(uploadDir)) {
      fs.mkdirSync(uploadDir, { recursive: true });
    }
    cb(null, uploadDir);
  },
  filename: (req, file, cb) => {
    cb(null, Date.now() + '-' + file.originalname);
  }
});

const upload = multer({ 
  storage: storage,
  fileFilter: (req, file, cb) => {
    if (file.mimetype === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      cb(null, true);
    } else {
      cb(new Error('Only .docx files are allowed'), false);
    }
  }
});

// Store document content in memory (for demo purposes)
let currentDocument = null;
let conversationHistory = [];

// Generate AI prompt for question generation
const generatePrompt = (documentText, questionCount = 1) => `
You are an experienced procurement manager reviewing a vendor's RFP response.

Document content:
${documentText}

Your task:
1. Identify key requirements or claims from this document
2. Generate ${questionCount} specific, challenging questions that test the vendor's understanding
3. Keep questions professional but probing
4. Focus on concrete details, not generalities
5. Number each question (1, 2, 3, etc.)
6. Make each question unique and relevant to different aspects of the document

Generate ${questionCount} questions now:
`;

// Generate clarification questions for customer about RFP
const generateCustomerClarificationPrompt = (documentText, questionCount = 1) => `
You are an experienced procurement manager reviewing an RFP document that needs clarification from the customer.

Document content:
${documentText}

Your task:
1. Identify unclear, ambiguous, or missing information in this RFP
2. Generate ${questionCount} specific clarification questions to ask the customer
3. Focus on areas that would impact vendor evaluation or proposal quality
4. Ask about missing technical specifications, timelines, budget constraints, or evaluation criteria
5. Number each question (1, 2, 3, etc.)
6. Make questions professional and specific to help improve the RFP quality

Generate ${questionCount} clarification questions now:
`;

// Generate customer insights based on market data
const generateCustomerInsightsPrompt = (documentText) => `
You are a senior market analyst and customer insights expert reviewing an RFP document.

Document content:
${documentText}

Your task:
Generate comprehensive customer insights and market analysis based on the latest market data and trends. Focus on providing strategic intelligence that would help in RFP evaluation and customer understanding.

Requirements:
1. Generate exactly 30 lines of content total
2. Organize into exactly 3 well-structured paragraphs
3. Each paragraph should contain exactly 10 sentences
4. Follow this specific structure:

PARAGRAPH 1 - MARKET TRENDS (10 sentences):
Focus on latest industry developments and customer behavior patterns. Include current market dynamics, technological advancements, industry shifts, and emerging trends that impact the RFP requirements.

PARAGRAPH 2 - CUSTOMER SEGMENTS (10 sentences):
Provide detailed analysis of target customer demographics and preferences. Include customer behavior patterns, market segmentation, purchasing behaviors, and customer needs analysis relevant to the RFP.

PARAGRAPH 3 - STRATEGIC INSIGHTS (10 sentences):
Deliver actionable recommendations for RFP positioning and strategy. Include strategic opportunities, competitive advantages, market positioning insights, and specific recommendations for RFP success.

Generate the customer insights now following the exact structure above with exactly 10 sentences per paragraph:
`;

// Generate multiple questions for download
const generateMultipleQuestions = async (documentText, questionCount) => {
  const prompt = generatePrompt(documentText, questionCount);
  
  const completion = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      { role: "system", content: "You are an expert procurement manager." },
      { role: "user", content: prompt }
    ],
    max_tokens: 800,
    temperature: 0.7
  });

  return completion.choices[0].message.content;
};

// Generate customer clarification questions
const generateCustomerClarificationQuestions = async (documentText, questionCount) => {
  const prompt = generateCustomerClarificationPrompt(documentText, questionCount);
  
  const completion = await openai.chat.completions.create({
    model: "gpt-3.5-turbo",
    messages: [
      { role: "system", content: "You are an expert procurement manager who needs clarification on RFP documents." },
      { role: "user", content: prompt }
    ],
    max_tokens: 800,
    temperature: 0.7
  });

  return completion.choices[0].message.content;
};

// Routes
app.post('/api/upload', upload.single('document'), async (req, res) => {
  try {
    if (!req.file) {
      return res.status(400).json({ error: 'No file uploaded' });
    }

    // Extract text from docx
    const result = await mammoth.extractRawText({ path: req.file.path });
    const documentText = result.value;

    // Store document content
    const documentId = Date.now().toString();
    currentDocument = {
      id: documentId,
      text: documentText,
      filename: req.file.originalname,
      uploadTime: new Date().toISOString()
    };

    // Clean up uploaded file
    fs.unlinkSync(req.file.path);

    // Reset conversation
    conversationHistory = [];

    res.json({
      success: true,
      message: 'Document processed successfully',
      text: documentText,
      id: documentId,
      document: {
        id: documentId,
        filename: currentDocument.filename,
        text: documentText,
        textLength: documentText.length,
        uploadTime: currentDocument.uploadTime
      }
    });

  } catch (error) {
    console.error('Error processing document:', error);
    res.status(500).json({ error: 'Error processing document' });
  }
});

app.post('/api/generate-question', async (req, res) => {
  try {
    if (!currentDocument) {
      return res.status(400).json({ error: 'No document uploaded' });
    }

    const prompt = generatePrompt(currentDocument.text);
    
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are an expert procurement manager." },
        { role: "user", content: prompt }
      ],
      max_tokens: 200,
      temperature: 0.7
    });

    const question = completion.choices[0].message.content;
    
    // Add to conversation history
    conversationHistory.push({
      role: 'assistant',
      content: question,
      timestamp: new Date().toISOString()
    });

    res.json({
      success: true,
      question: question,
      conversationHistory: conversationHistory
    });

  } catch (error) {
    console.error('Error generating question:', error);
    res.status(500).json({ error: 'Error generating question' });
  }
});

app.post('/api/chat', async (req, res) => {
  try {
    const { message } = req.body;
    
    if (!currentDocument) {
      return res.status(400).json({ error: 'No document uploaded' });
    }

    // Add user message to history
    conversationHistory.push({
      role: 'user',
      content: message,
      timestamp: new Date().toISOString()
    });

    // Create context for AI
    const context = `
Document content:
${currentDocument.text}

Conversation history:
${conversationHistory.map(msg => `${msg.role}: ${msg.content}`).join('\n')}

Please provide a helpful response based on the document content and conversation context. Be professional and insightful.
`;

    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are an expert procurement manager reviewing an RFP response." },
        { role: "user", content: context }
      ],
      max_tokens: 300,
      temperature: 0.7
    });

    const response = completion.choices[0].message.content;
    
    // Add AI response to history
    conversationHistory.push({
      role: 'assistant',
      content: response,
      timestamp: new Date().toISOString()
    });

    res.json({
      success: true,
      response: response,
      conversationHistory: conversationHistory
    });

  } catch (error) {
    console.error('Error in chat:', error);
    res.status(500).json({ error: 'Error processing chat message' });
  }
});

app.post('/api/generate-customer-insights', async (req, res) => {
  try {
    if (!currentDocument) {
      return res.status(400).json({ error: 'No document uploaded' });
    }

    const prompt = generateCustomerInsightsPrompt(currentDocument.text);
    
    const completion = await openai.chat.completions.create({
      model: "gpt-3.5-turbo",
      messages: [
        { role: "system", content: "You are an expert market analyst and customer insights specialist with deep knowledge of current market trends and customer behavior patterns." },
        { role: "user", content: prompt }
      ],
      max_tokens: 1000,
      temperature: 0.7
    });

    const insights = completion.choices[0].message.content;

    res.json({
      success: true,
      insights: insights
    });

  } catch (error) {
    console.error('Error generating customer insights:', error);
    res.status(500).json({ error: 'Error generating customer insights' });
  }
});

app.get('/api/document', (req, res) => {
  if (!currentDocument) {
    return res.status(404).json({ error: 'No document uploaded' });
  }
  
  res.json({
    success: true,
    document: currentDocument
  });
});

app.get('/api/conversation', (req, res) => {
  res.json({
    success: true,
    conversationHistory: conversationHistory
  });
});

// New endpoint for generating multiple questions and downloading
app.post('/api/generate-questions-download', async (req, res) => {
  try {
    if (!currentDocument) {
      return res.status(400).json({ error: 'No document uploaded' });
    }

    const { questionCount = 10 } = req.body;
    const finalQuestionCount = Math.min(Math.max(questionCount, 1), 20); // Limit to 1-20

    const questions = await generateMultipleQuestions(currentDocument.text, finalQuestionCount);
    
    // Create filename with timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('T')[0];
    const filename = `RFP_Questions_${timestamp}.txt`;
    
    // Create content for download
    const downloadContent = `RFP Evaluation Questions
Generated on: ${new Date().toLocaleString()}
Document: ${currentDocument.filename}
Total Questions: ${finalQuestionCount}

${questions}

---
Generated by RFP Evaluator AI
`;

    // Set headers for file download
    res.setHeader('Content-Type', 'text/plain');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    
    res.send(downloadContent);

  } catch (error) {
    console.error('Error generating questions for download:', error);
    res.status(500).json({ error: 'Error generating questions for download' });
  }
});

// New endpoint for downloading questions (frontend calls this)
app.post('/api/download-questions', async (req, res) => {
  try {
    if (!currentDocument) {
      return res.status(400).json({ error: 'No document uploaded' });
    }

    const { questionCount = 10, documentText } = req.body;
    const finalQuestionCount = Math.min(Math.max(questionCount, 1), 20); // Limit to 1-20

    const questions = await generateMultipleQuestions(documentText || currentDocument.text, finalQuestionCount);
    
    res.json({
      success: true,
      questions: questions
    });

  } catch (error) {
    console.error('Error downloading questions:', error);
    res.status(500).json({ error: 'Error downloading questions' });
  }
});

// New endpoint for generating customer clarification questions
app.post('/api/generate-customer-clarification-download', async (req, res) => {
  try {
    if (!currentDocument) {
      return res.status(400).json({ error: 'No document uploaded' });
    }

    const { questionCount = 10 } = req.body;
    const finalQuestionCount = Math.min(Math.max(questionCount, 1), 20); // Limit to 1-20

    const questions = await generateCustomerClarificationQuestions(currentDocument.text, finalQuestionCount);
    
    // Create filename with timestamp
    const timestamp = new Date().toISOString().replace(/[:.]/g, '-').split('T')[0];
    const filename = `Customer_Clarification_Questions_${timestamp}.txt`;
    
    // Create content for download
    const downloadContent = `Customer Clarification Questions for RFP
Generated on: ${new Date().toLocaleString()}
Document: ${currentDocument.filename}
Total Questions: ${finalQuestionCount}

These questions identify areas in the RFP that need clarification from the customer:

${questions}

---
Generated by RFP Evaluator AI
Note: Send these questions to the customer to improve RFP clarity and completeness
`;

    // Set headers for file download
    res.setHeader('Content-Type', 'text/plain');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    
    res.send(downloadContent);

  } catch (error) {
    console.error('Error generating customer clarification questions:', error);
    res.status(500).json({ error: 'Error generating customer clarification questions' });
  }
});

// New endpoint for downloading customer clarification questions (frontend calls this)
app.post('/api/download-customer-clarification', async (req, res) => {
  try {
    if (!currentDocument) {
      return res.status(400).json({ error: 'No document uploaded' });
    }

    const { questionCount = 10, documentText } = req.body;
    const finalQuestionCount = Math.min(Math.max(questionCount, 1), 20); // Limit to 1-20

    const questions = await generateCustomerClarificationQuestions(documentText || currentDocument.text, finalQuestionCount);
    
    res.json({
      success: true,
      questions: questions
    });

  } catch (error) {
    console.error('Error downloading customer clarification questions:', error);
    res.status(500).json({ error: 'Error downloading customer clarification questions' });
  }
});

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
