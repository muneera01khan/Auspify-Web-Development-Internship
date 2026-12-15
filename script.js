// Question database

var questions = [

    {
        question: "What does HTML stand for?",
        answers: [
            "Hyper Text Markup Language",
            "High Text Machine Language",
            "Hyper Tool Multi Language",
            "Home Text Markup Language"
        ],
        correct: 0
    },

    {
        question: "Which language is used to style a webpage?",
        answers: ["Python", "CSS", "C++", "SQL"],
        correct: 1
    },

    {
        question: "Which tag is used for the largest heading?",
        answers: ["<head>", "<h6>", "<h1>", "<title>"],
        correct: 2
    },

    {
        question: "Which symbol is used for an ID selector in CSS?",
        answers: [".", "#", "*", "&"],
        correct: 1
    },

    {
        question: "Which keyword declares a variable in JavaScript?",
        answers: ["var", "int", "define", "string"],
        correct: 0
    },

    {
        question: "Which HTML tag creates a hyperlink?",
        answers: ["<link>", "<a>", "<p>", "<img>"],
        correct: 1
    },

    {
        question: "Which method selects an element by its ID?",
        answers: [
            "getElementById()",
            "getElementsByClass()",
            "queryText()",
            "selectId()"
        ],
        correct: 0
    },

    {
        question: "Which CSS property changes text colour?",
        answers: [
            "font-style",
            "background",
            "color",
            "text-size"
        ],
        correct: 2
    }

];


// Variables

var currentQuestion = 0;

var score = 0;

var selectedAnswer = -1;


// HTML elements

var questionElement = document.getElementById("question");

var answersElement = document.getElementById("answers");

var progressElement = document.getElementById("progress");

var nextButton = document.getElementById("nextButton");


// Button events

nextButton.addEventListener("click", goToNextQuestion);

document.getElementById("restartButton")
.addEventListener("click", restartQuiz);


// Display question

function showQuestion() {

    selectedAnswer = -1;

    nextButton.disabled = true;

    nextButton.textContent =
    currentQuestion === questions.length - 1
    ? "Finish Quiz"
    : "Next Question";

    var current = questions[currentQuestion];

    progressElement.textContent =
    "Question " + (currentQuestion + 1) +
    " of " + questions.length;

    questionElement.textContent = current.question;

    answersElement.innerHTML = "";

    for (var i = 0; i < current.answers.length; i++) {

        var button = document.createElement("button");

        button.className = "answer-button";

        button.textContent = current.answers[i];

        button.setAttribute("data-index", i);

        button.addEventListener("click", selectAnswer);

        answersElement.appendChild(button);

    }

}


// Select answer

function selectAnswer(event) {

    var allButtons =
    answersElement.querySelectorAll("button");

    for (var i = 0; i < allButtons.length; i++) {

        allButtons[i].classList.remove("selected");

    }

    event.target.classList.add("selected");

    selectedAnswer =
    Number(event.target.getAttribute("data-index"));

    nextButton.disabled = false;

}


// Move to next question

function goToNextQuestion() {

    if (selectedAnswer === -1) {
        return;
    }

    if (selectedAnswer === questions[currentQuestion].correct) {

        score++;

    }

    currentQuestion++;

    if (currentQuestion < questions.length) {

        showQuestion();

    }

    else {

        showResult();

    }

}


// Show final result

function showResult() {

    document.getElementById("quizArea").hidden = true;

    document.getElementById("resultArea").hidden = false;

    document.getElementById("score").textContent =
    "Your score: " + score + " out of " + questions.length;

    if (score === questions.length) {

        document.getElementById("resultMessage").textContent =
        "Excellent! You answered every question correctly.";

    }

    else {

        document.getElementById("resultMessage").textContent =
        "Quiz finished. Keep practising and try again.";

    }

}


// Restart quiz

function restartQuiz() {

    currentQuestion = 0;

    score = 0;

    document.getElementById("quizArea").hidden = false;

    document.getElementById("resultArea").hidden = true;

    showQuestion();

}


// Start quiz

showQuestion();