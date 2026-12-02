const questions = [
    
    {
        question: "What is the capital of France?",
        answers: [
            {text:"berlin", correct:false},
            {text:"Paris", correct:true},
            {text:"Rome", correct:false},
            {text:"Lagos", correct:false},

        ]
    }, 
    {
        question: "Which planet is known as the Red Planet?",
        answers: [
            {text:"Venus", correct:false},
            {text:"Mars", correct:true},
            {text:"Jupiter", correct:false},
            {text:"Saturn", correct:false},

        ]
    }, 
    {
        question: "What is the largest organ in the human body?",
        answers: [
            {text:"Heart", correct:false},
            {text:"Liver", correct:false},
            {text:"Skin", correct:true},
            {text:"Lungs", correct:false},

        ]
    }, 
    {
        question: "Who invented the telephone?",
        answers: [
            {text:"Alexander Graham Bell", correct:true},
            {text:"Thomas Edison", correct:false},
            {text:"Nikola Tesla", correct:false},
            {text:"Guglielmo Marconi", correct:false},

        ]
    }, 
    {
        question: "What is the chemical symbol for gold?",
        answers: [
            {text:"Ag", correct:false},
            {text:"Au", correct:true},
            {text:"Fe", correct:false},
            {text:"Pb", correct:false},

        ]
    }, 
    {
        question: "Which country has the largest population in the world?",
        answers: [
            {text:"China", correct:false},
            {text:"India", correct:true},
            {text:"USA", correct:false},
            {text:"Nigeria", correct:false},

        ]
    }, 
    {
        question: "What is the capital of Australia?",
        answers: [
            {text:"Canberra", correct:true},
            {text:"Sydney", correct:false},
            {text:"Melbourne", correct:false},
            {text:" Brisbane", correct:false},

        ]
    }, 
    {
        question: "What gas do plants absorb during photosynthesis?",
        answers: [
            {text:"Hydrogen", correct:false},
            {text:"Nitrogen", correct:false},
            {text:"Oxygen", correct:false},
            {text:"Carbon dioxide", correct:true},

        ]
    }, 
    {
        question: "Who wrote the famous play Romeo and Juliet?",
        answers: [
            {text:"William Shakespeare", correct:true},
            {text:"Charles Dickens", correct:false},
            {text:"Jane Austen", correct:false},
            {text:"Mark Twain", correct:false},

        ]
    }, 
    {
        question: "What is the hardest natural substance on Earth?",
        answers: [
            {text:"Gold", correct:false},
            {text:"Iron", correct:false},
            {text:"Diamond", correct:true},
            {text:"Platinum", correct:false},

        ]
    }, 
];

const questionElement = document.getElementById("question");
const answerButtons = document.getElementById("answer-buttons");
const nextButton = document.getElementById("nextbtn");

let index = 0;
let score = 0;

function startQuiz(){
    index = 0;
    score = 0;
    nextButton.innerHTML = "Next";
    showQuestion();
}

function showQuestion(){
    resetState();
    let currentQuestion = questions[index];
    let questionNo = index + 1;
    questionElement.innerHTML = questionNo + ". " + currentQuestion.question;

     currentQuestion.answers.forEach(answer =>{
        const button = document.createElement("button");
        button.innerHTML = answer.text;
        button.classList.add("btn");
        answerButtons.appendChild(button);
        if(answer.correct){
            button.dataset.correct = answer.correct;}
        button.addEventListener("click", selectAnswer);
     });
}
function resetState(){
    nextButton.style.display = "none";
    while(answerButtons.firstChild){
        answerButtons.removeChild(answerButtons.firstChild);
    }
}
function showScore(){
    resetState();
    questionElement.innerHTML = `You scored ${score} out of ${questions.length}!`;
    nextButton.innerHTML = "Play Again";
    nextButton.style.display = "block";
}
function selectAnswer(e){
    const selectedBtn = e.target;
    const isCorrect = selectedBtn.dataset.correct === "true";
    if(isCorrect){
        selectedBtn.classList.add("correct");
        score++;
    }else{
        selectedBtn.classList.add("incorrect");
    }
    Array.from(answerButtons.children).forEach(button =>{
        if(button.dataset.correct === "true"){
            button.classList.add("correct");
        }
        button.disabled = true;
    });
    nextButton.style.display = "block";
}


function handleNextButton(){
index++;
if(index < questions.length){
   showQuestion(); 
}else{
    showScore();
}

}


nextButton.addEventListener("click", ()=>{
if(index < questions.length ){
   handleNextButton();
}else{
    startQuiz();
}
});
startQuiz(); 