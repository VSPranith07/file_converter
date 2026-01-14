from docx import Document

def generate_docx(content: str, output_path: str):
    doc = Document()
    doc.add_heading('Converted Document', 0)
    
    lines = content.split('\n')
    for line in lines:
        if line.strip():
            doc.add_paragraph(line)
            
    doc.save(output_path)
