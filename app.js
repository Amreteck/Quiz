// Quiz single-page app logic. Data comes from QUESTIONS in questions.js.
(function () {
  const $ = (id) => document.getElementById(id);

  const screens = {
    start: $("start-screen"),
    quiz: $("quiz-screen"),
    results: $("results-screen"),
  };

  const state = {
    order: [],      // shuffled question objects for this round
    index: 0,       // current question index
    score: 0,
    answered: false,
    history: [],    // { question, chosen, correct }
  };

  function shuffle(arr) {
    const a = arr.slice();
    for (let i = a.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [a[i], a[j]] = [a[j], a[i]];
    }
    return a;
  }

  function showScreen(name) {
    Object.entries(screens).forEach(([key, el]) => {
      el.hidden = key !== name;
    });
  }

  function startQuiz() {
    state.order = shuffle(QUESTIONS);
    state.index = 0;
    state.score = 0;
    state.history = [];
    showScreen("quiz");
    renderQuestion();
  }

  function renderQuestion() {
    const q = state.order[state.index];
    state.answered = false;

    $("progress").textContent = `Question ${state.index + 1} of ${state.order.length}`;
    $("score-live").textContent = `Score: ${state.score}`;
    $("question-text").textContent = q.question;
    $("feedback").textContent = "";
    $("next-btn").hidden = true;

    const answersEl = $("answers");
    answersEl.innerHTML = "";
    shuffle([q.correct, ...q.incorrect]).forEach((text) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "answer-btn";
      btn.textContent = text;
      btn.addEventListener("click", () => selectAnswer(btn, text));
      answersEl.appendChild(btn);
    });
  }

  function selectAnswer(btn, chosen) {
    if (state.answered) return;
    state.answered = true;

    const q = state.order[state.index];
    const isCorrect = chosen === q.correct;
    if (isCorrect) state.score++;
    state.history.push({ question: q.question, chosen, correct: q.correct });

    document.querySelectorAll(".answer-btn").forEach((b) => {
      b.disabled = true;
      if (b.textContent === q.correct) b.classList.add("correct");
    });
    if (!isCorrect) btn.classList.add("incorrect");

    $("feedback").textContent = isCorrect
      ? "Correct!"
      : `Wrong — the answer was "${q.correct}".`;
    $("score-live").textContent = `Score: ${state.score}`;

    const isLast = state.index === state.order.length - 1;
    $("next-btn").textContent = isLast ? "See Results" : "Next";
    $("next-btn").hidden = false;
  }

  function nextQuestion() {
    state.index++;
    if (state.index < state.order.length) {
      renderQuestion();
    } else {
      showResults();
    }
  }

  function showResults() {
    const total = state.order.length;
    const pct = Math.round((state.score / total) * 100);
    $("final-score").textContent = `You scored ${state.score} out of ${total} (${pct}%).`;

    let message;
    if (pct === 100) message = "Perfect! You know Mohammad inside and out.";
    else if (pct >= 70) message = "Great job — you know Mohammad well!";
    else if (pct >= 40) message = "Not bad, but there's more to learn about Mohammad.";
    else message = "Looks like you and Mohammad need to catch up!";
    $("final-message").textContent = message;

    const review = $("review");
    review.innerHTML = "";
    state.history.forEach((h) => {
      const li = document.createElement("li");
      const ok = h.chosen === h.correct;
      li.textContent = ok
        ? `${h.question} — ✔ ${h.correct}`
        : `${h.question} — ✘ you said "${h.chosen}", answer: "${h.correct}"`;
      review.appendChild(li);
    });

    showScreen("results");
  }

  $("question-count").textContent = QUESTIONS.length;
  $("start-btn").addEventListener("click", startQuiz);
  $("next-btn").addEventListener("click", nextQuestion);
  $("restart-btn").addEventListener("click", startQuiz);
})();
