const questions = [
    {
        question: "What does HTML stand for?",
        answers: [
            { text: "Hyper Text Markup Language", correct: true },
            { text: "Home Tool Markup Language", correct: false },
            { text: "Hyperlinks Text Management Language", correct: false },
            { text: "Hyper Tool Multi Language", correct: false }
        ]
    },
    {
        question: "Which language runs in the browser?",
        answers: [
            { text: "Java", correct: false },
            { text: "C", correct: false },
            { text: "JavaScript", correct: true },
            { text: "Python", correct: false }
        ]
    },
    {
        question: "Which CSS property changes text color?",
        answers: [
            { text: "color", correct: true },
            { text: "text-color", correct: false },
            { text: "font-color", correct: false },
            { text: "bgcolor", correct: false }
        ]
    },
    {
        question: "Inside which tag is JavaScript written?",
        answers: [
            { text: "<script>", correct: true },
            { text: "<js>", correct: false },
            { text: "<javascript>", correct: false },
            { text: "<code>", correct: false }
        ]
    }
];

const questionEl = document.getElementById("question");
const buttons = document.querySelectorAll(".btn");
const nextBtn = document.getElementById("nextBtn");
const progress = document.getElementById("progress");
const quizBox = document.getElementById("quiz");
const resultBox = document.getElementById("result");
const scoreText = document.getElementById("score");

let currentIndex = 0;
let score = 0;

function startQuiz(){
    currentIndex = 0;
    score = 0;
    nextBtn.innerText = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();

    let currentQ = questions[currentIndex];
    questionEl.innerText = currentQ.question;

    buttons.forEach((btn, index) => {
        btn.innerText = currentQ.answers[index].text;
        btn.dataset.correct = currentQ.answers[index].correct;
        btn.addEventListener("click", selectAnswer);
    });

    progress.innerText = `Question ${currentIndex + 1} of ${questions.length}`;
}

function resetState(){
    buttons.forEach(btn => {
        btn.classList.remove("correct", "wrong");
        btn.disabled = false;
    });
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const correct = selectedBtn.dataset.correct === "true";

    if(correct){
        selectedBtn.classList.add("correct");
        score++;
    } else {
        selectedBtn.classList.add("wrong");
    }

    buttons.forEach(btn => {
        if(btn.dataset.correct === "true"){
            btn.classList.add("correct");
        }
        btn.disabled = true;
    });
}

nextBtn.addEventListener("click", () => {
    currentIndex++;

    if(currentIndex < questions.length){
        showQuestion();
    } else {
        showResult();
    }
});

function showResult(){
    quizBox.classList.add("hide");
    resultBox.classList.remove("hide");
    scoreText.innerText = `${score} / ${questions.length}`;
}

function restartQuiz(){
    resultBox.classList.add("hide");
    quizBox.classList.remove("hide");
    startQuiz();
}

startQuiz();