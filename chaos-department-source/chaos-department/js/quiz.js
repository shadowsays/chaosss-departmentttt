const questions = [
  { q: 'If a penguin walked into your room, what would you do?', a: ['Ask if it pays rent', 'Give it a tiny hat', 'Assume it knows the Wi-Fi password'], replies: ['Financially responsible. Suspiciously.', 'Correct. Fashion comes first.', 'The department is concerned by this logic.'] },
  { q: 'You have one superpower. Pick wisely.', a: ['Teleport, but only to snack places', 'Understand what cats are thinking', 'Pause time for one extra nap'], replies: ['A snack-based superhero. Respect.', 'Dangerous knowledge. We support it.', 'Finally, a practical genius.'] },
  { q: 'Your brain at 2 AM is probably...', a: ['Replaying a conversation from 2019', 'Planning a business with a raccoon', 'Playing 14 songs at once'], replies: ['The replay button needs supervision.', 'We would invest in this business.', 'A very busy operating system.'] },
  { q: 'Choose your official department title.', a: ['Minister of Masti', 'Chief Executive of Nonsense', 'Supreme Commander of Vibes'], replies: ['A prestigious appointment.', 'The board has approved this chaos.', 'Please accept your imaginary badge.'] }
];
let current = 0;
let bonus = 0;
const questionText = document.getElementById('questionText');
const answerList = document.getElementById('answerList');
const quizCount = document.getElementById('quizCount');
const quizDots = document.getElementById('quizDots');
const feedback = document.getElementById('quizFeedback');

function renderQuestion() {
  const item = questions[current];
  questionText.textContent = item.q;
  quizCount.textContent = `QUESTION 0${current + 1} / 04`;
  quizDots.textContent = questions.map((_, i) => i <= current ? '●' : '○').join(' ');
  feedback.textContent = '';
  answerList.innerHTML = '';
  item.a.forEach((answer, index) => {
    const button = document.createElement('button');
    button.className = 'answer';
    button.type = 'button';
    button.textContent = `${String.fromCharCode(65 + index)}. ${answer}`;
    button.addEventListener('click', () => chooseAnswer(index));
    answerList.appendChild(button);
  });
}

function chooseAnswer(index) {
  const item = questions[current];
  [...answerList.children].forEach(button => button.disabled = true);
  feedback.textContent = item.replies[index];
  bonus += 125;
  localStorage.setItem('chaosBonus', String(bonus));
  setTimeout(() => {
    current++;
    if (current < questions.length) {
      renderQuestion();
    } else {
      questionText.textContent = 'Questioning complete. You are officially a certified chaos icon.';
      answerList.innerHTML = '<button class="button button-primary" id="toEvidence">VIEW THE EVIDENCE ↗</button>';
      quizCount.textContent = 'ALL QUESTIONS ANSWERED';
      quizDots.textContent = '● ● ● ●';
      feedback.textContent = 'You have earned 500 highly unofficial chaos points.';
      document.getElementById('toEvidence').addEventListener('click', () => {
        document.querySelectorAll('.screen').forEach(s => s.classList.toggle('active', s.id === 'evidence'));
        window.scrollTo({ top: 0, behavior: 'smooth' });
      });
    }
  }, 950);
}
renderQuestion();
