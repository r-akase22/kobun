// 古文問題リスト（追加入力可能）
const questions = [
  { q: "古文単語「いと」の意味は？", a: "とても" },
  { q: "古文単語「やがて」の意味は？", a: "すぐに" },
  { q: "古文単語「ありがたし」の意味は？", a: "めったにない" },
  { q: "古文単語「をかし」の意味は？", a: "趣がある" },
  { q: "古文単語「いとほし」の意味は？", a: "かわいそうだ" },
  { q: "係り結びの法則で、結びが已然形になる係助詞は？", a: "こそ" },
  { q: "古文単語「あはれなり」の意味は？", a: "しみじみと心に深く感じる" },
  { q: "古文単語「つれづれなり」の意味は？", a: "退屈だ" },
  { q: "「いとをかし」の現代語訳は？", a: "とても趣がある" },
  { q: "枕草子の作者は？", a: "清少納言" },
  { q: "源氏物語の作者は？", a: "紫式部" },
  { q: "土佐日記の作者は？", a: "紀貫之" }
];

let wrongList = []; // 間違った問題を保存
let currentQuestion = null;
let score = { correct: 0, wrong: 0 };

const questionText = document.getElementById("questionText");
const answerInput = document.getElementById("answerInput");
const feedback = document.getElementById("feedback");
const scoreBox = document.getElementById("score");
const submitBtn = document.getElementById("submitBtn");

// ランダムで次の問題を選択
function getNextQuestion() {
  let pool = [...questions];
  if (wrongList.length > 0 && Math.random() < 0.3) {
    pool = wrongList; // 時々間違いリストから出題
  }
  currentQuestion = pool[Math.floor(Math.random() * pool.length)];
  questionText.textContent = currentQuestion.q;
  answerInput.value = "";
  feedback.textContent = "";
}

// 回答チェック
function checkAnswer() {
  const userAnswer = answerInput.value.trim();
  if (!currentQuestion) return;

  if (userAnswer === currentQuestion.a) {
    feedback.textContent = "⭕ 正解！";
    feedback.style.color = "green";
    score.correct++;
    // 正解したら間違いリストから削除
    wrongList = wrongList.filter(q => q.q !== currentQuestion.q);
  } else {
    feedback.textContent = `❌ 不正解！ 正解は「${currentQuestion.a}」`;
    feedback.style.color = "red";
    score.wrong++;
    // 間違いリストに追加
    if (!wrongList.find(q => q.q === currentQuestion.q)) {
      wrongList.push(currentQuestion);
    }
  }
  updateScore();
  setTimeout(getNextQuestion, 1500);
}

// スコア更新
function updateScore() {
  scoreBox.textContent = `正解数: ${score.correct} | 不正解数: ${score.wrong}`;
}

// イベント設定
submitBtn.addEventListener("click", checkAnswer);
answerInput.addEventListener("keypress", e => {
  if (e.key === "Enter") checkAnswer();
});

// 最初の問題表示
getNextQuestion();
