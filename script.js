// Login: Email bisa apa saja, password harus '123'
function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    if (password === '123') {
        showScreen('selection');
    } else {
        alert('Password salah!');
    }
}

// Logout function
function logout() {
    showScreen('login');
    // Reset quiz variables if needed
    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;
    incorrectAnswers = 0;
}

// Navigation functions with fade effect
function showScreen(screenId) {
    const screens = ['login', 'selection', 'quiz-subject', 'quiz', 'result', 'notes', 'math'];
    screens.forEach(id => {
        const el = document.getElementById(id);
        el.classList.add('hidden');
        el.style.opacity = '0';
    });
    const target = document.getElementById(screenId);
    target.classList.remove('hidden');
    setTimeout(() => target.style.opacity = '1', 50);
}

function showQuiz() { showScreen('quiz-subject'); }
function showNotes() { showScreen('notes'); }
function showMath() { showScreen('math'); }
function backToSelection() { showScreen('selection'); }

// Quiz variables
let currentQuestion = 0;
let score = 0;
let correctAnswers = 0;
let incorrectAnswers = 0;
let questions = [];
let subject = '';

// Dummy questions (5 per subject, not 20 for simplicity)
const questionBank = {
    'Matematika': [
        { question: 'Berapa 5 + 3?', answer: '8' },
        { question: 'Berapa 10 - 7?', answer: '3' },
        { question: 'Berapa 4 x 6?', answer: '24' },
        { question: 'Berapa 15 / 3?', answer: '5' },
        { question: 'Berapa akar kuadrat dari 25?', answer: '5' }
    ],
    'IPA': [
        { question: 'Apa simbol kimia untuk air?', answer: 'H2O' },
        { question: 'Berapa jumlah planet di tata surya?', answer: '8' },
        { question: 'Apa fungsi jantung?', answer: 'Memompa darah' },
        { question: 'Apa nama proses fotosintesis?', answer: 'Fotosintesis' },
        { question: 'Apa satuan energi?', answer: 'Joule' }
    ],
    'IPS': [
        { question: 'Apa ibu kota Indonesia?', answer: 'Jakarta' },
        { question: 'Siapa presiden pertama Indonesia?', answer: 'Soekarno' },
        { question: 'Apa nama benua terbesar?', answer: 'Asia' },
        { question: 'Apa mata uang Jepang?', answer: 'Yen' },
        { question: 'Apa nama organisasi perdamaian dunia?', answer: 'PBB' }
    ],
    'Bahasa Inggris': [
        { question: 'Apa terjemahan "Hello"?', answer: 'Halo' },
        { question: 'Apa kata kerja dari "run"?', answer: 'Berlari' },
        { question: 'Apa lawan kata "big"?', answer: 'Small' },
        { question: 'Apa bentuk jamak dari "book"?', answer: 'Books' },
        { question: 'Apa terjemahan "Thank you"?', answer: 'Terima kasih' }
    ]
};

function startQuiz(selectedSubject) {
    subject = selectedSubject;
    questions = questionBank[subject];
    currentQuestion = 0;
    score = 0;
    correctAnswers = 0;
    incorrectAnswers = 0;
    document.getElementById('subject-title').textContent = `Quiz ${subject}`;
    loadQuestion();
    showScreen('quiz');
}

function loadQuestion() {
    if (currentQuestion < questions.length) {
        const q = questions[currentQuestion];
        document.getElementById('question-text').textContent = q.question;
        document.getElementById('question-number').textContent = `Soal ${currentQuestion + 1} dari ${questions.length}`;
        document.getElementById('progress-fill').style.width = `${((currentQuestion + 1) / questions.length) * 100}%`;
        document.getElementById('answer-input').value = '';
    } else {
        showResult();
    }
}

function submitAnswer() {
    const userAnswer = document.getElementById('answer-input').value.trim().toLowerCase();
    const correctAnswer = questions[currentQuestion].answer.toLowerCase();
    if (userAnswer === correctAnswer) {
        score++;
        correctAnswers++;
        alert('✅ Benar!');
    } else {
        incorrectAnswers++;
        alert(`❌ Salah! Jawaban benar: ${questions[currentQuestion].answer}`);
    }
    currentQuestion++;
    loadQuestion();
}

function showResult() {
    document.getElementById('score').textContent = `Skor: ${score}/${questions.length}`;
    document.getElementById('correct-incorrect').textContent = `Benar: ${correctAnswers}, Salah: ${incorrectAnswers}`;
    showScreen('result');
}

function restartQuiz() {
    startQuiz(subject);
}

// Notes
function saveNotes() {
    const notes = document.getElementById('notes-text').value;
    alert('💾 Catatan disimpan: ' + notes);
}

// Math Exercises
function checkMath(num, correct) {
    const userAnswer = parseInt(document.getElementById(`math${num}`).value);
    const resultSpan = document.getElementById(`result${num}`);
    if (userAnswer === correct) {
        resultSpan.textContent = '✅ Benar!';
        resultSpan.style.color = 'green';
    } else {
        resultSpan.textContent = `❌ Salah! Jawaban: ${correct}`;
        resultSpan.style.color = 'red';
    }
}