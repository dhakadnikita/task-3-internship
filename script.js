const quizData = [
  { question: "What does HTML stand for?", answer: "HyperText Markup Language" },
  { question: "What does CSS stand for?", answer: "Cascading Style Sheets" },
  { question: "What does JS stand for?", answer: "JavaScript" }
];

let index = 0;

function loadQuestion() {
  document.getElementById("question").innerText = quizData[index].question;
  document.getElementById("answers").innerText = quizData[index].answer;
}

function nextQuestion() {
  index = (index + 1) % quizData.length;
  loadQuestion();
}

loadQuestion();

function getJoke() {
  fetch("https://official-joke-api.appspot.com/random_joke")
    .then(res => res.json())
    .then(data => {
      document.getElementById("joke").innerText =
        data.setup + " - " + data.punchline;
    });
}
