class Particle {
    constructor(x, y, color, speed, life) {
        this.x = x;
        this.y = y;
        this.color = color;
        this.speed = speed;
        this.life = life;
        this.maxLife = life;
        this.angle = Utils.random(0, Math.PI * 2);
        this.velocity = {
            x: Math.cos(this.angle) * speed,
            y: Math.sin(this.angle) * speed
        };
        this.radius = Utils.random(1, 3);
    }

    update() {
        this.x += this.velocity.x;
        this.y += this.velocity.y;
        this.life--;
        this.velocity.x *= 0.98;
        this.velocity.y *= 0.98;
    }

    draw(ctx) {
        const alpha = this.life / this.maxLife;
        ctx.globalAlpha = alpha;
        ctx.fillStyle = this.color;
        ctx.beginPath();
        ctx.arc(this.x, this.y, this.radius, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
    }

    isDead() {
        return this.life <= 0;
    }
}

class ParticleSystem {
    constructor() {
        this.particles = [];
    }

    emit(x, y, color, count, speed = 3, life = 30) {
        for (let i = 0; i < count; i++) {
            this.particles.push(new Particle(x, y, color, Utils.random(1, speed), Utils.random(10, life)));
        }
    }

    emitDirectional(x, y, color, angle, spread, count, speed = 3, life = 30) {
        for (let i = 0; i < count; i++) {
            const p = new Particle(x, y, color, Utils.random(1, speed), Utils.random(10, life));
            p.angle = angle + Utils.random(-spread, spread);
            p.velocity.x = Math.cos(p.angle) * p.speed;
            p.velocity.y = Math.sin(p.angle) * p.speed;
            this.particles.push(p);
        }
    }

    update() {
        this.particles = this.particles.filter(p => {
            p.update();
            return !p.isDead();
        });
    }

    draw(ctx) {
        this.particles.forEach(p => p.draw(ctx));
    }

    clear() {
        this.particles = [];
    }
}
