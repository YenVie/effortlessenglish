// ============================================
// EFFORTLESS ENGLISH - INTERACTIVE LEARNING PLATFORM
// ============================================

// APP STATE
const AppState = {
    currentView: 'dashboard',
    currentLesson: null,
    lessons: [],
    progress: {
        streak: 0,
        completedLessons: [],
        totalTime: 0,
        todayTime: 0,
        lastStudyDate: null,
        vocabulary: []
    },
    settings: {
        darkMode: false,
        fontSize: 16,
        autoAdvance: false
    }
};

// ============================================
// INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    initializeApp();
});

async function initializeApp() {
    console.log('🚀 Initializing Effortless English App...');

    // Load saved data
    loadProgressFromStorage();

    // Apply theme
    if (AppState.settings.darkMode) {
        document.body.classList.add('dark-mode');
    }

    // Setup event listeners
    setupNavigation();
    setupAudioPlayer();
    setupThemeToggle();

    // Scan for lessons
    await scanLessons();

    // Render initial view
    renderDashboard();
    updateQuickStats();

    console.log('✅ App initialized successfully!');
}

// ============================================
// LESSON SCANNING
// ============================================

async function scanLessons() {
    console.log('📂 Loading lessons from manifest...');

    try {
        const response = await fetch('lessons_manifest.json');
        const data = await response.json();

        AppState.lessons = data.lessons.map((lesson, index) => ({
            ...lesson,
            icon: getLessonIcon(index),
            completed: false,
            progress: 0
        }));

        console.log(`✅ Loaded ${AppState.lessons.length} lessons from manifest`);
    } catch (error) {
        console.error('Failed to load manifest, using sample lessons:', error);
        AppState.lessons = generateSampleLessons();
    }

    renderLessonsGrid();
}

function getLessonIcon(index) {
    const icons = ['💀', '💋', '🍔', '🔄', '😴', '❤️', '🤫', '🏃', '💑', '🐐', '🥜', '👦', '🏥', '🤢', '🐛', '🐄', '🥗', '🍋', '🍋', '🦟', '🎬', '🪳'];
    return icons[index % icons.length];
}

