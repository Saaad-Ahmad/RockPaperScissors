

let userScore = 0;
let compScore = 0;

const choices = document.querySelectorAll(".choice");
const msg = document.querySelector("#msg");
const uscore = document.querySelector("#user-score");
const cscore = document.querySelector("#comp-score");
const history = document.querySelector("#history");
const resetBtn = document.querySelector("#reset");
const winSound = document.querySelector("#win-sound");
const loseSound = document.querySelector("#lose-sound");
const drawSound = document.querySelector("#draw-sound");

const genCompChoice = () => {
  const options = ["rock", "paper", "scissors"];
  const randIdx = Math.floor(Math.random() * 3);
  return options[randIdx];
};

const drawGame = () => {
  msg.innerText = "Draw. Play again";
  drawSound.play();
  addToHistory("Draw");
};

const showWinner = (userWin, userChoice, compChoice) => {
  if (userWin) {
    msg.innerText = `You win! Your ${userChoice} beats ${compChoice}`;
    userScore++;
    uscore.innerText = userScore;
    winSound.play();
    addToHistory(`Win: Your ${userChoice} beats ${compChoice}`);
  } else {
    msg.innerText = `You lose. ${compChoice} beats your ${userChoice}`;
    compScore++;
    cscore.innerText = compScore;
    loseSound.play();
    addToHistory(`Lose: ${compChoice} beats your ${userChoice}`);
  }
};

const addToHistory = (result) => {
  const li = document.createElement("li");
  li.innerText = result;
  history.appendChild(li);
};

const playGame = (userChoice) => {
  const compChoice = genCompChoice();

  if (userChoice === compChoice) {
    drawGame();
  } else {
    let userWin = true;
    if (userChoice === "rock") {
      userWin = compChoice === "paper" ? false : true;
    } else if (userChoice === "paper") {
      userWin = compChoice === "scissors" ? false : true;
    } else {
      userWin = compChoice === "rock" ? false : true;
    }
    showWinner(userWin, userChoice, compChoice);
  }
};

const resetGame = () => {
  userScore = 0;
  compScore = 0;
  uscore.innerText = userScore;
  cscore.innerText = compScore;
  msg.innerText = "Make your move!";
  history.innerHTML = "";
};

choices.forEach((choice) => {
  choice.addEventListener("click", () => {
    const userChoice = choice.getAttribute("id");
    playGame(userChoice);
  });
});

resetBtn.addEventListener("click", resetGame);
