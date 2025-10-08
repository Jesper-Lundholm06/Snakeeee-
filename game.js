

const game = {
  isGameOver: false,
  speed: 100,
  loopId: null,

  startGame() {
    console.log("🎮 Snake Game startar!");
    this.isGameOver = false;
    snake.reset();
    renderGame();
    this.loop();
  },

  loop() {
    if (this.isGameOver) {
      console.log("Spelet stoppat");
      clearTimeout(this.loopId);
      return;
    }

    snake.moveForward();//forward
    renderGame(); //ritar

    console.log("⏱️ Tick!");

 
    // kör loop() igen efter speeden, (100 milli)
    this.loopId = setTimeout(() => this.loop(), this.speed);
  },

  stopGame() {
    this.isGameOver = true;
    clearTimeout(this.loopId);// stoppa loopen
    console.log(" Game stoppat manuellt!");
  },
};

function renderGame(){
 const grid = document.getElementById("grid");  // hämta spelplanen
  const scoreDisplay = document.getElementById("score-display"); // hämta poängrutan

  // Rensa grid
  grid.innerHTML = "";

  // Rita ormen
  snake.body.forEach((part, index) => {
    const cell = document.createElement("div"); // skapa en ruta
    cell.classList.add("cell", index === 0 ? "snake-head" : "snake-body");  // huvud eller kropp
    cell.style.gridColumnStart = part.x + 1; // placera i kolumn (x)
    cell.style.gridRowStart = 20 - part.y; // placera i rad (y) inverterat för att 0 ska vara längst ner
    grid.appendChild(cell); // lägg till rutan i grid
  });

  // Rita äpplet
  snake.items.forEach(item => {
    const apple = document.createElement("div");
    apple.classList.add("cell", "apple");
    apple.style.gridColumnStart = item.x + 1;
    apple.style.gridRowStart = 20 - item.y;
    apple.textContent = "🍎";
    grid.appendChild(apple);
  });

  // Uppdatera poöngen
  scoreDisplay.textContent = snake.score;
}

// hämta knappar
const startBtn = document.getElementById("start-btn");
const stopBtn = document.getElementById("stop-btn");
const resetBtn = document.getElementById("reset-btn");


//starta > startar spelet
startBtn.addEventListener("click", () => {
  game.startGame();
});

stopBtn.addEventListener("click", () => {
  game.stopGame();
});


resetBtn.addEventListener("click", () => {
  game.stopGame();
  snake.reset();
  renderGame();
});

// Piltangenter
window.addEventListener("keydown", (event) => {
  if (event.key === "ArrowUp") {
    snake.changeDirection("UP");
  } else if (event.key === "ArrowDown") {
    snake.changeDirection("DOWN");
  } else if (event.key === "ArrowLeft") {
    snake.changeDirection("LEFT");
  } else if (event.key === "ArrowRight") {
    snake.changeDirection("RIGHT");
  }
});


function init() {
  console.log("startar Snake Game");
  snake.reset();
  renderGame(); 
  console.log("Redo att spela!");
}

// Kör init när sidan laddas
init();

// Gör tillgänglig globalt
window.game = game;