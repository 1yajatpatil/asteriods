class PowerUp {
    constructor(x, y, type) {
        this.x = x;
        this.y = y;
        this.type = type;
        this.radius = 15;
        this.life = 600;
        this.maxLife = 600;
        this.rotation = 0;
        this.bobOffset = Utils.random(0, Math.PI * 2);

        switch (type) {
            case 'shield':
                this.color = '#00f';
                this.icon = 'S';
                break;
            case 'speed':
                this.color = '#0f0';
                this.icon = 'V';
                break;
            case 'multishot':
                this.color = '#f0f';
                this.icon = 'M';
                break;
            case 'life':
                this.color = '#f00';
                this.icon = '+';
                break;
            case 'multiplier':
                this.color = '#ff0';
                this.icon = 'x';
                break;
        }
    }

    update(canvas) {
        this.life--;
        this.rotation += 0.02;
        this.y += Math.sin(this.bobOffset) * 0.3;
        this.bobOffset += 0.05;
    }

    draw(ctx) {
        if (this.life < 120 && Math.floor(this.life / 10) % 2 === 0) {
            return;
        }

        const alpha = this.life / this.maxLife;
        ctx.globalAlpha = alpha;

        ctx.save();
        ctx.translate(this.x, this.y);

        ctx.strokeStyle = this.color;
        ctx.lineWidth = 2;
        ctx.shadowColor = this.color;
        ctx.shadowBlur = 15;

        ctx.beginPath();
        ctx.arc(0, 0, this.radius, 0, Math.PI * 2);
        ctx.stroke();

        ctx.fillStyle = this.color;
        ctx.font = '12px "Press Start 2P"';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(this.icon, 0, 0);

        ctx.restore();
        ctx.globalAlpha = 1;
    }

    isDead() {
        return this.life <= 0;
    }

    static spawn(canvas) {
        const types = ['shield', 'speed', 'multishot', 'life', 'multiplier'];
        const weights = [30, 25, 25, 10, 10];
        const totalWeight = weights.reduce((a, b) => a + b, 0);
        let random = Math.random() * totalWeight;
        let type = types[0];

        for (let i = 0; i < types.length; i++) {
            random -= weights[i];
            if (random <= 0) {
                type = types[i];
                break;
            }
        }

        return new PowerUp(
            Utils.random(50, canvas.width - 50),
            Utils.random(50, canvas.height - 50),
            type
        );
    }
}
