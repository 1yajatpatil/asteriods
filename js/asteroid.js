class Asteroid {
    constructor(x, y, size, speed = 1) {
        this.x = x;
        this.y = y;
        this.size = size;
        this.speed = speed;

        switch (size) {
            case 'large':
                this.radius = 40;
                this.points = 20;
                break;
            case 'medium':
                this.radius = 20;
                this.points = 50;
                break;
            case 'small':
                this.radius = 10;
                this.points = 100;
                break;
        }

        this.angle = Utils.random(0, Math.PI * 2);
        const spd = Utils.random(0.5, 2) * speed;
        this.velocity = {
            x: Math.cos(this.angle) * spd,
            y: Math.sin(this.angle) * spd
        };
        this.rotation = 0;
        this.rotationSpeed = Utils.random(-0.02, 0.02);
        this.sides = Utils.randomInt(7, 12);
        this.vertices = [];
        for (let i = 0; i < this.sides; i++) {
            this.vertices.push(Utils.random(0.7, 1.3));
        }
    }

    update(canvas) {
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.rotation += this.rotationSpeed;
        Utils.wrap(this, canvas);
    }

    draw(ctx) {
        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.rotation);

        ctx.strokeStyle = '#888';
        ctx.lineWidth = 2;
        ctx.shadowColor = '#444';
        ctx.shadowBlur = 5;

        ctx.beginPath();
        for (let i = 0; i < this.sides; i++) {
            const angle = (i / this.sides) * Math.PI * 2;
            const r = this.radius * this.vertices[i];
            const px = Math.cos(angle) * r;
            const py = Math.sin(angle) * r;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
        ctx.stroke();

        ctx.restore();
    }

    split() {
        if (this.size === 'large') {
            return [
                new Asteroid(this.x, this.y, 'medium', this.speed * 1.2),
                new Asteroid(this.x, this.y, 'medium', this.speed * 1.2)
            ];
        } else if (this.size === 'medium') {
            return [
                new Asteroid(this.x, this.y, 'small', this.speed * 1.3),
                new Asteroid(this.x, this.y, 'small', this.speed * 1.3)
            ];
        }
        return [];
    }

    static spawn(canvas, count, speed) {
        const asteroids = [];
        for (let i = 0; i < count; i++) {
            let x, y;
            const edge = Utils.randomInt(0, 3);
            switch (edge) {
                case 0: x = Utils.random(0, canvas.width); y = -50; break;
                case 1: x = canvas.width + 50; y = Utils.random(0, canvas.height); break;
                case 2: x = Utils.random(0, canvas.width); y = canvas.height + 50; break;
                case 3: x = -50; y = Utils.random(0, canvas.height); break;
            }
            asteroids.push(new Asteroid(x, y, 'large', speed));
        }
        return asteroids;
    }
}
