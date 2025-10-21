function Results({ score, totalQuestions, userAnswers, questions, onRestart, variantNumber }) {
  const percentage = Math.round((score / totalQuestions) * 100)
  
  const getGrade = () => {
    if (percentage >= 90) return { text: 'Отлично!', icon: '🏆', color: 'gold' }
    if (percentage >= 75) return { text: 'Хорошо!', icon: '🎉', color: 'green' }
    if (percentage >= 60) return { text: 'Удовлетворительно', icon: '👍', color: 'blue' }
    return { text: 'Нужно подучить', icon: '📖', color: 'orange' }
  }

  const grade = getGrade()

  return (
    <div className="results-screen">
      <div className="results-card">
        <div className="variant-badge">Вариант {variantNumber}</div>
        
        <div className={`results-icon ${grade.color}`}>
          {grade.icon}
        </div>
        
        <h2>{grade.text}</h2>
        
        <div className="score-display">
          <div className="score-circle">
            <div className="score-number">{score}</div>
            <div className="score-total">из {totalQuestions}</div>
          </div>
          <div className="score-percentage">{percentage}%</div>
        </div>

        <div className="results-summary">
          <div className="summary-item">
            <span className="summary-icon correct">✓</span>
            <span>Правильных ответов: {score}</span>
          </div>
          <div className="summary-item">
            <span className="summary-icon incorrect">✗</span>
            <span>Неправильных ответов: {totalQuestions - score}</span>
          </div>
        </div>

        <div className="detailed-results">
          <h3>Детальные результаты:</h3>
          {questions.map((question, index) => {
            const userAnswer = userAnswers[index]
            const isCorrect = userAnswer && userAnswer.isCorrect
            
            return (
              <div key={question.id} className={`result-item ${isCorrect ? 'correct' : 'incorrect'}`}>
                <div className="result-item-header">
                  <span className="result-item-number">
                    {isCorrect ? '✓' : '✗'} Вопрос {index + 1}
                  </span>
                </div>
                <p className="result-item-question">{question.question}</p>
                <div className="result-item-answer">
                  {userAnswer && (
                    <>
                      <p className={!isCorrect ? 'answer-wrong' : ''}>
                        <strong>Ваш ответ:</strong> {question.options[userAnswer.selected]}
                      </p>
                      {!isCorrect && (
                        <p className="answer-correct">
                          <strong>Правильный ответ:</strong> {question.options[question.correct]}
                        </p>
                      )}
                    </>
                  )}
                </div>
              </div>
            )
          })}
        </div>

        <button className="btn btn-primary btn-large" onClick={onRestart}>
          Пройти тест заново
        </button>
      </div>
    </div>
  )
}

export default Results

