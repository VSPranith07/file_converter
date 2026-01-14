from fastapi import FastAPI, UploadFile, File, Form, HTTPException
from fastapi.middleware.cors import CORSMiddleware
from fastapi.responses import FileResponse
import shutil
import os
import uuid
from services.extractor import extract_from_file, extract_from_url, extract_from_text
from services.ai_transformer import transform_content
from services.generators.pdf import generate_pdf
from services.generators.docx import generate_docx
from services.generators.pptx import generate_pptx
from services.generators.markdown import generate_markdown
from services.generators.html import generate_html

app = FastAPI(title="Universal AI Document Converter")

# CORS setup
# In production, specific origins should be allowed.
# For this MVP, we allow all to make it easier to deploy frontend and backend separately.
origins = ["*"]

app.add_middleware(
    CORSMiddleware,
    allow_origins=origins,
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

UPLOAD_DIR = "uploads"
OUTPUT_DIR = "outputs"
os.makedirs(UPLOAD_DIR, exist_ok=True)
os.makedirs(OUTPUT_DIR, exist_ok=True)

@app.get("/")
def read_root():
    return {"message": "Universal AI Document Converter API is running"}

@app.post("/convert")
async def convert_document(
    input_type: str = Form(...),  # file, text, url
    output_format: str = Form(...), # pdf, docx, pptx, md, html
    text_input: str = Form(None),
    url_input: str = Form(None),
    file: UploadFile = File(None)
):
    try:
        # 1. Extraction
        extracted_text = ""
        
        if input_type == "text":
            extracted_text = extract_from_text(text_input)
        elif input_type == "url":
             extracted_text = extract_from_url(url_input)
        elif input_type == "file":
            if not file:
                raise HTTPException(status_code=400, detail="No file uploaded")
            
            file_ext = file.filename.split(".")[-1].lower()
            file_path = os.path.join(UPLOAD_DIR, f"{uuid.uuid4()}.{file_ext}")
            
            with open(file_path, "wb") as buffer:
                shutil.copyfileobj(file.file, buffer)
            
            extracted_text = extract_from_file(file_path, file_ext)

        # 2. Transformation (AI)
        structured_content = transform_content(extracted_text, output_format)

        # 3. Generation
        output_filename = f"{uuid.uuid4()}.{output_format}"
        output_path = os.path.join(OUTPUT_DIR, output_filename)
        
        if output_format == 'pdf':
            generate_pdf(structured_content, output_path)
        elif output_format in ['docx', 'doc']:
             generate_docx(structured_content, output_path)
        elif output_format == 'pptx':
             generate_pptx(structured_content, output_path)
        elif output_format in ['md', 'markdown']:
             generate_markdown(structured_content, output_path)
        elif output_format == 'html':
             generate_html(structured_content, output_path)
        else:
             raise HTTPException(status_code=400, detail="Unsupported output format")

        return {
            "status": "success",
            "message": "Conversion successful",
            "download_url": f"http://localhost:8000/download/{output_filename}"
        }

    except Exception as e:
        print(f"Error: {e}")
        raise HTTPException(status_code=500, detail=str(e))

@app.get("/download/{filename}")
async def download_file(filename: str):
    file_path = os.path.join(OUTPUT_DIR, filename)
    if os.path.exists(file_path):
        return FileResponse(file_path, filename=filename)
    raise HTTPException(status_code=404, detail="File not found")

if __name__ == "__main__":
    import uvicorn
    uvicorn.run(app, host="0.0.0.0", port=8000)