function generateSampleLessons() {
    const lessons = [
        // DVD 1 Lessons
        { id: 1, title: 'Day of the Dead', dvd: 'DVD 1 - Original', level: 'Level 1', icon: '💀', completed: false, progress: 0, files: { audio: 'audio/dvd1/day_of_the_dead.mp3', transcript: 'transcripts/dvd1/day_of_the_dead.pdf' } },
        { id: 2, title: 'A Kiss', dvd: 'DVD 1 - Original', level: 'Level 1', icon: '💋', completed: false, progress: 0, files: { audio: 'audio/dvd1/a_kiss.mp3', transcript: 'transcripts/dvd1/a_kiss.pdf' } },
        { id: 3, title: "Bubba's Food", dvd: 'DVD 1 - Original', level: 'Level 1', icon: '🍔', completed: false, progress: 0, files: { audio: 'audio/dvd1/bubbas_food.mp3', transcript: 'transcripts/dvd1/bubbas_food.pdf' } },
        { id: 4, title: 'Changed', dvd: 'DVD 1 - Original', level: 'Level 1', icon: '🔄', completed: false, progress: 0, files: { audio: 'audio/dvd1/changed.mp3', transcript: 'transcripts/dvd1/changed.pdf' } },
        { id: 5, title: 'Drag', dvd: 'DVD 1 - Original', level: 'Level 1', icon: '😴', completed: false, progress: 0, files: { audio: 'audio/dvd1/drag.mp3', transcript: 'transcripts/dvd1/drag.pdf' } },
        { id: 6, title: 'Intimacy', dvd: 'DVD 1 - Original', level: 'Level 1', icon: '❤️', completed: false, progress: 0, files: { audio: 'audio/dvd1/intimacy.mp3', transcript: 'transcripts/dvd1/intimacy.pdf' } },
        { id: 7, title: 'Secret Love', dvd: 'DVD 1 - Original', level: 'Level 1', icon: '🤫', completed: false, progress: 0, files: { audio: 'audio/dvd1/secret_love.mp3', transcript: 'transcripts/dvd1/secret_love.pdf' } },
        { id: 8, title: 'The Race', dvd: 'DVD 1 - Original', level: 'Level 1', icon: '🏃', completed: false, progress: 0, files: { audio: 'audio/dvd1/the_race.mp3', transcript: 'transcripts/dvd1/the_race.pdf' } },

        // DVD 2 Lessons
        { id: 9, title: 'Female Seeks Male', dvd: 'DVD 2 - Flow', level: 'Intermediate', icon: '💑', completed: false, progress: 0, files: { audio: 'audio/dvd2/female_seeks_male.mp3', transcript: 'transcripts/dvd2/female_seeks_male.pdf' } },
        { id: 10, title: 'Goats Being Hired', dvd: 'DVD 2 - Flow', level: 'Intermediate', icon: '🐐', completed: false, progress: 0, files: { audio: 'audio/dvd2/goats_being_hired.mp3', transcript: 'transcripts/dvd2/goats_being_hired.pdf' } },
        { id: 11, title: 'Green Peanut Butter', dvd: 'DVD 2 - Flow', level: 'Intermediate', icon: '🥜', completed: false, progress: 0, files: { audio: 'audio/dvd2/green_peanut_butter.mp3', transcript: 'transcripts/dvd2/green_peanut_butter.pdf' } },
        { id: 12, title: "Mama's Boys", dvd: 'DVD 2 - Flow', level: 'Intermediate', icon: '👦', completed: false, progress: 0, files: { audio: 'audio/dvd2/mamas_boys.mp3', transcript: 'transcripts/dvd2/mamas_boys.pdf' } },

        // DVD 3 Lessons
        { id: 13, title: 'Business Meeting', dvd: 'DVD 4 - Business', level: 'Advanced', icon: '💼', completed: false, progress: 0, files: { audio: 'audio/dvd4/business_meeting.mp3', transcript: 'transcripts/dvd4/business_meeting.pdf' } },
        { id: 14, title: 'Networking', dvd: 'DVD 4 - Business', level: 'Advanced', icon: '🤝', completed: false, progress: 0, files: { audio: 'audio/dvd4/networking.mp3', transcript: 'transcripts/dvd4/networking.pdf' } },
        { id: 15, title: 'Presentations', dvd: 'DVD 4 - Business', level: 'Advanced', icon: '📊', completed: false, progress: 0, files: { audio: 'audio/dvd4/presentations.mp3', transcript: 'transcripts/dvd4/presentations.pdf' } },
    ];

    // Merge with saved progress
    return lessons.map(lesson => {
        const saved = AppState.progress.completedLessons.find(l => l.id === lesson.id);
        return saved ? { ...lesson, ...saved } : lesson;
    });
}

// ============================================
// NAVIGATION
// ============================================

function setupNavigation() {
    const navTabs = document.querySelectorAll('.nav-tab');

    navTabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const view = tab.dataset.view;
            switchView(view);

            // Update active state
            navTabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');
        });
    });
}

function switchView(viewName) {
    AppState.currentView = viewName;

    // Hide all views
    document.querySelectorAll('.view-section').forEach(section => {
        section.classList.remove('active');
    });

    // Show selected view
    const viewId = viewName + 'View';
    const view = document.getElementById(viewId);
    if (view) {
        view.classList.add('active');
    }

    // Render view content
    switch (viewName) {
        case 'dashboard':
            renderDashboard();
            break;
        case 'lessons':
            renderLessonsGrid();
            break;
        case 'vocabulary':
            renderVocabulary();
            break;
        case 'progress':
            renderProgress();
            break;
    }
}

// ============================================
// DASHBOARD RENDERING
// ============================================

function renderDashboard() {
    // Update progress ring
    const todayProgress = AppState.progress.todayTime;
    const goal = 30; // 30 minutes
    const percentage = Math.min((todayProgress / goal) * 100, 100);

    document.getElementById('todayProgress').textContent = todayProgress;

    const progressRing = document.getElementById('progressRing');
    const circumference = 314; // 2 * PI * 50
    const offset = circumference - (percentage / 100) * circumference;
    progressRing.style.strokeDashoffset = offset;

    // Continue button
    const continueBtn = document.getElementById('continueBtn');
    continueBtn.addEventListener('click', () => {
        const nextLesson = AppState.lessons.find(l => !l.completed);
        if (nextLesson) {
            openLesson(nextLesson);
        }
    });

    // Update achievements
    updateAchievements();
}

