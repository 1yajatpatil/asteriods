const Utils = {
    random(min, max) {
        return Math.random() * (max - min) + min;
    },

    randomInt(min, max) {
        return Math.floor(Math.random() * (max - min + 1)) + min;
    },

    distance(x1, y1, x2, y2) {
        return Math.sqrt((x2 - x1) ** 2 + (y2 - y1) ** 2);
    },

    wrap(obj, canvas) {
        if (obj.x < -obj.radius) obj.x = canvas.width + obj.radius;
        if (obj.x > canvas.width + obj.radius) obj.x = -obj.radius;
        if (obj.y < -obj.radius) obj.y = canvas.height + obj.radius;
        if (obj.y > canvas.height + obj.radius) obj.y = -obj.radius;
    },

    circleCollision(obj1, obj2) {
        const dist = this.distance(obj1.x, obj1.y, obj2.x, obj2.y);
        return dist < obj1.radius + obj2.radius;
    },

    polygon(ctx, x, y, radius, sides, rotation = 0) {
        ctx.beginPath();
        for (let i = 0; i < sides; i++) {
            const angle = (i / sides) * Math.PI * 2 + rotation;
            const px = x + Math.cos(angle) * radius;
            const py = y + Math.sin(angle) * radius;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
    },

    irregularPolygon(ctx, x, y, radius, sides, rotation = 0) {
        ctx.beginPath();
        for (let i = 0; i < sides; i++) {
            const angle = (i / sides) * Math.PI * 2 + rotation;
            const offset = Utils.random(0.7, 1.3);
            const px = x + Math.cos(angle) * radius * offset;
            const py = y + Math.sin(angle) * radius * offset;
            if (i === 0) ctx.moveTo(px, py);
            else ctx.lineTo(px, py);
        }
        ctx.closePath();
    }
};
