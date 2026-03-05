# Rayeva AI Systems

AI-powered sustainability platform for automated B2B proposal generation, environmental impact analysis, and business decision support.

This project was developed as part of the Rayeva AI Systems Assignment to demonstrate practical integration of AI models with real-world business logic for sustainable commerce.

The system generates structured business proposals, estimates environmental impact metrics, and provides analytics through an interactive dashboard.

--------------------------------------------------

PROJECT OVERVIEW

Businesses working with sustainable products often face challenges such as:

• Manually creating B2B procurement proposals  
• Estimating environmental impact  
• Evaluating ROI and sustainability metrics  
• Managing proposal data efficiently  

This platform solves these problems using AI-powered automation combined with structured business logic.

Key capabilities include:

• AI-generated B2B procurement proposals  
• Automated environmental impact reporting  
• Sustainability metrics estimation  
• KPI and revenue growth forecasting  
• Dashboard analytics and visualization  
• Proposal history management  
• AI-based proposal comparison  

--------------------------------------------------

MODULES IMPLEMENTED

MODULE 2: AI B2B PROPOSAL GENERATOR

This module automatically generates structured business proposals based on company requirements and budget constraints.

Features:

• Product recommendations  
• Budget allocation within limits  
• Cost breakdown estimation  
• Sustainability positioning summary  
• Structured JSON output for backend processing  

The generated proposal includes sections such as:

• Executive Summary  
• Problem Statement  
• Proposed Solution  
• Implementation Plan  
• Budget Breakdown  
• Expected Outcomes  
• Conclusion  

--------------------------------------------------

MODULE 3: AI IMPACT REPORTING GENERATOR

This module calculates the environmental and business impact of generated proposals.

Features:

• Plastic saved estimation  
• Carbon avoided calculation  
• Local sourcing impact summary  
• AI-generated sustainability statement  
• KPI forecasting  
• Revenue growth projection  
• Risk assessment analysis  

Impact reports are stored in the database and visualized using charts.

--------------------------------------------------

SYSTEM ARCHITECTURE

The platform follows a full-stack architecture separating frontend, backend, business logic, and AI services.

Frontend (React + Vite)

        |
        | REST API
        ↓

Backend (Node.js + Express)

        |
        ├── Controllers
        ├── Routes
        ├── Services
        │      ├── AI Services
        │      └── Business Logic
        │
        ├── MongoDB Database
        │
        └── External AI Models
               ├── OpenAI (proposal generation)
               └── Groq LLaMA (impact analysis)

Architecture Principles:

• Clear separation between AI logic and business logic  
• Structured JSON outputs from AI models  
• Database-backed application state  
• Environment-based configuration  
• Modular service architecture  

--------------------------------------------------

PROJECT STRUCTURE

rayeva-ai-system

│  
├── client (React frontend)  
│    ├── src  
│    │    ├── components  
│    │    ├── pages  
│    │    ├── api  
│    │    └── styles  
│  
├── server (Node backend)  
│    ├── controllers  
│    ├── routes  
│    ├── services  
│    ├── models  
│    ├── middleware  
│    └── config  
│  
├── .env.example  
├── .gitignore  
├── package.json  
└── README.md  

--------------------------------------------------

AI PROMPT DESIGN

The system uses structured prompts to ensure consistent AI outputs that integrate with backend business logic.

PROPOSAL GENERATOR PROMPT

The proposal generator receives contextual information about the client.

Input Parameters:

• Company name  
• Industry  
• Budget  
• Timeline  
• Business problem  

Example Output Format:

{
  "proposal_summary": "",
  "items": [
    {
      "product_id": "",
      "product_name": "",
      "unit_price": 0,
      "quantity": 0,
      "line_total": 0
    }
  ],
  "estimated_total": 0
}

Prompt Constraints:

• Output must be valid JSON  
• No fabricated products  
• Total cost must stay within provided budget  
• Structured output compatible with backend validation  

--------------------------------------------------

IMPACT ANALYSIS PROMPT

This module combines logic-based calculations with AI-generated insights.

Inputs:

• Estimated plastic saved  
• Estimated carbon avoided  
• Proposal data  

Expected Output:

{
  "projectedROI": 0,
  "keyKPIs": [],
  "revenueGrowthEstimate": {},
  "riskAssessment": {},
  "longTermImpact": {},
  "impactStatement": ""
}

AI Responsibilities:

• Analyze environmental impact  
• Generate business insights  
• Provide sustainability narrative  
• Forecast potential growth  

--------------------------------------------------

TECH STACK

Frontend

• React  
• Vite  
• Recharts (data visualization)  
• Framer Motion (animations)  

Backend

• Node.js  
• Express.js  
• MongoDB  
• Mongoose  

AI Integration

• OpenAI GPT (proposal generation)  
• Groq LLaMA (impact analysis)  

--------------------------------------------------

KEY FEATURES

• AI-powered proposal generation  
• Environmental impact reporting  
• Sustainability analytics dashboard  
• KPI visualization and revenue projections  
• Risk analysis for business proposals  
• Proposal history management  
• Edit and delete proposal functionality  
• PDF report generation  
• AI proposal comparison  

--------------------------------------------------

INSTALLATION

Clone Repository

git clone https://github.com/your-repo/rayeva-ai-system

Install Backend Dependencies

cd server  
npm install  

Install Frontend Dependencies

cd ../client  
npm install  

--------------------------------------------------

RUNNING THE APPLICATION

Start Backend Server

cd server  
npm run dev  

Start Frontend

cd client  
npm run dev  

Frontend runs on:

http://localhost:5173

Backend runs on:

http://localhost:5000

--------------------------------------------------

ENVIRONMENT SETUP

Create a `.env` file using `.env.example`.

Example:

MONGO_URI=mongodb://localhost:27017/rayeva_ai  
OPENAI_API_KEY=your_openai_key  
GROQ_API_KEY=your_groq_key  
JWT_SECRET=your_secret_key  
PORT=5000  

--------------------------------------------------

FUTURE IMPROVEMENTS

• AI Auto Category & Tag Generator  
• AI WhatsApp Customer Support Bot  
• Advanced sustainability analytics  
• Multi-user collaboration  

--------------------------------------------------

DEMO

The demo demonstrates:

1. AI proposal generation  
2. Impact analysis reports  
3. Dashboard analytics  
4. Proposal history management  
5. AI comparison functionality