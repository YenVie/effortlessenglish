# Effortless English - Interactive Learning Platform

Modern, beautiful web application for learning English through the Effortless English method by AJ Hoge.

## ✨ Features

- 🎵 **Multi-Audio Player** - Main Audio, Mini Story, and Vocabulary lessons
- 📝 **Synchronized Transcript** - Auto-highlighting follows audio playback
- 🌓 **Dark/Light Mode** - Comfortable learning in any lighting
- 📱 **Responsive Design** - Works on desktop, tablet, and mobile
- 🎨 **Modern UI** - Beautiful gradient design with smooth animations
- ⚡ **Fast & Lightweight** - Pure HTML/CSS/JavaScript, no frameworks

## 🚀 Quick Start

### Local Development

1. Clone this repository
2. Start a local server:
   ```bash
   python -m http.server 8000
   ```
3. Open http://localhost:8000 in your browser

### Adding Content

1. Place your DVD folders in the root directory:
   - DVD1 Original Effortless English/
   - DVD2 Flow English Lessons/
   - etc.

2. Run the lesson scanner:
   ```bash
   python scan_lessons.py
   ```

3. This will generate `lessons_manifest.json` with all your lessons

## 📁 Project Structure

```
├── index.html          # Main HTML file
├── styles.css          # All styling
├── app.js              # Application logic
├── lessons_manifest.json  # Auto-generated lesson data
└── scan_lessons.py     # Lesson scanner script
```

## 🎯 Technologies Used

- **HTML5** - Structure
- **CSS3** - Modern styling with gradients and animations
- **Vanilla JavaScript** - No dependencies
- **PDF.js** - PDF transcript rendering
- **Python** - Lesson scanning utility

## 📝 License

For educational purposes only. Effortless English content © AJ Hoge.

## 🤝 Contributing

Feel free to fork and customize for your own use!
