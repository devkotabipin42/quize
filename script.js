const questions = [
  {
    question: 'Which is the largest animal in the world?',
    answer: [
      { text: 'Shark', correct: false },
      { text: 'Blue whale', correct: true },
      { text: 'Elephant', correct: false },
      { text: 'Giraffe', correct: false },
    ],
  },
  {
    question: 'Which planet is known as the Red Planet?',
    answer: [
      { text: 'Earth', correct: false },
      { text: 'Mars', correct: true },
      { text: 'Jupiter', correct: false },
      { text: 'Venus', correct: false },
    ],
  },
  {
    question: 'What is the capital city of Japan?',
    answer: [
      { text: 'Kyoto', correct: false },
      { text: 'Osaka', correct: false },
      { text: 'Tokyo', correct: true },
      { text: 'Nagoya', correct: false },
    ],
  },
  {
    question: 'Which gas do plants absorb from the atmosphere?',
    answer: [
      { text: 'Oxygen', correct: false },
      { text: 'Nitrogen', correct: false },
      { text: 'Carbon dioxide', correct: true },
      { text: 'Hydrogen', correct: false },
    ],
  },
  {
    question: 'How many continents are there on Earth?',
    answer: [
      { text: '5', correct: false },
      { text: '6', correct: false },
      { text: '7', correct: true },
      { text: '8', correct: false },
    ],
  },
   ];

const questionElement = document.getElementById('question')
const answerButtons = document.getElementById('answer-buttons')
const nextButton = document.getElementById('next-btn')

let currentQuestionIndex = 0
let score = 0

function startQuiz (){
  console.log('startQuiz')
  currentQuestionIndex=0
  score=0
  nextButton.innerHTML= 'Next'
  showQuestion()
}

function showQuestion(){
  resetState()
  console.log('showQuestion called')
  let currentQuestion = questions[currentQuestionIndex]
  let questionNo = currentQuestionIndex + 1
  questionElement.innerHTML= questionNo + '. '+ currentQuestion.question

  currentQuestion.answer.forEach(answer =>{
    const button = document.createElement('button')
    button.innerHTML= answer.text
    button.classList.add('btn')
    answerButtons.appendChild(button)
    if (answer.correct){
      button.dataset.correct = answer.correct
    }
    button.addEventListener('click',selectAnswer)
  })
}

function resetState(){
  nextButton.style.display = 'none'
  while(answerButtons.firstChild){
    answerButtons.removeChild(answerButtons.firstChild)
  }
}

function selectAnswer(e) {
  const selectedBtn = e.target
  const isCorrect = selectedBtn.dataset.correct === 'true'
  if(isCorrect) {
    selectedBtn.classList.add('correct')
  }else {
    selectedBtn.classList.add('incorrect')
  }
  Array.from(answerButtons.children).forEach(button =>{
    if(button.dataset.correct ==='true'){
      button.classList.add('correct')
    }
    button.disabled = true
  })
  nextButton.style.display = 'block'
}
function showScore(){
  resetState()
  questionElement.innerHTML= `your scored ${score} out of ${questions.length}`
  nextButton.innerHTML= 'play Again'
  nextButton.style.display ='block'
}

function handleNextButton(){
  currentQuestionIndex++
  if(currentQuestionIndex < questions.length){
    showQuestion()
  }else {
    showScore()
  }
}

nextButton.addEventListener('click',()=> {
  if(currentQuestionIndex< questions.length){
    handleNextButton()
  }else {
    startQuiz()
  }
})

startQuiz ()
