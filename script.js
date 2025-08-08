
const symbols = ["🐉", "🀄", "🔶", "🧧", "💰"];
const reels = [
  document.getElementById("reel1"),
  document.getElementById("reel2"),
  document.getElementById("reel3")
];
const spinBtn = document.getElementById("spin-btn");
const autoSpinBtn = document.getElementById("auto-spin-btn");
const betInput = document.getElementById("bet-input");
const balanceValue = document.getElementById("balance-value");
let balance = 10000;
let autoSpin = false;

function spinReels() {
  if (balance < betInput.value) {
    alert("Saldo tidak cukup!");
    return;
  }
  balance -= parseInt(betInput.value);
  balanceValue.textContent = balance;

  reels.forEach(reel => {
    const symbol = symbols[Math.floor(Math.random() * symbols.length)];
    reel.textContent = symbol;
  });

  // Simple win check
  const [a, b, c] = reels.map(r => r.textContent);
  if (a === b && b === c) {
    const winAmount = parseInt(betInput.value) * 10;
    balance += winAmount;
    balanceValue.textContent = balance;
    alert("Menang! + " + winAmount);
  }
}

spinBtn.addEventListener("click", spinReels);

autoSpinBtn.addEventListener("click", () => {
  autoSpin = !autoSpin;
  autoSpinBtn.textContent = autoSpin ? "Stop Auto" : "Auto Spin";
  if (autoSpin) autoSpinLoop();
});

function autoSpinLoop() {
  if (!autoSpin) return;
  spinReels();
  setTimeout(autoSpinLoop, 2000);
}
