"""
Extract text from PDF transcripts
Converts all PDF files to text files for easy loading in web app
"""

import os
import sys
from pathlib import Path

try:
    import PyPDF2
except ImportError:
    print("Installing PyPDF2...")
    os.system("pip install PyPDF2")
    import PyPDF2

BASE_DIR = Path(__file__).parent

def extract_text_from_pdf(pdf_path):
    """Extract text from a PDF file"""
    try:
        with open(pdf_path, 'rb') as file:
            pdf_reader = PyPDF2.PdfReader(file)
            text = ""
            
            for page_num in range(len(pdf_reader.pages)):
                page = pdf_reader.pages[page_num]
                text += page.extract_text() + "\n\n"
            
            return text.strip()
    except Exception as e:
        print(f"Error extracting from {pdf_path}: {e}")
        return None

def process_all_pdfs():
    """Process all PDF files in the lessons folders"""
    
    print("=" * 60)
    print("  PDF TO TEXT CONVERTER")
    print("=" * 60)
    print()
    
    # Output directory for text files
    transcripts_dir = BASE_DIR / "transcripts_text"
    transcripts_dir.mkdir(exist_ok=True)
    
    pdf_count = 0
    success_count = 0
    
    # Find all PDF files
    for pdf_file in BASE_DIR.rglob("*.pdf"):
        # Skip the main DVD PDFs
        if "DVD" in pdf_file.name and "Effortless English" in pdf_file.name:
            continue
            
        pdf_count += 1
        
        # Extract text
        print(f"Processing: {pdf_file.name}...")
        text = extract_text_from_pdf(pdf_file)
        
        if text:
            # Create output path
            relative_path = pdf_file.relative_to(BASE_DIR)
            output_file = transcripts_dir / relative_path.with_suffix('.txt')
            output_file.parent.mkdir(parents=True, exist_ok=True)
            
            # Save text
            with open(output_file, 'w', encoding='utf-8') as f:
                f.write(text)
            
            success_count += 1
            print(f"  ✓ Saved to: {output_file.relative_to(BASE_DIR)}")
        else:
            print(f"  ✗ Failed")
    
    print()
    print("=" * 60)
    print(f"✅ Processed {success_count}/{pdf_count} PDF files")
    print(f"📁 Text files saved to: {transcripts_dir.relative_to(BASE_DIR)}")
    print("=" * 60)

if __name__ == "__main__":
    process_all_pdfs()