function updateAchievements() {
    const achievementsList = document.getElementById('achievementsList');
    const completedCount = AppState.progress.completedLessons.length;
    const streak = AppState.progress.streak;

    const achievements = [
        { emoji: '🎯', label: 'First Lesson', unlocked: completedCount >= 1 },
        { emoji: '🔥', label: '7 Day Streak', unlocked: streak >= 7 },
        { emoji: '⭐', label: '10 Lessons', unlocked: completedCount >= 10 },
        { emoji: '🏆', label: '30 Lessons', unlocked: completedCount >= 30 },
        { emoji: '💯', label: 'All Complete', unlocked: completedCount >= AppState.lessons.length }
    ];

    achievementsList.innerHTML = achievements.map(ach => {
        const className = ach.unlocked ? 'achievement-badge' : 'achievement-badge locked';
        return `<div class="${className}">${ach.emoji} ${ach.label}</div>`;
    }).join('');
}

// ============================================
// LESSONS GRID
// ============================================

function renderLessonsGrid() {
    const grid = document.getElementById('lessonsGrid');

    if (AppState.lessons.length === 0) {
        grid.innerHTML = '<div class="empty-state">No lessons found. Please check your Effortless English folder.</div>';
        return;
    }

    grid.innerHTML = AppState.lessons.map(lesson => `
        <div class="lesson-card" onclick="openLesson(${lesson.id})">
            <div class="lesson-card-header">
                ${lesson.icon}
            </div>
            <div class="lesson-card-body">
                <div class="lesson-card-title">${lesson.title}</div>
                <div class="lesson-card-meta">${lesson.dvd} • ${lesson.level}</div>
                ${lesson.completed ? '<div style="color: var(--success); font-size: 0.85rem;">✓ Completed</div>' : ''}
                <div class="lesson-card-progress">
                    <div class="lesson-card-progress-fill" style="width: ${lesson.progress}%"></div>
                </div>
            </div>
        </div>
    `).join('');
}

// Make openLesson globally accessible
window.openLesson = function (lessonId) {
    const lesson = AppState.lessons.find(l => l.id === lessonId);
    if (!lesson) return;

    AppState.currentLesson = lesson;
    showLessonPlayer(lesson);
}

// ============================================
// LESSON PLAYER
// ============================================

function showLessonPlayer(lesson) {
    const player = document.getElementById('lessonPlayer');

    // Update player UI
    document.getElementById('playerLessonTitle').textContent = lesson.title;
    document.getElementById('playerLessonSubtitle').textContent = `${lesson.dvd} • ${lesson.level}`;

    // Show current lesson info in sidebar
    const lessonInfo = document.getElementById('currentLessonInfo');
    lessonInfo.style.display = 'flex';
    lessonInfo.querySelector('.lesson-thumbnail').textContent = lesson.icon;
    lessonInfo.querySelector('.lesson-title-small').textContent = lesson.title;
    lessonInfo.querySelector('.lesson-subtitle').textContent = lesson.dvd;

    // Load audio - this is a demo, in real app would load actual file
    loadAudioForLesson(lesson, 'audio');

    // Load transcript
    loadTranscript(lesson);

    // Show player
    player.style.display = 'block';

    // Track study session
    startStudySession();

    // Setup audio tabs click handlers
    const audioTabs = document.querySelectorAll('.audio-tab');
    audioTabs.forEach(tab => {
        tab.addEventListener('click', function () {
            const audioType = this.getAttribute('data-audio-type');

            // Update active tab
            audioTabs.forEach(t => t.classList.remove('active'));
            this.classList.add('active');

            // Load audio and transcript for the selected type
            loadAudioForLesson(lesson, audioType);
            loadTranscript(lesson, audioType);

            console.log(`Switched to ${audioType}`);
        });
    });
}

function loadAudioForLesson(lesson, audioType = 'audio') {
    const audio = document.getElementById('audioElement');

    // Get the file path from lesson data
    const filePath = lesson.files[audioType];

    if (!filePath) {
        console.log(`No ${audioType} file found for this lesson`);
        audio.src = '';
        return;
    }

    // Load the audio file
    audio.src = filePath;
    console.log(`Loading ${audioType}: ${filePath}`);

    // Reset playback
    const playPauseBtn = document.getElementById('playPauseBtn');
    playPauseBtn.innerHTML = '<span class="play-icon">▶</span>';
}

