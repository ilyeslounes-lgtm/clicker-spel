const scoreElement = document.getElementById("score");
const clickTargetElement = document.getElementById("click-target");
const pointsPerClickElement = document.getElementById("points-per-click");
const upgradeCostElement = document.getElementById("upgrade-cost");
const buyUpgradeButton = document.getElementById("buy-upgrade");
const messageArea = document.getElementById("message-area");

let score = 0;
let pointsPerClick = 1;
let upgradeCost = 30;

function updateDisplay() {
  scoreElement.textContent = score;
  pointsPerClickElement.textContent = pointsPerClick;
  upgradeCostElement.textContent = upgradeCost;
  
 
  buyUpgradeButton.disabled = score < upgradeCost;
}

function handleClick() {
  score += pointsPerClick;
  updateDisplay();
}

function buyUpgrade() {
  if (score >= upgradeCost) {
    score -= upgradeCost;
    pointsPerClick += 1;
    upgradeCost = Math.round(upgradeCost * 1.5); 
    
    messageArea.textContent = "> Upgraded pickaxe! +1 stone per click.|";
    updateDisplay();
  }
}
//Ai hjälpte mig med math round och förklarade lite hur det funkar//

clickTargetElement.addEventListener("click", handleClick);
buyUpgradeButton.addEventListener("click", buyUpgrade);

updateDisplay();