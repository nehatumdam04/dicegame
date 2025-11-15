 let diceE1 = document.getElementById("dice1");
let diceE2 = document.getElementById("dice2");
let winnerE1 = document.getElementById("winner");

function rollDice() {
    const p1 = Math.floor(Math.random() * 6) + 1;
    const p2 = Math.floor(Math.random() * 6) + 1;

    diceE1.src = `images/dice${p1}.png`;
    diceE2.src = `images/dice${p2}.png`;

    if (p1 > p2) {
        winnerE1.textContent = "Player 1 Wins!!!";
    } else if (p2 > p1) {
        winnerE1.textContent = "Player 2 Wins!!!";
    } else {
        winnerE1.textContent = "It's a Draw!";
    }
}
