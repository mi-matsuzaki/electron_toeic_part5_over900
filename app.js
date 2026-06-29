(function () {
  'use strict';

  let state = {
    questions: [],
    current: 0,
    correct: 0,
    answered: false,
    categoryStats: {},
    totalCount: 30,
  };

  function shuffle(arr) {
    const a = [...arr];
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function getBestScore() {
    return parseInt(localStorage.getItem('toeic_best_score') || '0', 10);
  }

  function saveBestScore(score, total) {
    const pct = Math.round((score / total) * 100);
    const prev = parseInt(localStorage.getItem('toeic_best_pct') || '0', 10);
    if (pct > prev) {
      localStorage.setItem('toeic_best_pct', pct);
      localStorage.setItem('toeic_best_score', score);
      localStorage.setItem('toeic_best_total', total);
    }
  }

  function displayBestScore() {
    const best = localStorage.getItem('toeic_best_pct');
    const el = document.getElementById('best-score-display');
    el.textContent = best ? best + '%' : '--';
  }

  function showScreen(id) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    document.getElementById(id).classList.add('active');
  }

  function startQuiz() {
    const countSelect = document.getElementById('question-count-select');
    state.totalCount = parseInt(countSelect.value, 10);
    state.questions = shuffle(questions).slice(0, state.totalCount);
    state.current = 0;
    state.correct = 0;
    state.answered = false;
    state.categoryStats = {};
    showScreen('quiz-screen');
    renderQuestion();
  }

  function renderQuestion() {
    const q = state.questions[state.current];
    const total = state.questions.length;
    state.answered = false;

    document.getElementById('question-counter').textContent =
      `問題 ${state.current + 1} / ${total}`;
    document.getElementById('category-tag').textContent = q.category;
    document.getElementById('correct-count').textContent = state.correct;
    document.getElementById('progress-bar').style.width =
      `${((state.current) / total) * 100}%`;

    document.getElementById('question-text').textContent = q.sentence;

    // Shuffle option texts, reassign A–D labels
    const letters = ['A', 'B', 'C', 'D'];
    const correctText = q.options.find(o => o.startsWith(q.answer)).slice(3);
    const shuffledTexts = shuffle(q.options.map(o => o.slice(3)));
    const newCorrectLetter = letters[shuffledTexts.indexOf(correctText)];
    state.currentAnswer = newCorrectLetter;
    state.currentAnswerText = correctText;

    const optArea = document.getElementById('options-area');
    optArea.innerHTML = '';

    shuffledTexts.forEach((text, i) => {
      const letter = letters[i];
      const btn = document.createElement('button');
      btn.className = 'option-btn';
      btn.dataset.letter = letter;
      btn.innerHTML = `<span class="option-letter">${letter}</span><span>${text}</span>`;
      btn.addEventListener('click', () => selectAnswer(letter));
      optArea.appendChild(btn);
    });

    const expArea = document.getElementById('explanation-area');
    expArea.classList.add('hidden');
  }

  function selectAnswer(letter) {
    if (state.answered) return;
    state.answered = true;

    const q = state.questions[state.current];
    const isCorrect = letter === state.currentAnswer;

    if (isCorrect) {
      state.correct++;
    }

    // Track category stats
    const cat = q.category.split(':')[0].trim();
    if (!state.categoryStats[cat]) {
      state.categoryStats[cat] = { correct: 0, total: 0 };
    }
    state.categoryStats[cat].total++;
    if (isCorrect) state.categoryStats[cat].correct++;

    // Highlight options
    document.querySelectorAll('.option-btn').forEach(btn => {
      btn.disabled = true;
      const bl = btn.dataset.letter;
      if (bl === state.currentAnswer) {
        btn.classList.add('correct');
      } else if (bl === letter && !isCorrect) {
        btn.classList.add('wrong');
      }
    });

    // Show explanation
    const expArea = document.getElementById('explanation-area');
    const badge = document.getElementById('result-badge');
    badge.textContent = isCorrect ? '✓ 正解！' : '✗ 不正解';
    badge.className = 'result-badge ' + (isCorrect ? 'correct-badge' : 'wrong-badge');

    document.getElementById('translation-text').innerHTML = q.translation || '';
    document.getElementById('explanation-text').textContent = q.explanation;
    document.getElementById('correct-answer-text').textContent =
      `${state.currentAnswer}) ${state.currentAnswerText}`;

    document.getElementById('correct-count').textContent = state.correct;
    expArea.classList.remove('hidden');
    expArea.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  }

  function nextQuestion() {
    state.current++;
    if (state.current >= state.questions.length) {
      showResult();
    } else {
      renderQuestion();
      document.getElementById('quiz-screen').scrollTo(0, 0);
    }
  }

  function showResult() {
    saveBestScore(state.correct, state.questions.length);

    const pct = Math.round((state.correct / state.questions.length) * 100);
    document.getElementById('final-score-display').textContent = state.correct;
    document.getElementById('final-total').textContent = state.questions.length;
    document.getElementById('score-percentage').textContent = `${pct}%`;
    document.getElementById('progress-bar').style.width = '100%';

    const trophy = document.getElementById('result-trophy');
    let message = '';
    if (pct >= 90) {
      trophy.textContent = '🏆';
      message = '素晴らしい！900点突破レベルの実力を証明しました！';
    } else if (pct >= 75) {
      trophy.textContent = '🥈';
      message = 'あと一歩！弱点分野を集中的に復習しましょう。';
    } else if (pct >= 60) {
      trophy.textContent = '📚';
      message = '基礎固めが必要です。解説をしっかり復習してください。';
    } else {
      trophy.textContent = '💪';
      message = 'もう一度チャレンジ！解説を読んで実力アップを目指しましょう。';
    }
    document.getElementById('score-message').textContent = message;

    // Category breakdown
    const bd = document.getElementById('category-breakdown');
    bd.innerHTML = '';
    Object.entries(state.categoryStats).forEach(([cat, s]) => {
      const div = document.createElement('div');
      div.className = 'breakdown-item';
      div.innerHTML = `<span class="breakdown-category">${cat}</span><span class="breakdown-score">${s.correct}/${s.total}</span>`;
      bd.appendChild(div);
    });

    displayBestScore();
    showScreen('result-screen');
  }

  // Event listeners
  document.getElementById('start-btn').addEventListener('click', startQuiz);
  document.getElementById('next-btn').addEventListener('click', nextQuestion);
  document.getElementById('retry-btn').addEventListener('click', startQuiz);
  document.getElementById('home-btn').addEventListener('click', () => {
    displayBestScore();
    showScreen('start-screen');
  });

  // Init
  document.getElementById('total-questions-count').textContent = questions.length;
  displayBestScore();
})();
