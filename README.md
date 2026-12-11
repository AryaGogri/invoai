# 🏦 InvoAI

### AI-Powered Financial Document Intelligence & Compliance Automation

![React](https://img.shields.io/badge/React-20232A?style=for-the-badge&logo=react)
![TypeScript](https://img.shields.io/badge/TypeScript-3178C6?style=for-the-badge&logo=typescript&logoColor=white)
![Express](https://img.shields.io/badge/Express-000000?style=for-the-badge&logo=express)
![Gemini AI](https://img.shields.io/badge/Gemini_AI-4285F4?style=for-the-badge&logo=googlegemini&logoColor=white)
![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)
![License](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)

---

## 📖 Overview

InvoAI is an AI-powered financial document intelligence prototype designed to explore automated invoice verification, document data extraction, fraud risk assessment and compliance review workflows.

It combines multimodal artificial intelligence with a deterministic rules engine to demonstrate how financial document processing can become more efficient and structured.

## 🎯 Project Objectives

- Reduce repetitive manual document processing.
- Extract structured information from financial documents.
- Identify potentially suspicious transactions.
- Support rule-based verification and approval workflows.
- Explore practical AI applications in financial technology.

## ✨ Key Features

- **Intelligent Document Extraction:** Extract relevant information from invoices and scanned documents.
- **Gemini AI Integration:** Multimodal document analysis.
- **Risk Scoring:** Evaluate potential financial document risks.
- **Rule-Based Verification:** Check documents against predefined validation rules.
- **Approval Workflows:** Support document review and escalation.
- **Fallback Engine:** Deterministic processing when AI is unavailable.
- **Analytics Dashboard:** Present document processing and risk information.

## 🛠️ Technology Stack

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Backend | Node.js, Express |
| Artificial Intelligence | Google Gemini API |
| Styling | Tailwind CSS |
| Version Control | Git, GitHub |

## 🏗️ System Architecture

```mermaid
flowchart TD
    A[Document Upload] --> B[Backend API]
    B --> C{AI Available?}
    C -->|Yes| D[Gemini Document Analysis]
    C -->|No| E[Deterministic Rules Engine]
    D --> F[Structured Document Data]
    E --> F
    F --> G[Validation and Risk Assessment]
    G --> H[Review and Approval Dashboard]
```

## 🚀 Getting Started

### Prerequisites

- Node.js and npm
- Git
- Gemini API key for AI-powered features

### 1. Clone the repository

```bash
git clone https://github.com/AryaGogri/invoai.git
cd invoai
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a local environment file using `.env.example` and configure the required API credentials.

Never commit private API keys.

### 4. Run the application

```bash
npm run dev
```

Open the local URL displayed in the terminal.

## 📚 Learning Outcomes

- Generative AI integration
- Financial document processing
- Full-stack software development
- Rule-based validation
- Risk analysis and workflow automation

## 🔮 Future Enhancements

- Advanced OCR evaluation
- Automated document processing tests
- Improved audit logging
- Additional document formats
- Cloud deployment and monitoring

## ⚠️ Disclaimer

InvoAI is an educational software prototype. It is not a certified financial compliance system and should not be used to make real financial or regulatory decisions without independent validation and human review.

## 👨‍💻 Author

**Arya Gogri**

B.Tech Information Technology  
Shah & Anchor Kutchhi Engineering College, Mumbai

[![GitHub](https://img.shields.io/badge/GitHub-181717?style=for-the-badge&logo=github)](https://github.com/AryaGogri)
[![LinkedIn](https://img.shields.io/badge/LinkedIn-0077B5?style=for-the-badge&logo=linkedin&logoColor=white)](https://www.linkedin.com/in/aryagogri/)

---

⭐ If you find this project interesting, consider starring the repository!
