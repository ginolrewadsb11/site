function StartScreen({ onStart, onOpenCheatsheet }) {
  return (
    <div className="start-screen">
      <div className="welcome-card">
        <div className="icon-large">📚</div>
        <h2>Добро пожаловать!</h2>
        <p className="description">
          Этот тест проверит ваши знания по законам Ньютона и основам динамики.
          Вы узнаете, насколько хорошо вы понимаете фундаментальные принципы физики.
        </p>
        
        <div className="test-info">
          <div className="info-item">
            <span className="info-icon">❓</span>
            <span className="info-text">20 вопросов в каждом варианте</span>
          </div>
          <div className="info-item">
            <span className="info-icon">✓</span>
            <span className="info-text">Множественный выбор</span>
          </div>
          <div className="info-item">
            <span className="info-icon">💡</span>
            <span className="info-text">Пояснения к ответам</span>
          </div>
        </div>

        <div className="cheatsheet-section">
          <p className="cheatsheet-hint">💡 Перед тестом полезно повторить материал!</p>
          <button className="btn btn-secondary btn-large" onClick={onOpenCheatsheet}>
            📖 Открыть памятку
          </button>
        </div>

        <div className="variants-section">
          <h3>Выберите вариант теста:</h3>
          <div className="variants-grid">
            <button className="variant-btn" onClick={() => onStart(0)}>
              <span className="variant-number">1</span>
              <span className="variant-name">Вариант 1</span>
              <span className="variant-description">Основы законов Ньютона</span>
            </button>
            <button className="variant-btn" onClick={() => onStart(1)}>
              <span className="variant-number">2</span>
              <span className="variant-name">Вариант 2</span>
              <span className="variant-description">Динамика и применение</span>
            </button>
            <button className="variant-btn" onClick={() => onStart(2)}>
              <span className="variant-number">3</span>
              <span className="variant-name">Вариант 3</span>
              <span className="variant-description">Расчётные задачи</span>
            </button>
            <button className="variant-btn" onClick={() => onStart(3)}>
              <span className="variant-number">4</span>
              <span className="variant-name">Вариант 4</span>
              <span className="variant-description">Практические примеры</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}

export default StartScreen
