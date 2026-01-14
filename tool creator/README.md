# Universal AI Document Converter

A production-ready web application that converts any input content (Text, Files, URLs) into various document formats (PDF, DOCX, PPTX, MD, HTML) using AI.

## Features

- **Multi-Input Support**: Text, URLs, PDF, DOCX, Images (OCR).
- **Multi-Output Support**: PDF, DOCX, PowerPoint (PPTX), Markdown, HTML.
- **AI-Powered**: Uses LLMs to structure and format content professionally.
- **Modern UI**: Built with React, Vite, and Tailwind CSS.
- **Scalable Backend**: Built with Python and FastAPI.

## Tech Stack

- **Frontend**: React, Vite, Tailwind CSS, Axios, Lucide React.
- **Backend**: FastAPI, Python-docx, Python-pptx, Reportlab, PDFPlumber, Beautifulsoup4.
- **AI**: OpenAI API (Stubbed for MVP).

## Setup Instructions

### Prerequisites
- Node.js (v18+)
- Python (v3.9+)

### Backend Setup

1. Navigate to the backend directory:
   ```bash
   cd backend
   ```

2. Create a virtual environment (optional but recommended):
   ```bash
   python -m venv venv
   source venv/bin/activate  # On Windows: venv\Scripts\activate
   ```

3. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```

4. Run the server:
   ```bash
   uvicorn main:app --reload
   ```
   The API will be available at `http://localhost:8000`.

### Frontend Setup

1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Run the development server:
   ```bash
   npm run dev
   ```
   The app will be available at `http://localhost:5173`.

## Usage

1. Open the frontend URL.
2. Select your input type (Text, File, or URL).
3. Provide the content.
4. Select the desired output format.
5. Click **Convert Document**.
6. Download the generated file.

## Notes

- **Tesseract OCR**: For image conversion, you need Tesseract installed on your system.
- **OpenAI API**: The current implementation uses a stub for the AI transformation to avoid API key requirements for testing. Uncomment the OpenAI integration in `backend/services/ai_transformer.py` and set your `OPENAI_API_KEY` to enable real AI features.
