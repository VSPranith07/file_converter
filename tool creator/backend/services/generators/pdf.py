from reportlab.lib.pagesizes import letter
from reportlab.pdfgen import canvas
from reportlab.lib.utils import simpleSplit

def generate_pdf(content: str, output_path: str):
    c = canvas.Canvas(output_path, pagesize=letter)
    width, height = letter
    
    text_object = c.beginText(40, height - 40)
    text_object.setFont("Helvetica", 12)
    
    # Basic pagination logic handling
    lines = content.split('\n')
    for line in lines:
        # Wrap text
        wrapped_lines = simpleSplit(line, "Helvetica", 12, width - 80)
        for wrapped_line in wrapped_lines:
            text_object.textLine(wrapped_line)
            
            if text_object.getY() < 40:
                c.drawText(text_object)
                c.showPage()
                text_object = c.beginText(40, height - 40)
                text_object.setFont("Helvetica", 12)
                
    c.drawText(text_object)
    c.save()
