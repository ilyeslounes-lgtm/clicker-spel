
const scoreElement = document.getElementById("score");
const clickTargetElement = document.getElementById("click-target");


let score = 0;
let pointsPerClick = 1;


function updateDisplay() {
  scoreElement.textContent = score;
}

function handleClick() {
  score += pointsPerClick;
  updateDisplay();

  
  console.log("+" + pointsPerClick);
}
clickTargetElement.addEventListener("click", handleClick);

updateDisplay()