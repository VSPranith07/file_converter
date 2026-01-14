import markdown

def generate_html(content: str, output_path: str):
    html = markdown.markdown(content)
    full_html = f"""
    <!DOCTYPE html>
    <html>
    <head>
        <title>Converted Document</title>
        <style>body {{ font-family: sans-serif; max-width: 800px; margin: 40px auto; padding: 20px; }}</style>
    </head>
    <body>
        {html}
    </body>
    </html>
    """
    with open(output_path, 'w', encoding='utf-8') as f:
        f.write(full_html)