function loadTranscript(lesson, audioType = 'audio') {
    const transcriptContent = document.getElementById('transcriptContent');

    // Map audio type to transcript file
    const transcriptMap = {
        'audio': 'transcript',
        'mini_story': 'mini_story_transcript',
        'vocabulary': 'vocabulary_transcript'
    };

    const transcriptKey = transcriptMap[audioType] || 'transcript';

    // Get transcript PDF path
    const pdfPath = lesson.files[transcriptKey] || lesson.files.transcript;

    if (!pdfPath) {
        transcriptContent.innerHTML = `
            <p class="loading-text">No transcript available for ${audioType}.</p>
        `;
        return;
    }

    transcriptContent.innerHTML = '<p class="loading-text">Loading transcript...</p>';

    // Load PDF using PDF.js
    if (typeof pdfjsLib !== 'undefined') {
        pdfjsLib.GlobalWorkerOptions.workerSrc = 'https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js';

        const loadingTask = pdfjsLib.getDocument(pdfPath);

        loadingTask.promise.then(pdf => {
            console.log('PDF loaded, pages:', pdf.numPages);

            // Extract text from all pages
            const textPromises = [];
            for (let pageNum = 1; pageNum <= pdf.numPages; pageNum++) {
                textPromises.push(
                    pdf.getPage(pageNum).then(page => {
                        return page.getTextContent().then(textContent => {
                            return textContent.items.map(item => item.str).join(' ');
                        });
                    })
                );
            }

            Promise.all(textPromises).then(pages => {
                let fullText = pages.join('\n\n');

                // Clean up the text - remove instructional content and URLs
                fullText = cleanTranscriptText(fullText);

                // Split into sentences
                const sentences = splitIntoSentences(fullText);

                // Get audio duration for timing calculation
                const audio = document.getElementById('audioElement');
                const audioDuration = audio.duration || 0;

                // Calculate timings for each sentence (simple, based on character count)
                const sentenceTimings = calculateSentenceTimings(sentences, audioDuration);

                // Store timings globally for playback
                window.currentTranscriptTimings = sentenceTimings;

                // Display the transcript with sentence spans
                transcriptContent.innerHTML = `
                    <p><strong>${lesson.title}</strong></p>
                    <div class="transcript-text">
                        ${sentenceTimings.map((sent, idx) =>
                    `<span class="transcript-sentence" data-index="${idx}" data-start="${sent.startTime}" data-end="${sent.endTime}">${sent.text}</span>`
                ).join(' ')}
                    </div>
                `;

                // Add click handlers for seeking
                const sentenceElements = transcriptContent.querySelectorAll('.transcript-sentence');
                sentenceElements.forEach((el, idx) => {
                    el.addEventListener('click', () => {
                        const audio = document.getElementById('audioElement');
                        audio.currentTime = sentenceTimings[idx].startTime;
                    });
                });

                console.log('Transcript loaded successfully with', sentences.length, 'sentences');
            });

        }).catch(error => {
            console.error('Error loading PDF:', error);
            transcriptContent.innerHTML = `
                            < p > <strong>${lesson.title} - Transcript</strong></p >
                <p class="loading-text">Could not load PDF transcript. Error: ${error.message}</p>
                <p><em>PDF path: ${pdfPath}</em></p>
                        `;
        });
    } else {
        // Fallback if PDF.js not loaded
        transcriptContent.innerHTML = `
                            < p > <strong>${lesson.title}</strong></p >
            <p>PDF.js library not loaded. Cannot display transcript.</p>
            <p><em>Transcript file: ${pdfPath}</em></p>
                        `;
    }
}

