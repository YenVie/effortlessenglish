"""
Effortless English - Lesson Scanner
Scans DVD folders and creates a manifest of all lessons with their audio and PDF files
"""

import os
import json
from pathlib import Path

# Base directory
BASE_DIR = Path(__file__).parent

# DVD folders to scan
DVD_FOLDERS = [
    "DVD1 Original Effortless English",
    "DVD2 Flow English Lessons",
    "DVD3 Lear Real English",
    "DVD4 Business English",
    "DVD5 Power English Now"
]

def scan_lesson_folder(folder_path, lesson_name, dvd_name, level):
    """Scan a lesson folder for audio and PDF files"""
    lesson_data = {
        "id": f"{dvd_name}_{lesson_name}".replace(" ", "_").replace("/", "_"),
        "title": lesson_name,
        "dvd": dvd_name,
        "level": level,
        "files": {
            "audio": None,
            "mini_story": None,
            "vocabulary": None,
            "transcript": None,
            "vocab_pdf": None
        }
    }
    
    try:
        files = list(folder_path.iterdir())
        
        for file in files:
            if file.is_file():
                filename = file.name.lower()
                relative_path = str(file.relative_to(BASE_DIR)).replace("\\", "/")
                
                # Audio files
                if filename.endswith('.mp3'):
                    if 'ms' in filename and 'audio' not in filename:
                        lesson_data['files']['mini_story'] = relative_path
                    elif 'vocab' in filename:
                        lesson_data['files']['vocabulary'] = relative_path
                    elif 'audio' in filename:
                        lesson_data['files']['audio'] = relative_path
                    elif not lesson_data['files']['audio']:  # Default audio
                        lesson_data['files']['audio'] = relative_path
                
                # PDF files
                elif filename.endswith('.pdf'):
                    # Skip large books/guides
                    if 'effortless english' in filename and 'conversations' in filename:
                        continue
                    
                    # Mini Story transcripts (files with MS in name)
                    if 'ms' in filename or '_ms' in filename:
                        lesson_data['files']['mini_story_transcript'] = relative_path
                    # Vocabulary PDFs
                    elif 'vocab' in filename:
                        lesson_data['files']['vocab_pdf'] = relative_path
                    # Main Audio transcript (files WITHOUT MS)
                    else:
                        # Only set if not already set, prefer files without MS
                        if not lesson_data['files']['transcript']:
                            lesson_data['files']['transcript'] = relative_path
                    
        return lesson_data
    except Exception as e:
        print(f"Error scanning {folder_path}: {e}")
        return None

def scan_all_lessons():
    """Scan all DVD folders and create lesson manifest"""
    all_lessons = []
    lesson_id = 1
    
    print("🔍 Scanning Effortless English folders...\n")
    
    for dvd in DVD_FOLDERS:
        dvd_path = BASE_DIR / dvd
        
        if not dvd_path.exists():
            print(f"⚠️  Skipping {dvd} (not found)")
            continue
            
        print(f"📀 Scanning {dvd}...")
        
        # For DVD1, scan level folders
        if "DVD1" in dvd:
            for level_folder in dvd_path.iterdir():
                if level_folder.is_dir() and "Lever" in level_folder.name:
                    level_name = level_folder.name
                    
                    for lesson_folder in level_folder.iterdir():
                        if lesson_folder.is_dir() and lesson_folder.name.startswith("Bai"):
                            lesson_name = lesson_folder.name.replace("Bai ", "").replace("_", " ").strip()
                            lesson_name = " ".join(lesson_name.split()[1:])  # Remove number
                            
                            lesson = scan_lesson_folder(lesson_folder, lesson_name, dvd, level_name)
                            if lesson:
                                lesson['id'] = lesson_id
                                all_lessons.append(lesson)
                                lesson_id += 1
                                print(f"  ✓ {lesson_name}")
        
        # For DVD2, scan lesson folders directly
        elif "DVD2" in dvd:
            for lesson_folder in dvd_path.iterdir():
                if lesson_folder.is_dir() and lesson_folder.name.startswith("bai"):
                    lesson_name = lesson_folder.name.replace("bai ", "").replace("_", " ").strip()
                    lesson_name = " ".join(lesson_name.split()[1:])  # Remove number
                    
                    lesson = scan_lesson_folder(lesson_folder, lesson_name, dvd, "Intermediate")
                    if lesson:
                        lesson['id'] = lesson_id
                        all_lessons.append(lesson)
                        lesson_id += 1
                        print(f"  ✓ {lesson_name}")
    
    print(f"\n✅ Found {len(all_lessons)} lessons\n")
    return all_lessons

def main():
    """Main function"""
    print("=" * 60)
    print("  EFFORTLESS ENGLISH - LESSON SCANNER")
    print("=" * 60)
    print()
    
    # Scan all lessons
    lessons = scan_all_lessons()
    
    # Save to JSON file
    output_file = BASE_DIR / "lessons_manifest.json"
    
    with open(output_file, 'w', encoding='utf-8') as f:
        json.dump({
            "total_lessons": len(lessons),
            "lessons": lessons
        }, f, indent=2, ensure_ascii=False)
    
    print(f"💾 Saved manifest to: {output_file}")
    print(f"📊 Total lessons: {len(lessons)}")
    print()
    print("=" * 60)
    print("✅ DONE! You can now use the web app with auto-loaded files")
    print("=" * 60)

if __name__ == "__main__":
    main()
