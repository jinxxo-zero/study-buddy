document.addEventListener('DOMContentLoaded', () => {
    // Navigation Logic
    const navItems = document.querySelectorAll('.nav-item');
    const sections = document.querySelectorAll('.section');

    navItems.forEach(item => {
        item.addEventListener('click', () => {
            // Remove active class from all items
            navItems.forEach(nav => nav.classList.remove('active'));
            
            // Add active class to clicked item
            item.classList.add('active');

            // Hide all sections
            sections.forEach(section => section.classList.remove('active'));

            // Show target section
            const targetId = item.getAttribute('data-target');
            document.getElementById(targetId).classList.add('active');
        });
    });

    // --- Reviewers Feature ---
    const reviewersList = document.getElementById('reviewers-list');
    const addReviewerBtn = document.getElementById('add-reviewer-btn');
    const reviewerForm = document.getElementById('reviewer-form');
    const saveReviewerBtn = document.getElementById('save-reviewer');
    const cancelReviewerBtn = document.getElementById('cancel-reviewer');
    const reviewerTitleInput = document.getElementById('reviewer-title');
    const reviewerContentInput = document.getElementById('reviewer-content');

    // Load reviewers from local storage (mock active session)
    let reviewers = []; 

    function renderReviewers() {
        reviewersList.innerHTML = '';
        if(reviewers.length === 0) {
            reviewersList.innerHTML = '<p style="text-align:center; color: #64748b;">No reviewers yet. Add one!</p>';
            return;
        }
        reviewers.forEach(rev => {
            const div = document.createElement('div');
            div.className = 'reviewer-item glass';
            div.innerHTML = `<h3>${rev.title}</h3><p>${rev.content}</p>`;
            reviewersList.appendChild(div);
        });
    }

    addReviewerBtn.addEventListener('click', () => {
        reviewerForm.style.display = 'flex';
    });

    cancelReviewerBtn.addEventListener('click', () => {
        reviewerForm.style.display = 'none';
        reviewerTitleInput.value = '';
        reviewerContentInput.value = '';
    });

    saveReviewerBtn.addEventListener('click', () => {
        const title = reviewerTitleInput.value;
        const content = reviewerContentInput.value;
        if (title && content) {
            reviewers.push({ title, content });
            renderReviewers();
            reviewerForm.style.display = 'none';
            reviewerTitleInput.value = '';
            reviewerContentInput.value = '';
        }
    });

    // --- Flashcards Feature ---
    const flashcardsList = document.getElementById('flashcards-list');
    const addFlashcardBtn = document.getElementById('add-flashcard-btn');
    const flashcardForm = document.getElementById('flashcard-form');
    const saveFlashcardBtn = document.getElementById('save-flashcard');
    const cancelFlashcardBtn = document.getElementById('cancel-flashcard');
    const flashcardFrontInput = document.getElementById('flashcard-front');
    const flashcardBackInput = document.getElementById('flashcard-back');

    let flashcards = [
        { front: "What is HTML?", back: "HyperText Markup Language" },
        { front: "What is CSS?", back: "Cascading Style Sheets" }
    ];

    function renderFlashcards() {
        flashcardsList.innerHTML = '';
        flashcards.forEach(card => {
            const div = document.createElement('div');
            div.className = 'flashcard';
            div.innerHTML = `
                <div class="flashcard-inner">
                    <div class="flashcard-front glass">${card.front}</div>
                    <div class="flashcard-back">${card.back}</div>
                </div>
            `;
            div.addEventListener('click', () => {
                div.classList.toggle('flipped');
            });
            flashcardsList.appendChild(div);
        });
    }

    addFlashcardBtn.addEventListener('click', () => {
        flashcardForm.style.display = 'flex';
    });

    cancelFlashcardBtn.addEventListener('click', () => {
        flashcardForm.style.display = 'none';
        flashcardFrontInput.value = '';
        flashcardBackInput.value = '';
    });

    saveFlashcardBtn.addEventListener('click', () => {
        const front = flashcardFrontInput.value;
        const back = flashcardBackInput.value;
        if (front && back) {
            flashcards.push({ front, back });
            renderFlashcards();
            flashcardForm.style.display = 'none';
            flashcardFrontInput.value = '';
            flashcardBackInput.value = '';
        }
    });

    renderFlashcards();

    // --- Quiz Feature ---
    const quizArea = document.getElementById('quiz-area');
    const startQuizBtn = document.getElementById('start-quiz-btn');

    const sampleQuiz = [
        { q: "What is 2 + 2?", options: ["3", "4", "5"], answer: 1 },
        { q: "Capital of France?", options: ["Berlin", "London", "Paris"], answer: 2 }
    ];

    let currentQuestion = 0;
    let score = 0;

    startQuizBtn.addEventListener('click', () => {
        currentQuestion = 0;
        score = 0;
        renderQuestion();
    });

    function renderQuestion() {
        if (currentQuestion >= sampleQuiz.length) {
            quizArea.innerHTML = `
                <div class="glass card" style="text-align:center;">
                    <h3>Quiz Complete!</h3>
                    <p>Your score: ${score} / ${sampleQuiz.length}</p>
                    <button class="btn-primary" onclick="location.reload()">Reset</button>
                </div>
            `;
            return;
        }

        const q = sampleQuiz[currentQuestion];
        quizArea.innerHTML = `
            <div class="glass card">
                <h3>Question ${currentQuestion + 1}</h3>
                <p>${q.q}</p>
                <div style="display:flex; flex-direction:column; gap:0.5rem; margin-top:1rem;">
                    ${q.options.map((opt, idx) => `
                        <button class="btn-secondary quiz-option" data-idx="${idx}">${opt}</button>
                    `).join('')}
                </div>
            </div>
        `;

        document.querySelectorAll('.quiz-option').forEach(btn => {
            btn.addEventListener('click', (e) => {
                const selected = parseInt(e.target.getAttribute('data-idx'));
                if (selected === q.answer) score++;
                currentQuestion++;
                renderQuestion();
            });
        });
    }

    // --- Timer Logic ---
    let timerInterval;
    let timeLeft = 25 * 60; // 25 minutes in seconds
    let isRunning = false;

    const timerDisplay = document.querySelector('.timer-display');
    const startBtn = document.getElementById('start-timer');
    const pauseBtn = document.getElementById('pause-timer');
    const resetBtn = document.getElementById('reset-timer');
    const modeBtns = document.querySelectorAll('.mode-btn');

    function updateDisplay() {
        const minutes = Math.floor(timeLeft / 60);
        const seconds = timeLeft % 60;
        timerDisplay.textContent = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;
        document.title = `${timerDisplay.textContent} - Study Buddy`;
    }

    function startTimer() {
        if (isRunning) return;
        isRunning = true;
        timerInterval = setInterval(() => {
            if (timeLeft > 0) {
                timeLeft--;
                updateDisplay();
            } else {
                clearInterval(timerInterval);
                isRunning = false;
                alert('Time is up!');
                // Logic to play sound could go here
            }
        }, 1000);
    }

    function pauseTimer() {
        clearInterval(timerInterval);
        isRunning = false;
    }

    function resetTimer() {
        pauseTimer();
        // Reset to currently selected mode time
        const activeMode = document.querySelector('.mode-btn.active');
        timeLeft = parseInt(activeMode.getAttribute('data-time')) * 60;
        updateDisplay();
    }

    startBtn.addEventListener('click', startTimer);
    pauseBtn.addEventListener('click', pauseTimer);
    resetBtn.addEventListener('click', resetTimer);

    modeBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            modeBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            timeLeft = parseInt(btn.getAttribute('data-time')) * 60;
            updateDisplay();
            pauseTimer();
        });
    });

    // Initial Display
    updateDisplay();
});
