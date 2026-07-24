export default class Player {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.radius = 25;
        this.speed = 5;
        this.health = 100;
    }

    update(keys) {
        if (keys["w"]) this.y -= this.speed;
        if (keys["s"]) this.y += this.speed;
        if (keys["a"]) this.x -= this.speed;
        if (keys["d"]) this.x += this.speed;
    }

    draw(ctx) {
        // Sombra
        ctx.fillStyle = "rgba(0,0,0,0.2)";
        ctx.beginPath();
        ctx.ellipse(this.x, this.y + 20, 20, 8, 0, 0, Math.PI * 2);
        ctx.fill();

        // Cuerpo
        ctx.fillStyle = "#2d8cff";
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();

        // Contorno
        ctx.lineWidth = 4;
        ctx.strokeStyle = "#0d4ca3";
        ctx.stroke();

        // Barra de vida
        ctx.fillStyle = "#222";
        ctx.fillRect(this.x - 30, this.y - 45, 60, 8);

        ctx.fillStyle = "#39d353";
        ctx.fillRect(this.x - 30, this.y - 45, 60 * (this.health / 100), 8);
    }
}