// Get canvas and context
const canvas = document.getElementById('gameCanvas');
const ctx = canvas.getContext('2d');

// Balloon object constructor
class Balloon {
  constructor(x, y, speed, color) {
    this.x = x;
    this.y = y;
    this.speed = speed;
    this.radius = 30;
    this.color = color;
  }

  draw() {
    ctx.beginPath();
    ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
    ctx.fillStyle = this.color;
    ctx.fill();
    ctx.closePath();
  }

  update() {
    this.y -= this.speed;
    if (this.y < -this.radius) {
      this.y = canvas.height + this.radius;
      this.x = Math.random() * (canvas.width - this.radius * 2) + this.radius;
    }
  }
}

// Variables
let balloons = [];
let score = 0;
let timeLeft = 30;  // Default time, will be changed by the user
let gameOver = false;
let gameStarted = false;

// Generate balloons
for (let i = 0; i < 10; i++) {
  let x = Math.random() * (canvas.width - 60) + 30;
  let y = Math.random() * canvas.height + canvas.height;
  let speed = Math.random() * 2 + 1;
  let color = ['red', 'green', 'blue'][Math.floor(Math.random() * 3)];
  balloons.push(new Balloon(x, y, speed, color));
}

// Function to check if balloon is clicked (increased sensitivity by extending radius)
function checkCollision(mouseX, mouseY, balloon) {
  let dx = mouseX - balloon.x;
  let dy = mouseY - balloon.y;
  let distance = Math.sqrt(dx * dx + dy * dy);
  return distance <= balloon.radius * 1.5;  // Increased sensitivity by 10%
}

// Game loop
function gameLoop() {
  if (gameStarted) {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);

    // Only update if the game is not over
    if (!gameOver) {
      // Draw and update balloons
      balloons.forEach(balloon => {
        balloon.draw();
        balloon.update();
      });

      // Draw score
      document.getElementById('score').innerText = `Score: ${score}`;

      // Draw timer
      document.getElementById('timer').innerText = `Time Left: ${timeLeft}s`;
    } else {
      // Show "Game Over" and final score
      ctx.font = '48px Arial';
      ctx.fillStyle = 'black';
      ctx.textAlign = 'center';
      ctx.fillText('Game Over', canvas.width / 2, canvas.height / 2 - 20);
      ctx.font = '36px Arial';
      ctx.fillText(`Final Score: ${score}`, canvas.width / 2, canvas.height / 2 + 40);
    }

    requestAnimationFrame(gameLoop);
  }
}

// Countdown timer
function startTimer() {
  const timerInterval = setInterval(() => {
    if (timeLeft > 0) {
      timeLeft--;
    } else {
      gameOver = true;
      clearInterval(timerInterval);  // Stop the timer
    }
  }, 1000);  // Decrease time every second
}

// Event listener for mouse clicks
canvas.addEventListener('click', function(event) {
  if (!gameOver && gameStarted) {
    const rect = canvas.getBoundingClientRect();
    const mouseX = event.clientX - rect.left;
    const mouseY = event.clientY - rect.top;

    for (let i = balloons.length - 1; i >= 0; i--) {
      if (checkCollision(mouseX, mouseY, balloons[i])) {
        score++;
        balloons.splice(i, 1);
        let x = Math.random() * (canvas.width - 60) + 30;
        let y = Math.random() * canvas.height + canvas.height;
        let speed = Math.random() * 2 + 1;
        let color = ['red', 'green', 'blue'][Math.floor(Math.random() * 3)];
        balloons.push(new Balloon(x, y, speed, color));
        break;
      }
    }
  }
});

// Function to start the game
function startGame() {
  const userTimeInput = document.getElementById('timeInput').value;
  timeLeft = parseInt(userTimeInput);  // Set timeLeft based on user input

  // Reset game variables
  score = 0;
  gameOver = false;
  gameStarted = true;

  // Display canvas and game status elements
  canvas.style.display = 'block';
  document.getElementById('score').style.display = 'block';
  document.getElementById('timer').style.display = 'block';

  // Start game loop and timer
  startTimer();
  gameLoop();
}

// Start button event listener
document.getElementById('startButton').addEventListener('click', startGame);