function cleanTranscriptText(text) {
    // Remove URLs
    text = text.replace(/https?:\/\/[^\s]+/gi, '');
    text = text.replace(/www\.[^\s]+/gi, '');
    text = text.replace(/[a-zA-Z0-9]+\.(com|net|org|wordpress\.com)[^\s]*/gi, '');

    // Remove instructional sentences (supports both straight and curly quotes)
    const instructionalPatterns = [
        // Welcome and intro
        /Welcome to the (mini story|Mini Story) for .+?\./gi,
        /In the (mini story|Mini Story) I will do \d+ things\./gi,
        /I will make a statement\./gi,

        // Instructions with quotes (both straight and curly)
        /For example, ["""].+?["""] When you hear a statement.+?\./gi,
        /For example, ["""].+?["""]\./gi,

        // General instructions
        /You need to say that\./gi,
        /Show that you understand.+?\./gi,
        /A state-?\s*ment is not a question.+?\./gi,
        /The second thing I will do is.+?\./gi,
        /The third thing.+?\./gi,
        /I will stop\./gi,
        /You say the answer\./gi,
        /You must say the answer to every question\./gi,
        /Easy\. And No\. \d+,.+?\./gi,
        /I might ask a question you don't know the answer to\./gi,
        /If you don't know the answer just guess\./gi,
        /Say any answer, but you must answer every question\./gi,
        /Use your pause button if necessary\./gi,

        // Starting phrases
        /Let's begin\./gi,
        /Let's start\./gi,
        /Are you ready\?/gi,
        /Here we go\./gi,
        /Okay, let's.+?\./gi,

        // Promotional and metadata
        /Effortless\s*English/gi,
        /Contact:\s*Mr\.?\s*Hung\s*[\d\\.]+/gi,
        /Trung\s*tam\s*tieng\s*anh\s*thong\s*minh\s*WinWin/gi,
        /Page\s+\d+\s+of\s+\d+/gi,
        /www\.effortlessenglishclub\.com/gi,
        /effortlessenglishclub\.com/gi
    ];

    instructionalPatterns.forEach(pattern => {
        text = text.replace(pattern, '');
    });

    // Clean up multiple spaces
    text = text.replace(/\s+/g, ' ');
    text = text.replace(/\s+\./g, '.');
    text = text.replace(/\s+,/g, ',');
    text = text.replace(/\s+\?/g, '?');

    return text.trim();
}

function calculateWordTimings(words, totalDuration) {
    if (!words || words.length === 0 || !totalDuration) {
        return [];
    }

    // Calculate total character count
    const totalChars = words.reduce((sum, word) => sum + word.length, 0);

    // Calculate duration per character  
    const durationPerChar = totalDuration / totalChars;

    // Calculate timing for each word
    let currentTime = 0;
    const timings = words.map(word => {
        // Base duration from character count
        const duration = word.length * durationPerChar;

        const timing = {
            text: word,
            startTime: currentTime,
            endTime: currentTime + duration
        };

        currentTime += duration;
        return timing;
    });

    return timings;
}

function splitIntoSentences(text) {
    // Split by sentence-ending punctuation
    // Match . ! ? followed by space or end of string
    const sentenceRegex = /[^.!?]+[.!?]+/g;
    const sentences = text.match(sentenceRegex) || [];

    // Clean up each sentence
    return sentences
        .map(s => s.trim())
        .filter(s => s.length > 3); // Filter out very short fragments
}

function calculateSentenceTimings(sentences, totalDuration) {
    if (!sentences || sentences.length === 0 || !totalDuration) {
        return [];
    }

    // Calculate total character count
    const totalChars = sentences.reduce((sum, sent) => sum + sent.length, 0);

    // Calculate duration per character
    const durationPerChar = totalDuration / totalChars;

    // Calculate timing for each sentence - simple linear distribution
    let currentTime = 0;
    const timings = sentences.map(sentence => {
        let duration = sentence.length * durationPerChar;

        // Longer sentences take slightly more time to say
        if (sentence.length > 100) {
            duration *= 1.6; // +60% for very long sentences
        } else if (sentence.length > 60) {
            duration *= 1.3; // +30% for medium-long sentences
        }
        const timing = {
            text: sentence,
            startTime: currentTime,
            endTime: currentTime + duration
        };

        currentTime += duration;
        return timing;
    });

    return timings;
}

function updateTranscriptHighlight(currentTime) {
    // Check if we have transcript timings
    if (!window.currentTranscriptTimings || window.currentTranscriptTimings.length === 0) {
        return;
    }

    // Find the current sentence based on time
    let currentIndex = -1;
    for (let i = 0; i < window.currentTranscriptTimings.length; i++) {
        const timing = window.currentTranscriptTimings[i];
        if (currentTime >= timing.startTime && currentTime < timing.endTime) {
            currentIndex = i;
            break;
        }
    }

    // Update highlight
    const transcriptContent = document.getElementById('transcriptContent');
    if (!transcriptContent) return;

    const allSentences = transcriptContent.querySelectorAll('.transcript-sentence');

    // Remove previous highlight
    allSentences.forEach(el => el.classList.remove('active'));

    // Add highlight to current sentence
    if (currentIndex >= 0 && currentIndex < allSentences.length) {
        const currentSentence = allSentences[currentIndex];
        currentSentence.classList.add('active');

        // Auto-scroll to keep highlighted sentence in view
        currentSentence.scrollIntoView({
            behavior: 'smooth',
            block: 'center'
        });
    }
}

