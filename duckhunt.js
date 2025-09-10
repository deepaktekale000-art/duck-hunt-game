let ducks = [];
let baseDuckCount = 1;
let duckImageNames = ["duck-left.gif", "duck-right.gif"];
let duckWidth = 96;
let duckHeight = 93;
let duckVelocityX = 5;
let duckVelocityY = 5;

let gameWidth = window.innerWidth;
let gameHeight = window.innerHeight * 3 / 4;

let score = 0;
let round = 1;
let timer = 0;
let maxTime = 10;
let timerInterval;
let gameRunning = true;
let gameOverTriggered = false;
let timerPaused = false; 
let secondsPerDuck = 10; // Fixed: 10 seconds per duck

window.onload = function () {
    // Start game automatically after 2 seconds
    setTimeout(addDucks, 2000);
    setInterval(moveDucks, 1000 / 60);

    document.getElementById("stopBtn").onclick = stopGame;
    document.getElementById("againBtn").onclick = restartGame;
};

function startTimer() {
    clearInterval(timerInterval);
    timerInterval = setInterval(() => {
        if (!gameRunning || timerPaused) return;

        timer--;
        document.getElementById("timer").innerText = `Time: ${timer}s`;

        if (timer <= 0 && !gameOverTriggered) {
            gameOverTriggered = true;
            gameOver();
        }
    }, 1000);
}

function stopGame() {
    gameRunning = false;
    clearInterval(timerInterval);
    clearDucks();
    document.getElementById("againBtn").style.display = "block";
    alert(`Game Over!\nScore: ${score}`);
}

function gameOver() {
    gameRunning = false;
    clearInterval(timerInterval);
    clearDucks();
    document.getElementById("againBtn").style.display = "block";
    alert(`⏳ Time's Up!\nScore: ${score}`);
}

function restartGame() {
    score = 0;
    round = 1;
    baseDuckCount = 1;
    gameOverTriggered = false;

    document.getElementById("score").innerText = "Score: 0";
    document.getElementById("round").innerText = "Round: 1";

    clearDucks();
    document.getElementById("againBtn").style.display = "none";

    gameRunning = true;
    addDucks();
}

function clearDucks() {
    ducks.forEach(duck => {
        if (duck.image.parentNode) {
            document.body.removeChild(duck.image);
        }
    });
    ducks = [];
}

function resetTimer() {
    maxTime = baseDuckCount * secondsPerDuck; // 10 seconds per duck
    timer = maxTime;
    document.getElementById("timer").innerText = `Time: ${timer}s`;

    gameOverTriggered = false;
    startTimer();
}

function addDucks() {
    if (!gameRunning) return;

    ducks = [];
    let duckCount = baseDuckCount;

    resetTimer(); // Start timer when ducks appear

    for (let i = 0; i < duckCount; i++) {
        let duckImageName = duckImageNames[Math.floor(Math.random() * 2)];
        let duckImage = document.createElement("img");
        duckImage.src = duckImageName;
        duckImage.width = duckWidth;
        duckImage.height = duckHeight;
        duckImage.draggable = false;
        duckImage.style.position = "absolute";

        duckImage.onclick = function () {
            if (!gameRunning) return;
            let duckShotSound = new Audio("duck-shot.mp3");
            duckShotSound.play();
            score++;
            document.getElementById("score").innerText = `Score: ${score}`;
            document.body.removeChild(this);

            ducks = ducks.filter(d => d.image !== this);

            if (ducks.length === 0) {
                round++;
                document.getElementById("round").innerText = `Round: ${round}`;
                if (round % 3 === 0) {
                    baseDuckCount++;
                }

                pauseTimer(); 
                addDog(duckCount);
            }
        };

        document.body.appendChild(duckImage);

        let duck = {
            image: duckImage,
            x: randomPosition(gameWidth - duckWidth),
            y: randomPosition(gameHeight - duckHeight),
            velocityX: duckVelocityX,
            velocityY: duckVelocityY
        };

        if (duckImage.src.includes(duckImageNames[0])) {
            duck.velocityX = -duckVelocityX;
        }

        duck.image.style.left = duck.x + "px";
        duck.image.style.top = duck.y + "px";

        ducks.push(duck);
    }
}

function moveDucks() {
    if (!gameRunning) return;

    for (let duck of ducks) {
        duck.x += duck.velocityX;
        duck.y += duck.velocityY;

        if (duck.x < 0 || duck.x + duckWidth > gameWidth) {
            duck.velocityX *= -1;
            duck.image.src = duck.velocityX < 0 ? duckImageNames[0] : duckImageNames[1];
        }

        if (duck.y < 0 || duck.y + duckHeight > gameHeight) {
            duck.velocityY *= -1;
        }

        duck.image.style.left = duck.x + "px";
        duck.image.style.top = duck.y + "px";
    }
}

function pauseTimer() {
    timerPaused = true;
}

function resumeTimer() {
    timerPaused = false;
}

function addDog(duckCount) {
    let dogImage = document.createElement("img");
    dogImage.src = duckCount === 1 ? "dog-duck1.png" : "dog-duck2.png";
    dogImage.width = duckCount === 1 ? 172 : 224;
    dogImage.height = 152;
    dogImage.draggable = false;
    dogImage.style.position = "fixed";
    dogImage.style.bottom = "0px";
    dogImage.style.left = "50%";
    document.body.appendChild(dogImage);

    let dogScoreSound = new Audio("dog-score.mp3");
    dogScoreSound.play();

    setTimeout(() => {
        if (dogImage.parentNode) {
            document.body.removeChild(dogImage);
        }
        resumeTimer();
        addDucks();
    }, 3000);
}

function randomPosition(limit) {
    return Math.floor(Math.random() * limit);
}
