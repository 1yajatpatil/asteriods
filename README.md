# Asteroids Auto-Play Demo

A classic **Asteroids** arcade game that **auto-plays itself** - built with pure HTML5, CSS3, and JavaScript. Watch the AI ship navigate through asteroids in real-time!

**[Watch Live Demo](https://1yajatpatil.github.io/asteroids)**

![Asteroids Game](https://img.shields.io/badge/STATUS-AUTO--PLAY-brightgreen) ![License](https://img.shields.io/badge/LICENSE-MIT-blue) ![Tech](https://img.shields.io/badge/TECH-HTML5/CSS3/JS-yellow)

---

## About

This is an **automated demo** of the classic Asteroids game. The AI-controlled ship:
- Automatically targets and destroys asteroids
- Collects power-ups
- Avoids collisions
- Plays indefinitely with infinite lives

Perfect for embedding on your GitHub profile as a living, breathing showcase!

---

## Features

- **Infinite Auto-Play** - Game runs forever without user input
- **Smart AI** - Ship autonomously targets asteroids and avoids threats
- **5 Power-ups** - Shield, Speed Boost, Multi-shot, Extra Life, Score Multiplier
- **Unlimited Levels** - Difficulty increases as you progress
- **Retro Aesthetic** - Pixel art graphics with CRT scanline effects
- **High Score System** - Scores saved locally in your browser
- **Responsive Design** - Works on desktop and mobile browsers

---

## How It Works

The AI uses a threat-based targeting system:
1. **Threat Detection** - Identifies nearest asteroid as potential threat
2. **Smart Targeting** - Prioritizes asteroids by size and distance
3. **Evasive Maneuvers** - Dodges incoming asteroids when too close
4. **Power-up Collection** - Actively seeks power-ups when nearby

---

## How to Run Locally

### Prerequisites
- A modern web browser (Chrome, Firefox, Safari, Edge)
- No build tools or dependencies required!

### Steps

1. **Clone the repository**
   ```bash
   git clone https://github.com/1yajatpatil/asteroids.git
   ```

2. **Navigate to directory**
   ```bash
   cd asteroids
   ```

3. **Open in browser**
   ```bash
   # macOS
   open index.html
   
   # Windows
   start index.html
   
   # Linux
   xdg-open index.html
   ```

4. **Watch!** The game starts automatically

---

## Project Structure

```
asteroids/
├── index.html          # Main game page
├── css/
│   └── style.css       # Retro styling + CRT effects
├── js/
│   ├── main.js         # Game loop + initialization
│   ├── ship.js         # AI-controlled ship logic
│   ├── asteroid.js     # Asteroid spawning/movement
│   ├── bullet.js       # Bullet/projectile logic
│   ├── powerup.js      # Power-up system
│   ├── particles.js    # Explosion particle effects
│   └── utils.js        # Math helpers, collision detection
├── README.md           # This file
├── PROFILE_README.md   # GitHub profile content
├── LICENSE             # MIT License
└── .gitignore
```

---

## Deployment to GitHub Pages

1. Create a new repository named `asteroids` on GitHub
2. Push your code to the `main` branch
3. Go to **Settings** → **Pages**
4. Under **Source**, select **Deploy from a branch**
5. Choose `main` branch and `/ (root)` folder
6. Click **Save**
7. Your demo will be live at: `https://1yajatpatil.github.io/asteroids`

---

## Adding to Your GitHub Profile

1. Create a repository with your username (e.g., `1yajatpatil/1yajatpatil`)
2. Use the `PROFILE_README.md` as your README.md
3. Your profile will display a "Watch Live Demo" button linking to the game

---

## Technical Details

### Technologies Used
- **HTML5 Canvas** - 2D rendering
- **CSS3** - Styling, animations, CRT effects
- **Vanilla JavaScript (ES6+)** - Game logic and AI
- **Web APIs** - Canvas API, localStorage

### AI Features
- Threat-based navigation system
- Predictive targeting
- Dynamic difficulty adaptation
- Power-up prioritization

### Browser Compatibility
- Chrome 60+
- Firefox 55+
- Safari 11+
- Edge 79+

---

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

---

## Acknowledgments

- Inspired by the classic **Asteroids** arcade game by Atari (1979)
- Font: [Press Start 2P](https://fonts.google.com/specimen/Press+Start+2P) from Google Fonts