// ============================================
// AUDIO PLAYER CONTROLS
// ============================================

function setupAudioPlayer() {
    const audio = document.getElementById('audioElement');
    const playPauseBtn = document.getElementById('playPauseBtn');
    const progressSlider = document.getElementById('progressSlider');
    const volumeSlider = document.getElementById('volumeSlider');
    const playbackSpeed = document.getElementById('playbackSpeed');
    const closePlayerBtn = document.getElementById('closePlayer');

    // Audio Tabs
    setupAudioTabs();

    // Play/Pause
    playPauseBtn.addEventListener('click', () => {
        if (!audio.src) {
            alert('Không tìm thấy file audio cho bài này!');
            return;
        }

        if (audio.paused) {
            audio.play();
            playPauseBtn.innerHTML = '<span class="play-icon">⏸</span>';
        } else {
            audio.pause();
            playPauseBtn.innerHTML = '<span class="play-icon">▶</span>';
        }
    });

    // Progress
    audio.addEventListener('timeupdate', () => {
        const progress = (audio.currentTime / audio.duration) * 100;
        document.getElementById('progressFill').style.width = progress + '%';
        progressSlider.value = progress;
        document.getElementById('currentTime').textContent = formatTime(audio.currentTime);
    });

    progressSlider.addEventListener('input', (e) => {
        const time = (e.target.value / 100) * audio.duration;
        audio.currentTime = time;
    });

    // Volume
    volumeSlider.addEventListener('input', (e) => {
        audio.volume = e.target.value / 100;
    });

    // Speed
    playbackSpeed.addEventListener('change', (e) => {
        audio.playbackRate = parseFloat(e.target.value);
    });

    // Duration
    audio.addEventListener('loadedmetadata', () => {
        document.getElementById('duration').textContent = formatTime(audio.duration);
    });

    // Close player
    closePlayerBtn.addEventListener('click', () => {
        audio.pause();
        document.getElementById('lessonPlayer').style.display = 'none';
        document.getElementById('currentLessonInfo').style.display = 'none';
        playPauseBtn.innerHTML = '<span class="play-icon">▶</span>';
        stopStudySession();
    });

    // Repeat button
    document.getElementById('repeatBtn').addEventListener('click', () => {
        alert('A-B Repeat feature: Click once to set point A, click again to set point B. The audio will loop between these points.');
    });

    // Transcript controls
    document.getElementById('increaseFontBtn').addEventListener('click', () => {
        AppState.settings.fontSize += 2;
        document.getElementById('transcriptContent').style.fontSize = AppState.settings.fontSize + 'px';
    });

    document.getElementById('decreaseFontBtn').addEventListener('click', () => {
        if (AppState.settings.fontSize > 12) {
            AppState.settings.fontSize -= 2;
            document.getElementById('transcriptContent').style.fontSize = AppState.settings.fontSize + 'px';
        }
    });
}

