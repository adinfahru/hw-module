const players = [
  { name: "Mohamad", symbol: "X" },
  { name: "Fahrudin", symbol: "O" },
];

document.getElementById("p1-name").textContent = players[0].name;
document.getElementById("p2-name").textContent = players[1].name;

const squares = document.querySelectorAll(".square");
let currentPlayer = 0; // 0 untuk pemain 1, 1 untuk pemain 2

squares.forEach((square) => {
  square.addEventListener("click", () => {
    if (square.textContent !== "") {
      console.log(square)
      return;
    }
    console.log(square)
    
    square.textContent = players[currentPlayer].symbol;

    currentPlayer = currentPlayer === 0 ? 1 : 0;

    console.log(`turn: ${players[currentPlayer].name}`);
  });
});


