// snake.js - Spelets logik (som robot.js)
// Hanterar ormens rörelse och riktning

const snake = {
  // STATE
  body: [
    { x: 2, y: 0 }, // huvud
    { x: 1, y: 0 },
    { x: 0, y: 0 },
  ],
  direction: "RIGHT", // start-håll
  nextDirection: "RIGHT", //nästa riktning
  score: 0,

  items: [], //äpple lagar

  moveForward() {
    this.direction = this.nextDirection; //ny riktning

    const head = this.body[0]; // nuvarnad position
    let nextX = head.x;
    let nextY = head.y;
    //ny position beroende på riktning
    if (this.direction === "UP" && head.y < 19) {
      nextY++;
    } else if (this.direction === "RIGHT" && head.x < 19) {
      nextX++;
    } else if (this.direction === "DOWN" && head.y > 0) {
      nextY--;
    } else if (this.direction === "LEFT" && head.x > 0) {
      nextX--;
    } else {
      console.log("Kanten av griden!");
      game.isGameOver = true;

      alert(` Game Over`);
      return;
    }
    //skapa nytt huvud på ny position
    const newHead = { x: nextX, y: nextY };
    this.body.unshift(newHead); // lägg till ny huvudposition först i arrayen

    const ateApple = this.checkCollision();
    // Om inget äpple ätits → ta bort svansen

    if (!ateApple) {
      this.body.pop();
    }

    console.log(" Längd:", this.body.length, "| Score:", this.score);
    console.log(
      `Huvud: (x:${newHead.x}, y:${newHead.y}) | Riktning: ${this.direction} | Längd: ${this.body.length} | Score: ${this.score}`
    );
  },

  changeDirection(newDir) {
    // Förhindra 180 sväng 
    const opposites = {
      UP: "DOWN",
      DOWN: "UP",
      LEFT: "RIGHT",
      RIGHT: "LEFT",
    };

    if (opposites[this.direction] === newDir) {
      console.log("Ogiltig sväng! Kan inte gå baklänges");
      return;
    }

    this.nextDirection = newDir; // uppdatera nästa riktning
    console.log("Ny riktning satt till: ", this.nextDirection);
  },

  spawnItems() {
    this.items = []; //rensa

    const isPositionFree = (x, y) => {
      // kolla att ormen inte är' där
      return !this.body.some((part) => part.x === x && part.y === y);
    };

    // Skapa ett äpple
    for (let i = 0; i < 1; i++) {
      let x, y;
      do {
        x = Math.floor(Math.random() * 20);
        y = Math.floor(Math.random() * 20);
      } while (!isPositionFree(x, y));   // upprepa tills platsen är ledig

      this.items.push({ x, y, type: "apple" }); // lägg till äpplet i listan
    }

    console.log("🍏 Nytt äpple spawnat:", this.items[0]);
  },
  checkCollision() {
    const head = this.body[0];

    for (let i = 0; i < this.items.length; i++) {
      const item = this.items[i];
      // Om ormens huvud träffar ett äpple

      if (head.x === item.x && head.y === item.y && item.type === "apple") {
        console.log("🍎 Du åt ett äpple!");
        this.score += 100;
        console.log("Score:", this.score);

        // ta bort det gamla äpplet
        this.items.splice(i, 1);

        // skapa nytt direkt
        this.spawnItems();

        return true; 
      }
    }
    return false; // ingen kollision
  },

  checkWallCollision() {
    const head = this.body[0];
// utanför spelplanen
    if (head.x < 0 || head.x > 19 || head.y < 0 || head.y > 19) {
      console.log("💥 Väggkollision!");
      game.isGameOver = true; // stoppa spelet
      alert(` Game Over! Score: ${this.score}`);
    }
  },
  // Återställ spelet till startläge
  reset() {
    this.body = [
      { x: 2, y: 0 },
      { x: 1, y: 0 },
      { x: 0, y: 0 },
    ];
    this.direction = "RIGHT";
    this.nextDirection = "RIGHT";
    this.score = 0;
    this.spawnItems(); 
    console.log("🔄 Snake reset!");
  },
};

window.snake = snake;
