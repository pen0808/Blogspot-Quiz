//<script>
const questionElement = document.getElementById('question-text');
const answerButtonsElement = document.getElementById('answer-buttons');
const progressBar = document.getElementById('progress-bar');
const resultScreen = document.getElementById('result-screen');
const questionBox = document.getElementById('question-box');
const scoreText = document.getElementById('score-text');

let currentQuestionIndex, score;

// 1. ADD YOUR QUESTIONS HERE
const questions = [
  {
      question: '1.  Which planet is known as the "Red Planet"?',
      answers: [
          { text: 'Mars', correct: true },
          { text: 'Venus', correct: false },
          { text: 'Jupiter', correct: false },
          { text: 'Saturn', correct: false }
      ]
  },
  {
      question: '2.  What is the capital of France?',
      answers: [
          { text: 'Berlin', correct: false },
          { text: 'Paris', correct: true },
          { text: 'Madrid', correct: false },
          { text: 'Rome', correct: false }
      ]
  },
  {
      question: '3.  What is the capital of Nigeria?',
      answers: [
          { text: 'Accra', correct: false },
          { text: 'Cairo', correct: false },
          { text: 'Abuja', correct: true },
          { text: 'Rome', correct: false }
      ]
  },
  {
      question: '4.  What is the capital of China?',
      answers: [
          { text: 'Beijing', correct: true },
          { text: 'Tokyo', correct: false },
          { text: 'Vienna', correct: false },
          { text: 'Dodoma ', correct: false }
      ]
  },
  {
      question: '5.  What is the capital of Switzerland?',
      answers: [
          { text: 'Astana', correct: false },
          { text: 'Sofia', correct: false },
          { text: 'Nassau', correct: false },
          { text: 'Bern', correct: true }
      ]
  },
  {
      question: '6.  What is the capital of Costa Rica?',
      answers: [
          { text: 'Tallinn', correct: false },
          { text: 'San José', correct: true },
          { text: 'Apia', correct: false },
          { text: 'Santiago', correct: false }
      ]
  },
  {
      question: '2.  What is the capital of France?',
      answers: [
          { text: 'Berlin', correct: false },
          { text: 'Paris', correct: true },
          { text: 'Madrid', correct: false },
          { text: 'Rome', correct: false }
      ]
  },
  {
      question: '3.  What is the capital of Nigeria?',
      answers: [
          { text: 'Accra', correct: false },
          { text: 'Cairo', correct: false },
          { text: 'Abuja', correct: true },
          { text: 'Rome', correct: false }
      ]
  },
  {
      question: '4.  What is the capital of China?',
      answers: [
          { text: 'Beijing', correct: true },
          { text: 'Tokyo', correct: false },
          { text: 'Vienna', correct: false },
          { text: 'Dodoma ', correct: false }
      ]
  },
  {
      question: '5.  What is the capital of Switzerland?',
      answers: [
          { text: 'Astana', correct: false },
          { text: 'Sofia', correct: false },
          { text: 'Nassau', correct: false },
          { text: 'Bern', correct: true }
      ]
  }

];

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    resultScreen.classList.add('hide');
    questionBox.classList.remove('hide');
    showQuestion();
}

function showQuestion() {
    resetState();
    let currentQuestion = questions[currentQuestionIndex];
    questionElement.innerText = currentQuestion.question;
    
    // Update Progress
    progressBar.style.width = ((currentQuestionIndex) / questions.length) * 100 + '%';

    currentQuestion.answers.forEach(answer => {
        const button = document.createElement('button');
        button.innerText = answer.text;
        button.classList.add('btn');
        if (answer.correct) { button.dataset.correct = answer.correct; }
        button.addEventListener('click', selectAnswer);
        answerButtonsElement.appendChild(button);
    });
}

function resetState() {
    while (answerButtonsElement.firstChild) {
        answerButtonsElement.removeChild(answerButtonsElement.firstChild);
    }
}

function selectAnswer(e) {
    const selectedButton = e.target;
    const isCorrect = selectedButton.dataset.correct === 'true';
    if (isCorrect) {
        score++;
        selectedButton.classList.add('correct');
    } else {
        selectedButton.classList.add('wrong');
    }
    
    // Short delay before next question for "feel"
    setTimeout(() => {
        currentQuestionIndex++;
        if (currentQuestionIndex < questions.length) {
            showQuestion();
        } else {
            showResult();
        }
    }, 600);
}

function showResult() {
    progressBar.style.width = '100%';
    questionBox.classList.add('hide');
    resultScreen.classList.remove('hide');
    scoreText.innerText = `You scored ${score} out of ${questions.length}!`;
}

// Initialize
startQuiz();
//</script>