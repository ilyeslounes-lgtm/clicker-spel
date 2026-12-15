const scoreElement = document.getElementById("score");
const clickTargetElement = document.getElementById("click-target");
const pointsPerClickElement = document.getElementById("points-per-click");
const upgradeCostElement = document.getElementById("upgrade-cost");
const buyUpgradeButton = document.getElementById("buy-upgrade");
const messageArea = document.getElementById("message-area");
const depthElement = document.getElementById("depth");
const rockLayerElement = document.getElementById("rock-layer");
const durabilityElement = document.getElementById("durability");
const pickaxecostElement = document.getElementById("pickaxe-cost");
const upgradePickaxebutton = document.getElementById("upgrade-pickaxe");
const minerCostElement = document.getElementById("miner-cost");
const buyMinerButton = document.getElementById("buy-miner");
const minersElement = document.getElementById("miners");
const stonespersecondElement = document.getElementById("stones-per-second");
// Hämtar HTML-elementen som ska uppdateras eller reagera på klick
let score = 0;
let pointsPerClick = 1;
let upgradeCost = 30;
let upgradeLevel = 0;
let depth = 0;
let durability = 100;
let pickaxecost = 15;
let miners = 0;
let stonespersecond = 0;
let minerCost = 50; // Clash Royale Reference//

// variabler för poäng, djup, hållbarhet etc //
function getRockLayer(currentDepth) {
  if (currentDepth < 20) {
    return "Topsoil & Gravel";
  } else if (currentDepth < 50) {
    return "Limestone";
  } else if (currentDepth < 150) {
    return "Deep Granite";
  } else if (currentDepth < 400) {
    return "Basalt";
  } else if (currentDepth < 750) {
    return "Slate & Quartz";
  } else if (currentDepth < 1000) {
    return "Magma Rock";
  } else {
    return "Obsidian";
  }
}
// shoutout gemini för att den hjälpte mig med hur jag ska göra rocklayer samtidigt med att ge mig hjälp om olika lager
// och funktionen funkar genom att om djupet är mindre än 20 ska den returnera tillbaks till topsoil och gravel annars ska det bli limestone och så vidare//
function handleClick() {
  if (durability <= 0) {
    messageArea.textContent = "> PICKAXE INNEFECTIVE! SHARPEN IT NOW or suffer the consequences...!.";
    return;
  }

  let power = pointsPerClick;
  score += power;
  depth += 1;
  durability = Math.max(0, durability - 1);
  updateDisplay();
}
// Skriver till användaren att uppgradera deras pickaxe och den funkar med att power funkakr genom poäng för klick och hållbarheten är noll och då kommer texten AI hjälpte mig med logiken 
// det den också gör är att den minskar hållbarheten med -1  (innan var det -2 men jag ändrade för det var för svårt  och så kan du soft locka dig själv för du MÅSTE ha en quarry annars är man soft lockad)och höjer djupet med 1 och när den BLIR noll så kan man inte uppgradera likadant som hur paperclips funkar att man behöver wire för att skapa paperclips //

function buyUpgrade() {
  if (score >= upgradeCost) {
    score -= upgradeCost;
    pointsPerClick += 1;
    upgradeLevel += 1;
    upgradeCost = Math.round(upgradeCost * 1.5);

    messageArea.textContent = "> PICKAXE UPGRADED! +1 stone per click.";
    updateDisplay();
  }
}
//Ai hjälpte mig med math round och förklarade lite hur det funkar uggradering funkar också genom att höja psc (points per click) med +1//

function sharpenPickaxe() {
  if (score >= pickaxecost) {
    score -= pickaxecost;
    durability = 100;
    pickaxecost = Math.round(pickaxecost * 1.4);

    messageArea.textContent = "> PICKAXE RESTORED TO NORMAL! Condition 100%.";
    updateDisplay();
  }
}
// efter man har köpt denna så restore uppgraderingen till 100% igen så du kan använda din pickaxe med 100% och det skriver också i console loggen det//
function buyMiner() {
  if (score >= minerCost) {
    score -= minerCost;
    miners += 1;
    stonespersecond += 1;
    minerCost = Math.round(minerCost * 1.5);

    messageArea.textContent = "> HIRED A MINER! +1 stones per second.";
    updateDisplay();
  }
} //funktionen buy miner du köper en miner och miner hjälper dig med att få en stone per sekund baserat på jhur många du har den höjs med 1.5

clickTargetElement.addEventListener("click", handleClick);
buyUpgradeButton.addEventListener("click", buyUpgrade);
upgradePickaxebutton.addEventListener("click", sharpenPickaxe);
buyMinerButton.addEventListener("click", buyMiner);
// Kopplar klickhändelser till knapparna
setInterval(function () {
  if (stonespersecond > 0) {
    score += stonespersecond;
    depth += miners;
    updateDisplay();
  }
}, 1000);
// Gör så att miners och stonepersekund jobbar tillsammans och ökar djupet (fick hjälp av AI med hur den funkar och lite av kodningen )
function updateDisplay() {
  scoreElement.textContent = score;
  pointsPerClickElement.textContent = pointsPerClick;
  upgradeCostElement.textContent = upgradeCost;
  depthElement.textContent = depth;
  rockLayerElement.textContent = getRockLayer(depth);
  durabilityElement.textContent = durability;
  pickaxecostElement.textContent = pickaxecost;
  minersElement.textContent = miners;
  stonespersecondElement.textContent = stonespersecond;
  minerCostElement.textContent = minerCost;
// fick hjälp av AI med att den förklarade för vad text content kan göra.  Uppdaterar all text på skärmen och knapparnas disabled-status//
  if (score >= upgradeCost) {
    buyUpgradeButton.classList.remove("disabled");
    buyUpgradeButton.disabled = false;
  } else {
    buyUpgradeButton.classList.add("disabled");
    buyUpgradeButton.disabled = true;
  }

  if (score >= pickaxecost) {
    upgradePickaxebutton.classList.remove("disabled");
    upgradePickaxebutton.disabled = false;
  } else {
    upgradePickaxebutton.classList.add("disabled");
    upgradePickaxebutton.disabled = true;
  }

  if (score >= minerCost) {
    buyMinerButton.classList.remove("disabled");
    buyMinerButton.disabled = false;
  } else {
    buyMinerButton.classList.add("disabled");
    buyMinerButton.disabled = true;
  }
}

updateDisplay();
// Kör en första skärmuppdatering när sidan laddas
