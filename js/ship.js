class Ship {
    constructor(x, y) {
        this.x = x;
        this.y = y;
        this.radius = 15;
        this.angle = -Math.PI / 2;
        this.velocity = { x: 0, y: 0 };
        this.rotationSpeed = 0.07;
        this.thrustPower = 0.12;
        this.friction = 0.99;
        this.maxSpeed = 8;
        this.isThrusting = false;
        this.isAlive = true;
        this.invincible = false;
        this.invincibleTimer = 0;
        this.invincibleDuration = 180;
        this.lives = 999;
        this.respawnTimer = 0;
        this.thrustFlicker = 0;

        this.aiTargetAngle = 0;
        this.aiShootCooldown = 0;
        this.aiAvoidTimer = 0;
    }

    respawn(canvas) {
        this.x = canvas.width / 2;
        this.y = canvas.height / 2;
        this.velocity = { x: 0, y: 0 };
        this.angle = -Math.PI / 2;
        this.isAlive = true;
        this.invincible = true;
        this.invincibleTimer = this.invincibleDuration;
        this.respawnTimer = 0;
    }

    findNearestThreat(asteroids) {
        let nearest = null;
        let minDist = Infinity;
        for (const a of asteroids) {
            const dist = Utils.distance(this.x, this.y, a.x, a.y);
            if (dist < minDist) {
                minDist = dist;
                nearest = a;
            }
        }
        return { asteroid: nearest, distance: minDist };
    }

    findBestTarget(asteroids) {
        let best = null;
        let bestScore = -Infinity;
        for (const a of asteroids) {
            const dist = Utils.distance(this.x, this.y, a.x, a.y);
            let sizeMultiplier = 1;
            if (a.size === 'small') sizeMultiplier = 3;
            else if (a.size === 'medium') sizeMultiplier = 2;
            const score = (sizeMultiplier * 1000) / (dist + 1);
            if (score > bestScore) {
                bestScore = score;
                best = a;
            }
        }
        return best;
    }

    findNearestPowerup(powerups) {
        let nearest = null;
        let minDist = Infinity;
        for (const p of powerups) {
            const dist = Utils.distance(this.x, this.y, p.x, p.y);
            if (dist < minDist) {
                minDist = dist;
                nearest = p;
            }
        }
        return nearest;
    }

    aiUpdate(canvas, asteroids, bullets, powerups) {
        if (!this.isAlive) return { shouldShoot: false };

        const threat = this.findNearestThreat(asteroids);
        const target = this.findBestTarget(asteroids);
        const powerup = this.findNearestPowerup(powerups);

        let targetX, targetY;
        let shouldShoot = false;
        let shouldThrust = false;

        if (threat.distance < 120 && threat.asteroid) {
            const dx = this.x - threat.asteroid.x;
            const dy = this.y - threat.asteroid.y;
            targetX = this.x + dx;
            targetY = this.y + dy;
            shouldThrust = true;
        } else if (powerup && Utils.distance(this.x, this.y, powerup.x, powerup.y) < 300) {
            targetX = powerup.x;
            targetY = powerup.y;
            shouldThrust = true;
        } else if (target) {
            targetX = target.x;
            targetY = target.y;
            const dist = Utils.distance(this.x, this.y, target.x, target.y);
            if (dist < 400) {
                shouldShoot = true;
            }
            shouldThrust = dist > 200;
        } else {
            targetX = canvas.width / 2;
            targetY = canvas.height / 2;
            shouldThrust = true;
        }

        const desiredAngle = Math.atan2(targetY - this.y, targetX - this.x);
        let angleDiff = desiredAngle - this.angle;
        while (angleDiff > Math.PI) angleDiff -= Math.PI * 2;
        while (angleDiff < -Math.PI) angleDiff += Math.PI * 2;

        const shootReady = this.aiShootCooldown <= 0 &&
            threat.distance < 500 &&
            Math.abs(angleDiff) < 0.3;

        if (shootReady) {
            shouldShoot = true;
            this.aiShootCooldown = 15;
        }

        return {
            rotateLeft: angleDiff < -0.1,
            rotateRight: angleDiff > 0.1,
            thrust: shouldThrust && Math.abs(angleDiff) < 0.5,
            shoot: shouldShoot
        };
    }

    update(canvas, keys, aiCommands = null) {
        if (!this.isAlive) return;

        if (this.invincible) {
            this.invincibleTimer--;
            if (this.invincibleTimer <= 0) {
                this.invincible = false;
            }
        }

        let rotateLeft, rotateRight, thrust;

        if (aiCommands) {
            rotateLeft = aiCommands.rotateLeft;
            rotateRight = aiCommands.rotateRight;
            thrust = aiCommands.thrust;
        } else {
            rotateLeft = keys['ArrowLeft'] || keys['KeyA'];
            rotateRight = keys['ArrowRight'] || keys['KeyD'];
            thrust = keys['ArrowUp'] || keys['KeyW'];
        }

        if (rotateLeft) {
            this.angle -= this.rotationSpeed;
        }
        if (rotateRight) {
            this.angle += this.rotationSpeed;
        }

        this.isThrusting = thrust;
        if (this.isThrusting) {
            this.velocity.x += Math.cos(this.angle) * this.thrustPower;
            this.velocity.y += Math.sin(this.angle) * this.thrustPower;
            this.thrustFlicker++;
        }

        this.velocity.x *= this.friction;
        this.velocity.y *= this.friction;

        const speed = Math.sqrt(this.velocity.x ** 2 + this.velocity.y ** 2);
        if (speed > this.maxSpeed) {
            this.velocity.x = (this.velocity.x / speed) * this.maxSpeed;
            this.velocity.y = (this.velocity.y / speed) * this.maxSpeed;
        }

        this.x += this.velocity.x;
        this.y += this.velocity.y;

        Utils.wrap(this, canvas);

        if (this.aiShootCooldown > 0) this.aiShootCooldown--;
    }

    draw(ctx) {
        if (!this.isAlive) return;

        if (this.invincible && Math.floor(this.invincibleTimer / 5) % 2 === 0) {
            return;
        }

        ctx.save();
        ctx.translate(this.x, this.y);
        ctx.rotate(this.angle);

        ctx.strokeStyle = '#0ff';
        ctx.lineWidth = 2;
        ctx.shadowColor = '#0ff';
        ctx.shadowBlur = 15;

        ctx.beginPath();
        ctx.moveTo(20, 0);
        ctx.lineTo(-15, -12);
        ctx.lineTo(-10, 0);
        ctx.lineTo(-15, 12);
        ctx.closePath();
        ctx.stroke();

        if (this.isThrusting && this.thrustFlicker % 4 < 2) {
            ctx.strokeStyle = '#f80';
            ctx.shadowColor = '#f80';
            ctx.beginPath();
            ctx.moveTo(-10, -6);
            ctx.lineTo(-20 - Utils.random(0, 10), 0);
            ctx.lineTo(-10, 6);
            ctx.stroke();
        }

        ctx.restore();
    }

    hit() {
        if (this.invincible || !this.isAlive) return false;
        this.isAlive = false;
        this.lives--;
        this.respawnTimer = 90;
        return true;
    }
}
