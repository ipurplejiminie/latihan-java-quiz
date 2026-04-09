//require("quiz-app");

const questions = [
    {
        question: "地球に一番大きいな動物は何ですか。",
        answers: [
            {text: "サメ", correct: false},
            {text: "いか", correct: false},
            {text: "ぞう", correct: false},
            {text: "シロナガスクジラ", correct: true},
        ]
    },
    {
        question: "地球に一番小さいな国は何ですか。",
        answers: [
            {text: "バチカン市", correct: true},
            {text: "ブタン", correct: false},
            {text: "ネーパル", correct: false},
            {text: "シンガポール", correct: false},
        ]
    },
    {
        
        question: "地球に一番大きいの動物は何ですか。",
        answers: [
            {text: "サメ", correct: false},
            {text: "いか", correct: false},
            {text: "ぞう", correct: false},
            {text: "シロナガスクジラ", correct: true},
        ]
    },
    {
        
        question: "地球に一番大きいな砂漠は何ですか。",
        answers: [
            {text: "カラハリ", correct: false},
            {text: "ゴビ", correct: false},
            {text: "南極大陸", correct: true},
            {text: "サハラ", correct: false},
        ]
    },
    {
        
        question: "地球に一番小さいな大陸は何ですか。",
        answers: [
            {text: "アジア", correct: false},
            {text: "オーストラリア", correct: true},
            {text: "アフリカ", correct: false},
            {text: "北極", correct: false},
        ]
    }
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("next-btn");

let currentQuestionIndex = 0 ;
let score = 0 ;

function startQuiz(){
    currentQuestionIndex = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}
 
function showQuestion(){
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    let questionNo = currentQuestionIndex + 1;
    questionElement.innerHTML = questionNo + "." + currentQuestion.question;

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
    if(answer.correct){
            button.dataset.correct = answer.correct;
        }
        button.addEventListener("click", selectAnswer);
    });
 }

 function resetState (){
    nextButton.style.display = "none"; 
    while (answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}

function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if (isCorrect){
        selectedBtn.classList.add("correct");
        score++;}
        else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button => {
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}

function showScore(){
    resetState();
    questionElement.innerHTML = `${questions.length}つの質問のうち${score}つを得点する`;
    nextButton.innerHTML = "もう　一度";
    nextButton.style.display = "Block";
}

function handleNextButton(){
    currentQuestionIndex++;
    if(currentQuestionIndex < questions.length){
        showQuestion();
    }else{
        showScore();
    }
}

nextButton.addEventListener("click", ()=>{
    if(currentQuestionIndex < questions.length){
        handleNextButton();
    }else{
        startQuiz();
    }
});


startQuiz(); 