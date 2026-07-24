import Player from "./player.js";

const canvas = document.getElementById("game");
const ctx = canvas.getContext("2d");

function resize() {
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}

window.addEventListener("resize", resize);
resize();

const player = new Player(canvas.width / 2, canvas.height / 2);

const keys = {};

window.addEventListener("keydown", (e) => {
    keys[e.key.toLowerCase()] = true;
});

window.addEventListener("keyup", (e) => {
    keys[e.key.toLowerCase()] = false;
});

function drawGrid() {
    ctx.strokeStyle = "#4ca845";
    ctx.lineWidth = 1;

    for (let x = 0; x < canvas.width; x += 64) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, canvas.height);
        ctx.stroke();
    }

    for (let y = 0; y < canvas.height; y += 64) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(canvas.width, y);
        ctx.stroke();
    }
}

function gameLoop() {
    player.update(keys);

    ctx.fillStyle = "#58b64f";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    drawGrid();

    player.draw(ctx);

    requestAnimationFrame(gameLoop);
}

gameLoop();