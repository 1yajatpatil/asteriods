const Game = {
    canvas: null,
    ctx: null,
    ship: null,
    asteroids: [],
    bullets: [],
    powerups: [],
    particles: new ParticleSystem(),
    keys: {},
    score: 0,
    level: 1,
    highScore: parseInt(localStorage.getItem('asteroidsHighScore')) || 0,
    gameState: 'playing',
    shootCooldown: 0,
    activePowerups: {},
    powerupTimer: 0,

    init() {
        this.canvas = document.getElementById('gameCanvas');
        this.ctx = this.canvas.getContext('2d');
        this.resize();
        window.addEventListener('resize', () => this.resize());
        document.getElementById('highscore').textContent = this.highScore;
        this.startGame();
        this.gameLoop();
    },

    resize() {
        const container = document.getElementById('game-container');
        this.canvas.width = container.clientWidth;
        this.canvas.height = container.clientHeight;
    },

    startGame() {
        this.gameState = 'playing';
        this.score = 0;
        this.level = 1;
        this.bullets = [];
        this.powerups = [];
        this.particles.clear();
        this.activePowerups = {};
        this.updateUI();

        this.ship = new Ship(this.canvas.width / 2, this.canvas.height / 2);
        this.asteroids = Asteroid.spawn(this.canvas, 4, 1);
    },

    shoot() {
        if (this.shootCooldown > 0 || !this.ship.isAlive) return;
        this.shootCooldown = 10;

        const baseAngle = this.ship.angle;
        if (this.activePowerups.multishot) {
            for (let i = -1; i <= 1; i++) {
                this.bullets.push(new Bullet(
                    this.ship.x + Math.cos(baseAngle) * 20,
                    this.ship.y + Math.sin(baseAngle) * 20,
                    baseAngle + i * 0.2
                ));
            }
        } else {
            this.bullets.push(new Bullet(
                this.ship.x + Math.cos(baseAngle) * 20,
                this.ship.y + Math.sin(baseAngle) * 20,
                baseAngle
            ));
        }
    },

    nextLevel() {
        this.level++;
        const asteroidCount = Math.min(4 + this.level * 2, 20);
        const speed = 1 + (this.level - 1) * 0.15;
        this.asteroids = Asteroid.spawn(this.canvas, asteroidCount, speed);

        if (this.level % 3 === 0 && Math.random() < 0.5) {
            this.powerups.push(PowerUp.spawn(this.canvas));
        }
    },

    activatePowerup(type) {
        const durations = {
            shield: 600,
            speed: 600,
            multishot: 900,
            multiplier: 1200
        };

        if (type === 'life') {
            this.ship.lives = Math.min(this.ship.lives + 1, 999);
            this.updateLives();
            return;
        }

        this.activePowerups[type] = durations[type] || 600;
        if (type === 'shield') {
            this.ship.invincible = true;
            this.ship.invincibleTimer = durations[type];
        }
    },

    updatePowerups() {
        for (const type in this.activePowerups) {
            this.activePowerups[type]--;
            if (this.activePowerups[type] <= 0) {
                delete this.activePowerups[type];
                if (type === 'shield') {
                    this.ship.invincible = false;
                }
            }
        }
    },

    updateUI() {
        document.getElementById('score').textContent = this.score;
        document.getElementById('level').textContent = this.level;
        document.getElementById('highscore').textContent = this.highScore;
    },

    update() {
        if (this.gameState !== 'playing') return;

        if (this.shootCooldown > 0) this.shootCooldown--;

        const aiCommands = this.ship.aiUpdate(
            this.canvas,
            this.asteroids,
            this.bullets,
            this.powerups
        );

        this.ship.update(this.canvas, this.keys, aiCommands);

        if (aiCommands.shoot) {
            this.shoot();
        }

        if (this.ship.isThrusting && this.ship.isAlive) {
            this.particles.emitDirectional(
                this.ship.x - Math.cos(this.ship.angle) * 15,
                this.ship.y - Math.sin(this.ship.angle) * 15,
                '#f80',
                this.ship.angle + Math.PI,
                0.3,
                2,
                2,
                15
            );
        }

        this.bullets.forEach(b => b.update());
        this.bullets = this.bullets.filter(b => !b.isDead(this.canvas));

        this.asteroids.forEach(a => a.update(this.canvas));

        this.powerups.forEach(p => p.update(this.canvas));
        this.powerups = this.powerups.filter(p => !p.isDead());

        this.particles.update();
        this.updatePowerups();

        this.checkCollisions();
        this.updateUI();

        if (this.asteroids.length === 0) {
            this.nextLevel();
        }

        if (!this.ship.isAlive) {
            this.ship.respawnTimer--;
            if (this.ship.respawnTimer <= 0) {
                this.ship.respawn(this.canvas);
                this.updateLives();
            }
        }
    },

    checkCollisions() {
        for (let i = this.bullets.length - 1; i >= 0; i--) {
            for (let j = this.asteroids.length - 1; j >= 0; j--) {
                if (Utils.circleCollision(this.bullets[i], this.asteroids[j])) {
                    const asteroid = this.asteroids[j];
                    let points = asteroid.points;
                    if (this.activePowerups.multiplier) points *= 2;
                    this.score += points;

                    this.particles.emit(asteroid.x, asteroid.y, '#fff', 20, 4, 25);

                    const children = asteroid.split();
                    this.asteroids.splice(j, 1);
                    this.asteroids.push(...children);
                    this.bullets.splice(i, 1);

                    if (Math.random() < 0.08) {
                        this.powerups.push(PowerUp.spawn(this.canvas));
                    }

                    break;
                }
            }
        }

        if (this.ship.isAlive) {
            for (let i = this.asteroids.length - 1; i >= 0; i--) {
                if (Utils.circleCollision(this.ship, this.asteroids[i])) {
                    if (this.ship.hit()) {
                        this.particles.emit(this.ship.x, this.ship.y, '#0ff', 30, 5, 40);
                        this.particles.emit(this.ship.x, this.ship.y, '#fff', 20, 3, 30);

                        const asteroid = this.asteroids[i];
                        const children = asteroid.split();
                        this.asteroids.splice(i, 1);
                        this.asteroids.push(...children);
                    }
                    break;
                }
            }
        }

        for (let i = this.powerups.length - 1; i >= 0; i--) {
            if (this.ship.isAlive && Utils.circleCollision(this.ship, this.powerups[i])) {
                this.activatePowerup(this.powerups[i].type);
                this.particles.emit(this.powerups[i].x, this.powerups[i].y, '#ff0', 15, 3, 20);
                this.powerups.splice(i, 1);
            }
        }

        if (this.score > this.highScore) {
            this.highScore = this.score;
            localStorage.setItem('asteroidsHighScore', this.highScore);
        }
    },

    draw() {
        this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);

        this.ctx.fillStyle = '#0a0a0a';
        this.ctx.fillRect(0, 0, this.canvas.width, this.canvas.height);

        this.asteroids.forEach(a => a.draw(this.ctx));
        this.powerups.forEach(p => p.draw(this.ctx));
        this.bullets.forEach(b => b.draw(this.ctx));
        this.particles.draw(this.ctx);
        if (this.ship) this.ship.draw(this.ctx);

        if (this.activePowerups.shield && this.ship.isAlive) {
            this.ctx.strokeStyle = 'rgba(0, 100, 255, 0.3)';
            this.ctx.lineWidth = 3;
            this.ctx.beginPath();
            this.ctx.arc(this.ship.x, this.ship.y, 30, 0, Math.PI * 2);
            this.ctx.stroke();
        }
    },

    gameLoop() {
        this.update();
        this.draw();
        requestAnimationFrame(() => this.gameLoop());
    }
};

window.addEventListener('load', () => Game.init());
