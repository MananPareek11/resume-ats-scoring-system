import io
import os
import re

def extract_text_from_pdf(file_bytes_or_path):
    """Extract clean raw text from PDF file bytes or path using pypdf."""
    text = ""
    try:
        from pypdf import PdfReader
        if isinstance(file_bytes_or_path, (str, bytes)):
            if isinstance(file_bytes_or_path, str) and os.path.exists(file_bytes_or_path):
                reader = PdfReader(file_bytes_or_path)
            else:
                stream = io.BytesIO(file_bytes_or_path) if isinstance(file_bytes_or_path, bytes) else file_bytes_or_path
                reader = PdfReader(stream)
            
            for page in reader.pages:
                extracted = page.extract_text()
                if extracted:
                    text += extracted + "\n"
    except Exception as e:
        print(f"Error reading PDF: {e}")
    return text.strip()

def extract_text_from_docx(file_bytes_or_path):
    """Extract clean raw text from DOCX file bytes or path using python-docx."""
    text = ""
    try:
        import docx
        if isinstance(file_bytes_or_path, bytes):
            stream = io.BytesIO(file_bytes_or_path)
            doc = docx.Document(stream)
        else:
            doc = docx.Document(file_bytes_or_path)
            
        paragraphs = [p.text for p in doc.paragraphs if p.text.strip()]
        for table in doc.tables:
            for row in table.rows:
                for cell in row.cells:
                    if cell.text.strip():
                        paragraphs.append(cell.text.strip())
        text = "\n".join(paragraphs)
    except Exception as e:
        print(f"Error reading DOCX: {e}")
    return text.strip()

def extract_text(file_obj, filename=None):
    """Universal document text extractor for PDF, DOCX, and TXT files."""
    if filename is None and hasattr(file_obj, 'name'):
        filename = file_obj.name
        
    ext = os.path.splitext(filename)[1].lower() if filename else ''
    
    if hasattr(file_obj, 'read'):
        file_bytes = file_obj.read()
        if hasattr(file_obj, 'seek'):
            file_obj.seek(0)
    elif isinstance(file_obj, bytes):
        file_bytes = file_obj
    elif isinstance(file_obj, str) and os.path.exists(file_obj):
        with open(file_obj, 'rb') as f:
            file_bytes = f.read()
    else:
        file_bytes = file_obj

    if ext == '.pdf':
        text = extract_text_from_pdf(file_bytes)
    elif ext in ['.docx', '.doc']:
        text = extract_text_from_docx(file_bytes)
    else:
        # Fallback decode text
        try:
            text = file_bytes.decode('utf-8', errors='ignore')
        except Exception:
            text = str(file_bytes)

    # Basic cleanup of unprintable characters
    text = re.sub(r'[\r\t]+', ' ', text)
    text = re.sub(r'\n{3,}', '\n\n', text)
    return text.strip()
