import sys
import os

def extract_with_pypdf2():
    try:
        import PyPDF2
        with open(r"C:\Users\quais\Desktop\Portfolio\Quaise Mallick General CV.pdf", "rb") as f:
            reader = PyPDF2.PdfReader(f)
            text = ""
            for page in reader.pages:
                text += page.extract_text() + "\n"
        return text
    except ImportError:
        return None

def extract_with_pdfminer():
    try:
        from pdfminer.high_level import extract_text
        return extract_text(r"C:\Users\quais\Desktop\Portfolio\Quaise Mallick General CV.pdf")
    except ImportError:
        return None

def extract_raw():
    # Try reading raw bytes and find text
    with open(r"C:\Users\quais\Desktop\Portfolio\Quaise Mallick General CV.pdf", "rb") as f:
        data = f.read()
    # Find all text streams in PDF
    import re
    # Extract text between BT and ET markers
    streams = re.findall(b'BT.*?ET', data, re.DOTALL)
    texts = []
    for stream in streams:
        # Extract actual text from Tj and TJ operators
        tj_texts = re.findall(b'\(([^)]*)\)\s*Tj', stream)
        tj_arr = re.findall(b'\[([^\]]*)\]\s*TJ', stream)
        for t in tj_texts:
            try:
                texts.append(t.decode('latin-1', errors='replace'))
            except:
                pass
    return ' '.join(texts) if texts else None

text = extract_with_pypdf2()
if text and len(text) > 100:
    print("PyPDF2:")
    print(text)
else:
    text = extract_with_pdfminer()
    if text and len(text) > 100:
        print("pdfminer:")
        print(text)
    else:
        text = extract_raw()
        if text and len(text) > 100:
            print("RAW:")
            print(text)
        else:
            print("FAILED: Could not extract meaningful text from PDF")
            print("Raw length:", len(text) if text else 0)
