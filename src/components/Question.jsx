function Question({ 
  question, 
  questionNumber, 
  totalQuestions, 
  onAnswer, 
  onNext, 
  showExplanation,
  userAnswer 
}) {
  const handleOptionClick = (index) => {
    if (!showExplanation) {
      onAnswer(index)
    }
  }

  const getOptionClass = (index) => {
    if (!showExplanation) {
      return 'option'
    }
    
    if (index === question.correct) {
      return 'option option-correct'
    }
    
    if (userAnswer && userAnswer.selected === index && !userAnswer.isCorrect) {
      return 'option option-incorrect'
    }
    
    return 'option option-disabled'
  }

  const progress = (questionNumber / totalQuestions) * 100

  return (
    <div className="question-screen">
      <div className="progress-bar">
        <div className="progress-fill" style={{ width: `${progress}%` }}></div>
      </div>
      
      <div className="question-counter">
        Вопрос {questionNumber} из {totalQuestions}
      </div>

      <div className="question-card">
        <h2 className="question-text">{question.question}</h2>

        <div className="options-grid">
          {question.options.map((option, index) => (
            <button
              key={index}
              className={getOptionClass(index)}
              onClick={() => handleOptionClick(index)}
              disabled={showExplanation}
            >
              <span className="option-letter">
                {String.fromCharCode(65 + index)}
              </span>
              <span className="option-text">{option}</span>
              {showExplanation && index === question.correct && (
                <span className="option-icon">✓</span>
              )}
              {showExplanation && userAnswer && userAnswer.selected === index && !userAnswer.isCorrect && (
                <span className="option-icon">✗</span>
              )}
            </button>
          ))}
        </div>

        {showExplanation && (
          <div className="explanation">
            <div className="explanation-header">
              {userAnswer && userAnswer.isCorrect ? (
                <span className="result-badge result-correct">✓ Правильно!</span>
              ) : (
                <span className="result-badge result-incorrect">✗ Неправильно</span>
              )}
            </div>
            <p className="explanation-text">
              <strong>Пояснение:</strong> {question.explanation}
            </p>
            <button className="btn btn-primary" onClick={onNext}>
              {questionNumber < totalQuestions ? 'Следующий вопрос →' : 'Посмотреть результаты'}
            </button>
          </div>
        )}
      </div>
    </div>
  )
}

export default Question

