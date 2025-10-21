import { useState } from 'react'
import { allVariants } from './data/questions'
import StartScreen from './components/StartScreen'
import Question from './components/Question'
import Results from './components/Results'
import Cheatsheet from './components/Cheatsheet'

function App() {
  const [gameState, setGameState] = useState('start') // start, quiz, results, cheatsheet
  const [selectedVariant, setSelectedVariant] = useState(0)
  const [currentQuestion, setCurrentQuestion] = useState(0)
  const [score, setScore] = useState(0)
  const [userAnswers, setUserAnswers] = useState([])
  const [showExplanation, setShowExplanation] = useState(false)

  const currentQuestions = allVariants[selectedVariant]

  const startQuiz = (variantIndex) => {
    setSelectedVariant(variantIndex)
    setGameState('quiz')
    setCurrentQuestion(0)
    setScore(0)
    setUserAnswers([])
    setShowExplanation(false)
  }

  const openCheatsheet = () => {
    setGameState('cheatsheet')
  }

  const closeCheatsheet = () => {
    setGameState('start')
  }

  const handleAnswer = (selectedOption) => {
    const isCorrect = selectedOption === currentQuestions[currentQuestion].correct
    
    setUserAnswers([
      ...userAnswers,
      {
        questionId: currentQuestions[currentQuestion].id,
        selected: selectedOption,
        correct: currentQuestions[currentQuestion].correct,
        isCorrect
      }
    ])

    if (isCorrect) {
      setScore(score + 1)
    }

    setShowExplanation(true)
  }

  const nextQuestion = () => {
    setShowExplanation(false)
    
    if (currentQuestion + 1 < currentQuestions.length) {
      setCurrentQuestion(currentQuestion + 1)
    } else {
      setGameState('results')
    }
  }

  const restartQuiz = () => {
    setGameState('start')
    setCurrentQuestion(0)
    setScore(0)
    setUserAnswers([])
    setShowExplanation(false)
  }

  return (
    <div className="app">
      <div className="container">
        <header className="header">
          <h1>⚛️ Законы Ньютона и Динамика</h1>
          <p className="subtitle">Проверь свои знания по физике</p>
        </header>

        {gameState === 'start' && (
          <StartScreen 
            onStart={startQuiz}
            onOpenCheatsheet={openCheatsheet}
          />
        )}

        {gameState === 'cheatsheet' && (
          <Cheatsheet onClose={closeCheatsheet} />
        )}

        {gameState === 'quiz' && (
          <Question
            question={currentQuestions[currentQuestion]}
            questionNumber={currentQuestion + 1}
            totalQuestions={currentQuestions.length}
            onAnswer={handleAnswer}
            onNext={nextQuestion}
            showExplanation={showExplanation}
            userAnswer={userAnswers[currentQuestion]}
          />
        )}

        {gameState === 'results' && (
          <Results
            score={score}
            totalQuestions={currentQuestions.length}
            userAnswers={userAnswers}
            questions={currentQuestions}
            onRestart={restartQuiz}
            variantNumber={selectedVariant + 1}
          />
        )}
      </div>
    </div>
  )
}

export default App
