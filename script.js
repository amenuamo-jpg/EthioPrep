const questions = [
  {
    question: 'Solve 2x + 3 = 11.',
    options: ['x = 3', 'x = 4', 'x = 5', 'x = 7'],
    answer: 1,
    explanation: 'Subtract 3 from both sides, then divide by 2: x = 4.'
  },
  {
    question: 'What is the derivative of f(x) = x²?',
    options: ['2x', 'x', 'x²', '2'],
    answer: 0,
    explanation: 'Using the power rule, the derivative of x² is 2x.'
  }
];

const questionText = document.getElementById('question-text');
const optionsContainer = document.getElementById('options-container');
const feedbackText = document.getElementById('feedback-text');
const scoreDisplay = document.getElementById('score-display');
const nextButton = document.getElementById('next-btn');

if (!questionText || !optionsContainer || !feedbackText || !scoreDisplay || !nextButton) {
  throw new Error('Quiz markup is incomplete. Check the quiz element IDs in index.html.');
}

let currentQuestionIndex = 0;
let score = 0;
let answered = false;
let complete = false;

function renderQuestion() {
  const currentQuestion = questions[currentQuestionIndex];

  questionText.textContent = `Question ${currentQuestionIndex + 1} of ${questions.length}: ${currentQuestion.question}`;
  optionsContainer.replaceChildren();
  feedbackText.textContent = '';
  scoreDisplay.textContent = `Score: ${score} / ${questions.length}`;
  nextButton.textContent = currentQuestionIndex === questions.length - 1
    ? 'Finish Quiz'
    : 'Next Question →';
  nextButton.disabled = true;
  answered = false;

  currentQuestion.options.forEach((option, index) => {
    const optionButton = document.createElement('button');
    optionButton.type = 'button';
    optionButton.className = 'btn btn-outline-secondary text-start';
    optionButton.textContent = option;
    optionButton.addEventListener('click', () => selectAnswer(index));
    optionsContainer.append(optionButton);
  });
}

function selectAnswer(selectedIndex) {
  if (answered) {
    return;
  }

  answered = true;
  const currentQuestion = questions[currentQuestionIndex];
  const isCorrect = selectedIndex === currentQuestion.answer;

  if (isCorrect) {
    score += 1;
  }

  Array.from(optionsContainer.children).forEach((button, index) => {
    button.disabled = true;

    if (index === currentQuestion.answer) {
      button.classList.remove('btn-outline-secondary');
      button.classList.add('btn-success');
    } else if (index === selectedIndex) {
      button.classList.remove('btn-outline-secondary');
      button.classList.add('btn-danger');
    }
  });

  feedbackText.textContent = `${isCorrect ? 'Correct!' : 'Not quite.'} ${currentQuestion.explanation}`;
  scoreDisplay.textContent = `Score: ${score} / ${questions.length}`;
  nextButton.disabled = false;
}

function advanceQuiz() {
  if (complete) {
    currentQuestionIndex = 0;
    score = 0;
    complete = false;
    renderQuestion();
    return;
  }

  if (!answered) {
    return;
  }

  if (currentQuestionIndex < questions.length - 1) {
    currentQuestionIndex += 1;
    renderQuestion();
    return;
  }

  complete = true;
  feedbackText.textContent = `Quiz complete! Your final score is ${score} / ${questions.length}.`;
  nextButton.textContent = 'Try Again';
}

nextButton.addEventListener('click', advanceQuiz);
renderQuestion();