function formatTime(seconds) {
    if (isNaN(seconds)) return '0:00';
    const mins = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${mins}:${secs.toString().padStart(2, '0')} `;
}

function setupAudioTabs() {
    const tabs = document.querySelectorAll('.audio-tab');

    tabs.forEach(tab => {
        tab.addEventListener('click', () => {
            const audioType = tab.dataset.audioType;

            if (!AppState.currentLesson) return;

            // Check if this audio type is available
            if (!AppState.currentLesson.files[audioType]) {
                tab.disabled = true;
                return;
            }

            // Update active tab
            tabs.forEach(t => t.classList.remove('active'));
            tab.classList.add('active');

            // Load the audio
            loadAudioForLesson(AppState.currentLesson, audioType);
        });

        // Disable tabs that don't have files
        if (AppState.currentLesson && !AppState.currentLesson.files[tab.dataset.audioType]) {
            tab.disabled = true;
        }
    });
}

// ============================================
// STUDY SESSION TRACKING
// ============================================

let studySessionInterval = null;
let sessionStartTime = null;

function startStudySession() {
    sessionStartTime = Date.now();

    studySessionInterval = setInterval(() => {
        AppState.progress.todayTime += 1;
        updateQuickStats();
        saveProgressToStorage();
    }, 60000); // Every minute
}

function stopStudySession() {
    if (studySessionInterval) {
        clearInterval(studySessionInterval);
        studySessionInterval = null;
    }

    // Mark lesson progress
    if (AppState.currentLesson) {
        const lesson = AppState.lessons.find(l => l.id === AppState.currentLesson.id);
        if (lesson && !lesson.completed) {
            lesson.progress = 100;
            lesson.completed = true;

            // Update completed lessons
            const existingIndex = AppState.progress.completedLessons.findIndex(l => l.id === lesson.id);
            if (existingIndex >= 0) {
                AppState.progress.completedLessons[existingIndex] = lesson;
            } else {
                AppState.progress.completedLessons.push(lesson);
            }

            saveProgressToStorage();
            updateQuickStats();
        }
    }
}

// ============================================
// THEME TOGGLE
// ============================================

function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');

    themeToggle.addEventListener('click', () => {
        AppState.settings.darkMode = !AppState.settings.darkMode;
        document.body.classList.toggle('dark-mode');

        const icon = themeToggle.querySelector('.theme-icon');
        icon.textContent = AppState.settings.darkMode ? '☀️' : '🌙';

        saveProgressToStorage();
    });
}

// ============================================
// VOCABULARY
// ============================================

function renderVocabulary() {
    const container = document.getElementById('flashcardContainer');

    if (AppState.progress.vocabulary.length === 0) {
        container.innerHTML = '<p class="empty-state">Complete lessons to build your vocabulary collection</p>';
        return;
    }

    // Render flashcards
    container.innerHTML = AppState.progress.vocabulary.map(word => `
                            < div class="flashcard" >
            <div class="word">${word.word}</div>
            <div class="definition">${word.definition}</div>
        </div >
                            `).join('');
}

// ============================================
// PROGRESS
// ============================================

function renderProgress() {
    // Update stats
    document.getElementById('totalStudyTime').textContent =
        (AppState.progress.totalTime / 60).toFixed(1) + ' hours';
    document.getElementById('lessonsCompleted').textContent =
        `${AppState.progress.completedLessons.length} / ${AppState.lessons.length}`;
    document.getElementById('currentStreak').textContent =
        `${AppState.progress.streak} days`;
    document.getElementById('vocabMastered').textContent =
        `${AppState.progress.vocabulary.length} words`;

    // Render week chart
    renderWeekChart();
}

function renderWeekChart() {
    const weekChart = document.getElementById('weekChart');

    // Sample data for the week
    const days = ['M', 'T', 'W', 'T', 'F', 'S', 'S'];
    const data = [20, 35, 45, 25, 40, 30, 15]; // Minutes per day
    const maxValue = Math.max(...data);

    weekChart.innerHTML = days.map((day, i) => {
        const height = (data[i] / maxValue) * 100;
        return `
            <div style="flex: 1; display: flex; flex-direction: column; align-items: center; gap: 8px;">
                <div class="day-bar" style="height: ${height}%" title="${data[i]} minutes"></div>
                <span style="font-size: 0.75rem; color: var(--text-tertiary);">${day}</span>
            </div>
        `;
    }).join('');
}

// ============================================
// QUICK STATS UPDATE
// ============================================

function updateQuickStats() {
    document.getElementById('streakCount').textContent = AppState.progress.streak;
    document.getElementById('completedCount').textContent = AppState.progress.completedLessons.length;
}

// ============================================
// LOCAL STORAGE
// ============================================

function saveProgressToStorage() {
    try {
        localStorage.setItem('effortlessEnglishProgress', JSON.stringify(AppState.progress));
        localStorage.setItem('effortlessEnglishSettings', JSON.stringify(AppState.settings));
    } catch (e) {
        console.error('Failed to save progress:', e);
    }
}

function loadProgressFromStorage() {
    try {
        const savedProgress = localStorage.getItem('effortlessEnglishProgress');
        const savedSettings = localStorage.getItem('effortlessEnglishSettings');

        if (savedProgress) {
            AppState.progress = { ...AppState.progress, ...JSON.parse(savedProgress) };
        }

        if (savedSettings) {
            AppState.settings = { ...AppState.settings, ...JSON.parse(savedSettings) };
        }

        // Update streak
        updateStreak();

    } catch (e) {
        console.error('Failed to load progress:', e);
    }
}

function updateStreak() {
    const today = new Date().toDateString();
    const lastStudy = AppState.progress.lastStudyDate;

    if (!lastStudy) {
        AppState.progress.streak = 0;
    } else if (lastStudy === today) {
        // Already studied today
    } else {
        const yesterday = new Date();
        yesterday.setDate(yesterday.getDate() - 1);

        if (lastStudy === yesterday.toDateString()) {
            AppState.progress.streak += 1;
        } else {
            AppState.progress.streak = 0;
        }
    }

    AppState.progress.lastStudyDate = today;
    saveProgressToStorage();
}

// ============================================
// SEARCH & FILTER
// ============================================

document.addEventListener('DOMContentLoaded', () => {
    const searchInput = document.getElementById('lessonSearch');
    const dvdFilter = document.getElementById('dvdFilter');

    if (searchInput) {
        searchInput.addEventListener('input', filterLessons);
    }

    if (dvdFilter) {
        dvdFilter.addEventListener('change', filterLessons);
    }
});

function filterLessons() {
    const searchTerm = document.getElementById('lessonSearch')?.value.toLowerCase() || '';
    const dvdFilter = document.getElementById('dvdFilter')?.value || 'all';

    const filtered = AppState.lessons.filter(lesson => {
        const matchesSearch = lesson.title.toLowerCase().includes(searchTerm);
        const matchesDVD = dvdFilter === 'all' || lesson.dvd.toLowerCase().includes(dvdFilter.replace('dvd', 'dvd '));
        return matchesSearch && matchesDVD;
    });

    // Re-render with filtered lessons
    const grid = document.getElementById('lessonsGrid');
    if (grid) {
        grid.innerHTML = filtered.map(lesson => `
            <div class="lesson-card" onclick="openLesson(${lesson.id})">
                <div class="lesson-card-header">
                    ${lesson.icon}
                </div>
                <div class="lesson-card-body">
                    <div class="lesson-card-title">${lesson.title}</div>
                    <div class="lesson-card-meta">${lesson.dvd} • ${lesson.level}</div>
                    ${lesson.completed ? '<div style="color: var(--success); font-size: 0.85rem;">✓ Completed</div>' : ''}
                    <div class="lesson-card-progress">
                        <div class="lesson-card-progress-fill" style="width: ${lesson.progress}%"></div>
                    </div>
                </div>
            </div>
        `).join('');
    }
}

console.log('📚 Effortless English App loaded!');

// Initialize audio transcript highlighting
(function () {
    const audio = document.getElementById('audioElement');
    if (audio) {
        // Update transcript highlight as audio plays
        audio.addEventListener('timeupdate', function () {
            updateTranscriptHighlight(this.currentTime);
        });

        // Reset highlight when audio ends
        audio.addEventListener('ended', function () {
            const allSentences = document.querySelectorAll('.transcript-sentence');
            allSentences.forEach(el => el.classList.remove('active'));
        });

        console.log('✨ Transcript highlighting initialized');
    }
})();

// Initialize sync adjustment controls
(function () {
    // Initialize sync offset
    window.transcriptSyncOffset = 0;

    const syncSlowerBtn = document.getElementById('syncSlowerBtn');
    const syncFasterBtn = document.getElementById('syncFasterBtn');
    const syncResetBtn = document.getElementById('syncResetBtn');
    const syncOffsetDisplay = document.getElementById('syncOffsetDisplay');

    function updateSyncDisplay() {
        if (syncOffsetDisplay) {
            const offsetText = window.transcriptSyncOffset >= 0
                ? `+${window.transcriptSyncOffset.toFixed(1)}s`
                : `${window.transcriptSyncOffset.toFixed(1)}s`;
            syncOffsetDisplay.textContent = offsetText;
        }
    }

    // Slow down highlighting (decrease offset, make it lag behind)
    if (syncSlowerBtn) {
        syncSlowerBtn.addEventListener('click', () => {
            window.transcriptSyncOffset -= 0.5;
            updateSyncDisplay();
            console.log('Sync offset:', window.transcriptSyncOffset);
        });
    }

    // Speed up highlighting (increase offset, make it jump ahead)
    if (syncFasterBtn) {
        syncFasterBtn.addEventListener('click', () => {
            window.transcriptSyncOffset += 0.5;
            updateSyncDisplay();
            console.log('Sync offset:', window.transcriptSyncOffset);
        });
    }

    // Reset to perfect sync
    if (syncResetBtn) {
        syncResetBtn.addEventListener('click', () => {
            window.transcriptSyncOffset = 0;
            updateSyncDisplay();
            console.log('Sync reset to 0');
        });
    }

    console.log('🎯 Sync adjustment controls initialized');
})();
