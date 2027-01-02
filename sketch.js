// Dungeon Escape
// Huynh Hung Thinh
// Date
//
// Extra for Experts:
// - describe what you did to take this project "above and beyond"

const CANVAS_WIDTH = 600;
const CANVAS_HEIGHT = 600;

const TILE_SIZE = 40;

let map2 = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1],
  [1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
];

let map1 = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
  [1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
  [1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1],
  [1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1, 0, 1],
  [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
  [1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
];

let map3 = [
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1],
  [1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1],
  [1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1],
  [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
  [1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
  [1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1],
  [1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1],
  [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
  [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1]
];

let dungeonMaps = [map1, map2, map3];

let dungeonMap = dungeonMaps[0];

let player = {
  x: 60,
  y: 60,
  size: 24,
  speed: 3
};

let dungeonkey = {
  x: 540,
  y: 540,
  size: 16,
  collected: false,
};

let exit = {
  x: 540,
  y: 60,
  size: 30
};

let hasKey = false;

let currentLevel = 1;

let gameSound;
let escapeSound;

let gameState = "start";

let enemy = {
  x: 300,
  y: 300,
  size: 25,
  speed: 2
};

async function setup() {
  let canvas = createCanvas(CANVAS_WIDTH, CANVAS_HEIGHT);
  canvas.parent("canvas-container");
}

function draw() {
  background(20);
  if (gameState === "start") {
    drawStartScreen();
    return;
  }
  if (gameState === "victory") {
    drawVictory();
    return;
  }
  if (gameState === "gameover") {
    drawGameOver();
    return;
  }
  drawDungeon();
  drawPlayer();
  drawLevel();
  drawEnemy();
  moveEnemy();
  movePlayer();
  drawKey();
  collectKey();
  drawExit();
  checkExit();
  checkEnemyCollision();
  drawControls();
}

function drawDungeon() {
  for (let row = 0; row < dungeonMap.length; row++) {
    for (let col = 0; col < dungeonMap[row].length; col++) {
      let x = col * TILE_SIZE;
      let y = row * TILE_SIZE;
      if (dungeonMap[row][col] === 1) {
        fill(90);
      }
      else {
        fill(40);
      }
      stroke(25);
      rect(x, y, TILE_SIZE, TILE_SIZE);
    }
  }
}

function drawPlayer() {
  fill('red');
  noStroke();

  rect(
    player.x - player.size / 2,
    player.y - player.size / 2,
    player.size,
    player.size
  );
}

function movePlayer() {
  let nextX = player.x;
  let nextY = player.y;
  // Move Up
  if (keyIsDown('w') || keyIsDown(UP_ARROW)) {
    nextY -= player.speed;
  }
  // Move Down
  if (keyIsDown('s') || keyIsDown(DOWN_ARROW)) {
    nextY += player.speed;
  }
  // Move Left
  if (keyIsDown('a') || keyIsDown(LEFT_ARROW)) {
    nextX -= player.speed;
  }
  // Move Right
  if (keyIsDown('d') || keyIsDown(RIGHT_ARROW)) {
    nextX += player.speed;
  }
  if (!touchesWalk(nextX, nextY)) {
    player.x = nextX;
    player.y = nextY;
  }
}

function touchesWalk(x, y, size = player.size) {
  let halfSide = size / 2;
  let leftCol = floor((x - halfSide) / TILE_SIZE);
  let rightCol = floor((x + halfSide) / TILE_SIZE);
  let topRow = floor((y - halfSide) / TILE_SIZE);
  let bottomRow = floor((y + halfSide) / TILE_SIZE);
  for (let row = topRow; row <= bottomRow; row++) {
    for (let col = leftCol; col <= rightCol; col++) {
      if (row < 0 || row >= dungeonMap.length || col < 0 || col >= dungeonMap[row].length || dungeonMap[row][col] === 1) {
        return true;
      }
    }
  }
  return false;
}

function drawKey() {
  if(!dungeonkey.collected) {
    fill('yellow');
    noStroke();
    circle(dungeonkey.x, dungeonkey.y, dungeonkey.size);
  }
}

function collectKey() {
  let distanceToKey = dist(player.x, player.y, dungeonkey.x, dungeonkey.y);
  if (distanceToKey < player.size) {
    dungeonkey.collected = true;
    hasKey = true;
  }
}

function drawExit() {
  fill('green');
  noStroke();
  rect(
    exit.x - exit.size / 2,
    exit.y - exit.size / 2,
    exit.size,
    exit.size
  );
}

function checkExit() {
  let distanceToExit = dist(
    player.x,
    player.y,
    exit.x,
    exit.y
  );
  if (distanceToExit < player.size / 2 + exit.size / 2 && hasKey) {
    nextLevel();
  }
}

function nextLevel() {
  if (currentLevel === 3) {
    gameState = "victory";
    return;
  }

  currentLevel++;

  //change map dungeon
  dungeonMap = dungeonMaps[currentLevel - 1];
  
  //reset player position
  player.x = 60;
  player.y = 60;

  enemy.x = 300;
  enemy.y = 300;
  enemy.speed = 2 + (currentLevel - 1) * 0.5;
  
  //reset key
  dungeonkey.x = 540;
  dungeonkey.y = 540;
  dungeonkey.collected = false;
  hasKey = false;

  console.log("lvl: "  + currentLevel);
}

function drawVictory() {
  background(20);
  fill("gold");
  textAlign(CENTER, CENTER);
  textSize(50);
  text("YOU WIN!", width / 2, height / 2 - 40);
  fill("white");
  textSize(22);
  text("You escaped all 3 dungeons!", width / 2, height / 2 + 20);
}

function drawLevel() {
  fill("white");
  noStroke();
  textSize(20);
  textAlign(LEFT);
  text("Level: " + currentLevel, 20, 30);
  if (hasKey) {
    fill("yellow");
    text("Key: Collected", 20, 55);
  } 
  else {
    fill("white");
    text("Key: Not collected", 20, 55);
  }
}

function drawEnemy() {
  fill("purple");
  noStroke();
  rect(
    enemy.x - enemy.size / 2,
    enemy.y - enemy.size / 2,
    enemy.size,
    enemy.size
  );
}

function moveEnemy() {
  let nextX = enemy.x + enemy.speed;
  if (touchesWalk(nextX, enemy.y, enemy.size)) {
    enemy.speed *= -1;
  }
  else {
    enemy.x = nextX;
  }
}

function checkEnemyCollision() {
  let distance = dist(
    player.x,
    player.y,
    enemy.x,
    enemy.y
  );
  if (distance < (player.size + enemy.size) / 2) {
    gameState = "gameover";
  }
}

function drawGameOver() {
  background(20);
  fill("red");
  textAlign(CENTER, CENTER);
  textSize(50);
  text("GAME OVER", width / 2, height / 2 - 50);
  fill("white");
  textSize(20);
  text("Press R to Restart", width / 2, height / 2 + 20);
}

function restartGame() {
  currentLevel = 1;
  dungeonMap = dungeonMaps[0];
  player.x = 60;
  player.y = 60;
  enemy.x = 300;
  enemy.y = 300;
  enemy.speed = 2;
  key.collected = false;
  hasKey = false;
  gameState = "playing";
}

function keyPressed() {
  // Start game
  if (gameState === "start" && key === ' ') {
    gameState = "playing";
  }
  // Restart after over or victory
  if (gameState === "gameover" || gameState === "victory" && key === 'r') {
    restartGame();
  }
}

function drawControls() {
  fill("white");
  noStroke();
  textSize(14);
  textAlign(LEFT);
  text("Move: WASD / Arrow Keys", 20, height - 20);
}

function drawStartScreen() {
  background(20);
  fill("yellow");
  textAlign(CENTER, CENTER);
  textSize(50);
  text("DUNGEON ESCAPE", width / 2, height / 2 - 80);
  fill("white");
  textSize(22);
  text("Collect the key and find the exit!", width / 2, height / 2);
  textSize(18);
  text("Press SPACE to Start", width / 2, height / 2 + 70);
}