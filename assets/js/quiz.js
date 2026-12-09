document.addEventListener('DOMContentLoaded', () => {
  const bank = [
    {
      q: '¿En qué fecha inició sus funciones el Instituto Superior Agrícola de Ciego de Ávila (ISACA)?',
      options: [
        { text: '18 de septiembre de 1978', correct: true },
        { text: '27 de noviembre de 1996', correct: false },
        { text: '10 de octubre de 1980', correct: false }
      ],
      note: 'El ISACA abrió sus aulas el 18 de septiembre de 1978.'
    },
    {
      q: '¿En qué fecha se constituyó la Universidad de Ciego de Ávila “Máximo Gómez Báez” (UNICA)?',
      options: [
        { text: '27 de noviembre de 1996', correct: true },
        { text: '18 de septiembre de 1978', correct: false },
        { text: '15 de enero de 1990', correct: false }
      ],
      note: 'La proclamación como Universidad de Ciego de Ávila ocurrió el 27 de noviembre de 1996.'
    },
    {
      q: '¿En qué vía se encuentra la sede central de la UNICA?',
      options: [
        { text: 'Carretera de Morón, km 9½', correct: true },
        { text: 'Carretera Central, km 4', correct: false },
        { text: 'Avenida de los Mártires', correct: false }
      ],
      note: 'La sede central está situada en la Carretera de Morón, kilómetro 9½.'
    },
    {
      q: '¿Cuál es el lema institucional de la UNICA?',
      options: [
        { text: '“Sacrificio, estudio y responsabilidad”', correct: true },
        { text: '“Ciencia, surco y futuro”', correct: false },
        { text: '“Trabajo, técnica y progreso”', correct: false }
      ],
      note: 'Su lema es “Sacrificio, estudio y responsabilidad”.'
    }
  ];

  function shuffle(list) {
    const arr = list.slice();
    for (let i = arr.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [arr[i], arr[j]] = [arr[j], arr[i]];
    }
    return arr;
  }

  const progressEl = document.getElementById('quizProgress');
  const questionEl = document.getElementById('quizQuestion');
  const optionsEl = document.getElementById('quizOptions');
  const feedbackEl = document.getElementById('quizFeedback');
  const scoreEl = document.getElementById('quizScoreText');
  const nextBtn = document.getElementById('btnNextQuestion');

  if (!progressEl || !questionEl || !optionsEl || !nextBtn) return;

  let index = 0;
  let score = 0;
  let answered = false;

  function renderQuestion() {
    answered = false;
    nextBtn.disabled = true;
    feedbackEl.textContent = '';

    if (index >= bank.length) {
      progressEl.textContent = 'Resultado final';
      questionEl.textContent = `Completaste las ${bank.length} preguntas con ${score} aciertos.`;
      optionsEl.innerHTML = '';
      nextBtn.textContent = 'Volver a empezar';
      nextBtn.disabled = false;
      return;
    }

    const item = bank[index];
    progressEl.textContent = `Pregunta ${index + 1} de ${bank.length}`;
    questionEl.textContent = item.q;
    optionsEl.innerHTML = '';
    nextBtn.textContent = index === bank.length - 1 ? 'Ver resultado' : 'Siguiente pregunta';

    const mixedOptions = shuffle(item.options);
    mixedOptions.forEach((opt) => {
      const btn = document.createElement('button');
      btn.type = 'button';
      btn.className = 'quiz-option';
      btn.textContent = opt.text;

      btn.addEventListener('click', () => {
        if (answered) return;
        answered = true;
        nextBtn.disabled = false;

        if (opt.correct) {
          btn.classList.add('is-correct');
          score++;
          scoreEl.textContent = `Aciertos: ${score}`;
        } else {
          btn.classList.add('is-wrong');
          Array.from(optionsEl.children).forEach((child, idx) => {
            if (mixedOptions[idx].correct) child.classList.add('is-correct');
          });
        }
        feedbackEl.textContent = item.note;
      });

      optionsEl.appendChild(btn);
    });
  }

  nextBtn.addEventListener('click', () => {
    if (index >= bank.length) {
      index = 0;
      score = 0;
      scoreEl.textContent = 'Aciertos: 0';
    } else {
      index++;
    }
    renderQuestion();
  });

  renderQuestion();
});
