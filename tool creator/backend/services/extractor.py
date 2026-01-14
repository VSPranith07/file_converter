import os
import requests
from bs4 import BeautifulSoup
import pdfplumber
import docx
import pytesseract
from PIL import Image
# import whisper # specialized loading

def extract_from_text(text: str) -> str:
    return text

def extract_from_url(url: str) -> str:
    try:
        response = requests.get(url)
        response.raise_for_status()
        soup = BeautifulSoup(response.text, 'html.parser')
        
        # Remove script and style elements
        for script in soup(["script", "style"]):
            script.decompose()
            
        text = soup.get_text()
        
        # Break into lines and remove leading and trailing space on each
        lines = (line.strip() for line in text.splitlines())
        # Break multi-headlines into a line each
        chunks = (phrase.strip() for line in lines for phrase in line.split("  "))
        # Drop blank lines
        text = '\n'.join(chunk for chunk in chunks if chunk)
        
        return text
    except Exception as e:
        raise Exception(f"Failed to extract content from URL: {str(e)}")

def extract_from_file(file_path: str, file_ext: str) -> str:
    if file_ext == 'pdf':
        return _extract_pdf(file_path)
    elif file_ext in ['docx', 'doc']:
        return _extract_docx(file_path)
    elif file_ext in ['txt', 'md']:
        with open(file_path, 'r', encoding='utf-8') as f:
            return f.read()
    elif file_ext in ['png', 'jpg', 'jpeg']:
        return _extract_image(file_path)
    # elif file_ext in ['mp3', 'wav', 'm4a']:
    #     return _extract_audio(file_path)
    else:
        raise ValueError(f"Unsupported file type: {file_ext}")

def _extract_pdf(file_path):
    text = ""
    with pdfplumber.open(file_path) as pdf:
        for page in pdf.pages:
            text += page.extract_text() + "\n"
    return text

def _extract_docx(file_path):
    doc = docx.Document(file_path)
    return "\n".join([para.text for para in doc.paragraphs])

def _extract_image(file_path):
    # wrapper for tesseract
    # ensuring tesseract is in path or configured
    # pytesseract.pytesseract.tesseract_cmd = r'C:\Program Files\Tesseract-OCR\tesseract.exe' # Example
    return pytesseract.image_to_string(Image.open(file_path))

# def _extract_audio(file_path):
#    import whisper
#    model = whisper.load_model("base")
#    result = model.transcribe(file_path)
#    return result["text"]
