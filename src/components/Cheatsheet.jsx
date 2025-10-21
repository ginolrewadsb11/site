function Cheatsheet({ onClose }) {
  return (
    <div className="cheatsheet-overlay" onClick={onClose}>
      <div className="cheatsheet-modal" onClick={(e) => e.stopPropagation()}>
        <button className="close-btn" onClick={onClose}>✕</button>
        
        <h2 className="cheatsheet-title">📖 Памятка: Законы Ньютона и Динамика</h2>
        
        <div className="cheatsheet-content">
          {/* Законы Ньютона */}
          <section className="cheatsheet-section">
            <h3>⚖️ Законы Ньютона</h3>
            
            <div className="law-card">
              <div className="law-header">
                <span className="law-number">1</span>
                <h4>Первый закон Ньютона (Закон инерции)</h4>
              </div>
              <div className="law-content">
                <p className="law-definition">
                  <strong>Формулировка:</strong> Тело сохраняет состояние покоя или равномерного прямолинейного движения, пока на него не подействует внешняя сила.
                </p>
                <div className="law-example">
                  <span className="example-icon">💡</span>
                  <div>
                    <strong>Простой пример:</strong> Когда автобус резко тормозит, пассажиры наклоняются вперёд. Почему? 
                    Автобус остановился, а тело пассажира по инерции продолжает двигаться вперёд, как ехал автобус.
                  </div>
                </div>
                <div className="law-example">
                  <span className="example-icon">🎯</span>
                  <div>
                    <strong>Ещё пример:</strong> Книга лежит на столе и никуда не движется, пока её не толкнуть. 
                    Это инерция покоя - тело "хочет" оставаться в покое.
                  </div>
                </div>
              </div>
            </div>

            <div className="law-card">
              <div className="law-header">
                <span className="law-number">2</span>
                <h4>Второй закон Ньютона (Основной закон динамики)</h4>
              </div>
              <div className="law-content">
                <div className="formula-box">
                  <span className="formula-label">Формула:</span>
                  <span className="formula-main">F = ma</span>
                </div>
                <div className="formula-details">
                  <div className="formula-item">
                    <strong>F</strong> — Сила (Ньютон, Н)
                  </div>
                  <div className="formula-item">
                    <strong>m</strong> — Масса тела (килограмм, кг)
                  </div>
                  <div className="formula-item">
                    <strong>a</strong> — Ускорение (м/с²)
                  </div>
                </div>
                <p className="law-definition">
                  <strong>Формулировка:</strong> Ускорение тела прямо пропорционально силе, действующей на тело, и обратно пропорционально его массе.
                </p>
                <div className="law-example">
                  <span className="example-icon">💡</span>
                  <div>
                    <strong>Простой пример:</strong> Чтобы разогнать тяжёлый грузовик, нужна большая сила. 
                    А лёгкий велосипед разогнать легко. Почему? У грузовика масса больше, значит нужна большая сила для того же ускорения!
                  </div>
                </div>
                <div className="law-example">
                  <span className="example-icon">🎯</span>
                  <div>
                    <strong>Задача:</strong> Если толкнуть тележку силой 10 Н, а её масса 2 кг, то ускорение будет: 
                    a = F/m = 10/2 = 5 м/с². Чем сильнее толкаешь - тем быстрее разгоняется!
                  </div>
                </div>
              </div>
            </div>

            <div className="law-card">
              <div className="law-header">
                <span className="law-number">3</span>
                <h4>Третий закон Ньютона (Действие и противодействие)</h4>
              </div>
              <div className="law-content">
                <div className="formula-box">
                  <span className="formula-label">Формула:</span>
                  <span className="formula-main">F₁ = -F₂</span>
                </div>
                <p className="law-definition">
                  <strong>Формулировка:</strong> На каждое действие существует равное по величине и противоположное по направлению противодействие.
                </p>
                <div className="law-example">
                  <span className="example-icon">💡</span>
                  <div>
                    <strong>Простой пример:</strong> Когда ты отталкиваешься ногой от земли при прыжке, земля тоже "отталкивает" тебя с такой же силой вверх! 
                    Ты толкаешь землю вниз → земля толкает тебя вверх.
                  </div>
                </div>
                <div className="law-example">
                  <span className="example-icon">🎯</span>
                  <div>
                    <strong>Ещё пример:</strong> Ракета выбрасывает газы вниз (действие), 
                    и газы толкают ракету вверх (противодействие). Вот почему ракета летит!
                  </div>
                </div>
                <div className="law-example">
                  <span className="example-icon">🚣</span>
                  <div>
                    <strong>И ещё:</strong> Когда гребёшь веслом, ты толкаешь воду назад, а вода толкает лодку вперёд.
                  </div>
                </div>
              </div>
            </div>
          </section>

          {/* Таблица формул */}
          <section className="cheatsheet-section">
            <h3>📊 Основные формулы</h3>
            
            <div className="formulas-table">
              <table>
                <thead>
                  <tr>
                    <th>Формула</th>
                    <th>Что находим</th>
                    <th>Единицы измерения</th>
                  </tr>
                </thead>
                <tbody>
                  <tr>
                    <td className="formula-cell">F = ma</td>
                    <td>Сила</td>
                    <td>Ньютон (Н)</td>
                  </tr>
                  <tr>
                    <td className="formula-cell">a = F/m</td>
                    <td>Ускорение</td>
                    <td>м/с²</td>
                  </tr>
                  <tr>
                    <td className="formula-cell">m = F/a</td>
                    <td>Масса</td>
                    <td>килограмм (кг)</td>
                  </tr>
                  <tr>
                    <td className="formula-cell">F = F₁ + F₂</td>
                    <td>Равнодействующая сила (в одном направлении)</td>
                    <td>Ньютон (Н)</td>
                  </tr>
                  <tr>
                    <td className="formula-cell">F = F₁ - F₂</td>
                    <td>Равнодействующая сила (в противоположных направлениях)</td>
                    <td>Ньютон (Н)</td>
                  </tr>
                </tbody>
              </table>
            </div>
          </section>

          {/* Важные понятия */}
          <section className="cheatsheet-section">
            <h3>📚 Важные понятия</h3>
            
            <div className="concepts-grid">
              <div className="concept-card">
                <h4>Инерция</h4>
                <p>Свойство тела сохранять свою скорость (или покой), если на него не действуют силы.</p>
                <div className="concept-note">
                  <strong>Запомни:</strong> Чем больше масса → тем больше инерция → тем труднее изменить скорость.
                </div>
              </div>

              <div className="concept-card">
                <h4>Масса</h4>
                <p>Мера инертности тела. Показывает, насколько тело "сопротивляется" изменению скорости.</p>
                <div className="concept-note">
                  <strong>Запомни:</strong> Масса не зависит от места (одинакова на Земле и в космосе).
                </div>
              </div>

              <div className="concept-card">
                <h4>Сила</h4>
                <p>Векторная величина - причина изменения скорости тела или его деформации.</p>
                <div className="concept-note">
                  <strong>Запомни:</strong> Сила имеет направление! Важно куда толкаешь.
                </div>
              </div>

              <div className="concept-card">
                <h4>Ускорение</h4>
                <p>Векторная величина, показывает как быстро изменяется скорость тела.</p>
                <div className="concept-note">
                  <strong>Запомни:</strong> Если ускорение = 0, то скорость не меняется (движение равномерное или покой).
                </div>
              </div>

              <div className="concept-card">
                <h4>Равнодействующая сила</h4>
                <p>Одна сила, которая заменяет действие всех сил, действующих на тело.</p>
                <div className="concept-note">
                  <strong>Запомни:</strong> Если равнодействующая = 0, то тело не ускоряется.
                </div>
              </div>

              <div className="concept-card">
                <h4>Динамика</h4>
                <p>Раздел физики, изучающий движение тел и причины этого движения (силы).</p>
                <div className="concept-note">
                  <strong>Запомни:</strong> Динамика отвечает на вопрос "ПОЧЕМУ тело движется?"
                </div>
              </div>
            </div>
          </section>

          {/* Советы для решения задач */}
          <section className="cheatsheet-section">
            <h3>💪 Советы для решения задач</h3>
            
            <div className="tips-list">
              <div className="tip-item">
                <span className="tip-number">1</span>
                <div className="tip-content">
                  <strong>Определи, что дано и что найти</strong>
                  <p>Выпиши все данные из условия задачи</p>
                </div>
              </div>
              
              <div className="tip-item">
                <span className="tip-number">2</span>
                <div className="tip-content">
                  <strong>Выбери нужную формулу</strong>
                  <p>F = ma, a = F/m или m = F/a</p>
                </div>
              </div>
              
              <div className="tip-item">
                <span className="tip-number">3</span>
                <div className="tip-content">
                  <strong>Подставь числа</strong>
                  <p>Проверь, чтобы все единицы были в СИ (кг, м, с, Н)</p>
                </div>
              </div>
              
              <div className="tip-item">
                <span className="tip-number">4</span>
                <div className="tip-content">
                  <strong>Реши и проверь</strong>
                  <p>Посмотри на ответ - он логичен?</p>
                </div>
              </div>
            </div>
          </section>
        </div>

        <button className="btn btn-primary btn-large close-cheatsheet-btn" onClick={onClose}>
          Закрыть памятку
        </button>
      </div>
    </div>
  )
}

export default Cheatsheet

