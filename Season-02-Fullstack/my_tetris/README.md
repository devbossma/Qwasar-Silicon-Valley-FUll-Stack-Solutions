# Welcome to My Tetris
***

## Task
The challenge is to create a fully-functional Tetris game that adheres to the official Tetris Guidelines established by The Tetris Company.
This includes implementing the Super Rotation System (SRS), 7-bag random generator, T-spin detection, proper scoring mechanics, lock delay with infinite spin prevention, and all three standard game modes (Marathon, Sprint, and Ultra).
The game must be built using only vanilla JavaScript without any external libraries (except the Math library), demonstrating pure DOM manipulation, canvas rendering, event handling, and complex game state management.

## Description
This project implements a complete Tetris game following the official 2009 Tetris Guidelines. The solution features:

### Architecture
- **Separation of Concerns**: The game is structured with three distinct files (HTML, CSS, JavaScript) following clean code principles
- **Game Loop**: Implements a proper game loop using `requestAnimationFrame` for smooth 60 FPS rendering
- **Event-Driven Design**: Controller inputs are handled through event listeners with proper key mapping for multiple control schemes

### Core Features Implemented
- **10×40 Playfield**: With 20 visible rows and proper collision detection
- **Super Rotation System (SRS)**: Complete wall kick implementation for all tetrominoes with accurate kick tables
- **7-Bag Random Generator**: Ensures fair piece distribution preventing long droughts
- **Ghost Piece**: Creative wireframe design with dashed borders and radial gradient fill
- **Hold Piece System**: One-time hold per lock with visual feedback
- **Lock Delay Mechanism**: 500ms delay with 15-move limit before permanent lock
- **T-Spin Detection**: 3-corner T detection with mini T-spin recognition
- **Back-to-Back Bonus**: 1.5× multiplier for consecutive Tetris or T-spin clears
- **Three Game Modes**:
  - **Marathon**: 15 levels with progressive speed increase
  - **Sprint**: Race to clear 40 lines
  - **Ultra**: Score maximum points in 2 minutes
- **Advanced Scoring System**: Points based on level multiplier, line clears, and special moves
- **Sound System**: Complete audio feedback for all game events (movement, rotation, landing, wall touch, locking, line clears, game over)
- **Countdown System**: 3-2-1 countdown before game starts and after pause/resume

### Visual Design
- Custom dark theme with neon accents
- Official Tetris colors for all tetrominoes (I=Cyan, O=Yellow, T=Purple, S=Green, Z=Red, J=Blue, L=Orange)
- Modern UI with gradient backgrounds and glassmorphism effects
- Responsive canvas rendering with proper grid visualization
- Six next pieces preview
- Real-time statistics display (score, lines, level, timer)

### Technical Highlights
- Pure vanilla JavaScript implementation (no frameworks or game libraries)
- Efficient collision detection algorithm
- State management for complex game logic
- Frame-independent timing for consistent gameplay across devices
- Proper pause/resume functionality with state preservation
- Multiple keyboard control schemes (arrows, WASD alternatives, numpad)

## Installation

### Prerequisites
- Node.js installed on your system
- A modern web browser (Chrome, Firefox, Safari, or Edge)

### Setup Steps

1. **Clone or download the project files**
```bash

    git clone git@git.us.qwasar.io:my_tetris_198811_xqfils/my_tetris.git

   # than Ensure you have these files in your project directory:
   my_tetris/
   ├── sounds/
   │   ├── move.mp3
   │   ├── rotate.mp3
   │   ├── soft-drop.mp3
   │   ├── hard-drop.mp3
   │   ├── hold.wav
   │   ├── landing.mp3
   │   ├── wall.mp3
   │   ├── lock.mp3
   │   ├── 1-line-cleared.mp3
   │   ├── 2-line-cleared.mp3
   │   ├── 3-line-cleared.mp3
   │   ├── tetris.mp3
   │   ├── game-level-up.mp3
   │   ├── game-over.mp3
   │   ├── start-timer.mp3
   │   └── tick-tock-ultra-mode-timer.mp3
   │   └── korobeiniki.mp3
   ├── index.html
   ├── style.css
   ├── my_tetris.js
   ├── html_server.js
   └── Tetris_logo.png
```

2. **Start the local server**
```bash
   node html_server.js
```

3. **Access the game**
   - Open your browser
   - Navigate to: `http://web-XXXXXXXXX.docode.YYYY.qwasar.io`
   - Replace `XXXXXXXXX` with your actual workspace ID
   - Or use `http://localhost:8080` if running locally

## Usage

### Starting the Game

1. **Welcome Screen**: Click "START GAME" button
2. **Mode Selection**: Choose from three game modes:
   - **MARATHON**: Classic mode with 15 progressive levels
   - **SPRINT**: Speed mode - clear 40 lines as fast as possible
   - **ULTRA**: Time attack - maximize score in 2 minutes
3. **Countdown**: Watch the 3-2-1 countdown, then play!

### Controls

#### Primary Controls (Arrow Keys)
```
↑ / X          - Rotate clockwise
↓              - Soft drop (move down faster)
←              - Move left
→              - Move right
SPACE          - Hard drop (instant placement)
SHIFT / C      - Hold piece
ESC / F1       - Pause game
```

#### Alternative Controls (Z Rotation)
```
Z / CTRL       - Rotate counter-clockwise
```

#### Numpad Controls
```
8              - Hard drop
4              - Move left
6              - Move right
2              - Soft drop
1, 5, 9        - Rotate clockwise
3, 7           - Rotate counter-clockwise
0              - Hold piece
```

### Gameplay Tips

- **Use Ghost Piece**: The wireframe outline shows where your piece will land
- **Hold Strategy**: Save I-pieces or T-pieces for critical moments
- **T-Spins**: Rotate T-pieces into tight spots for bonus points
- **Back-to-Back**: Chain Tetris (4-line clears) or T-spins for 1.5× multiplier
- **Lock Delay**: You have 500ms and 15 moves to adjust piece position after landing
- **Next Pieces**: Plan ahead using the 6-piece preview on the right

### Scoring System

| Action | Base Points | With Level Multiplier |
|--------|-------------|----------------------|
| Single | 100 | 100 × level |
| Double | 300 | 300 × level |
| Triple | 500 | 500 × level |
| Tetris | 800 | 800 × level |
| T-Spin Single | 800 | 800 × level |
| T-Spin Double | 1200 | 1200 × level |
| T-Spin Triple | 1600 | 1600 × level |
| Soft Drop | 1 per cell | No multiplier |
| Hard Drop | 2 per cell | No multiplier |

**Back-to-Back Bonus**: Consecutive Tetris or T-spin clears multiply points by 1.5×

### Game Modes Details

**Marathon Mode**:
- Start at Level 1
- Level up every 10 lines cleared
- Maximum Level 15
- Game ends on block out or lock out
- Speed increases with each level

**Sprint Mode**:
- Clear exactly 40 lines
- Race against time
- No level progression
- Fastest completion wins

**Ultra Mode**:
- 2-minute time limit
- Maximize your score
- Timer counts down
- Tick-tock sound in final 10 seconds
- Game ends when timer reaches 0

### Sound Effects

The game includes complete audio feedback:
- **Movement sounds**: Left/right movement, rotation
- **Landing sound**: When piece touches surface
- **Wall touch**: When piece hits boundary
- **Lock sound**: When piece permanently places
- **Drop sounds**: Soft drop and hard drop
- **Line clears**: Different sounds for 1, 2, 3, and 4 lines
- **Special sounds**: Hold piece, level up, game over
- **Background music**: Korobeiniki (the classic Tetris theme)

### Game Over Conditions

The game ends when:
- **Block Out**: A new piece spawns overlapping existing blocks
- **Lock Out**: A piece locks completely above the visible playfield
- **Time Out** (Ultra mode only): 2-minute timer expires
- **Goal Complete** (Sprint mode only): 40 lines cleared

## Copyright Notice

This implementation displays the official Tetris copyright notice:

> Tetris © 1985~2025 Tetris Holding. Tetris logos, Tetris theme song and Tetriminos are trademarks of Tetris Holding. The Tetris trade dress is owned by Tetris Holding. Licensed to The Tetris Company. Tetris Game Design by Alexey Pajitnov. Tetris Logo Design by Roger Dean. All Rights Reserved.

## Technical Specifications

- **Language**: Vanilla JavaScript (ES6+)
- **Rendering**: HTML5 Canvas API
- **Audio**: Web Audio API
- **Styling**: CSS3 with custom properties
- **Code Style**: Airbnb JavaScript Style Guide
- **Browser Support**: Modern browsers with ES6 support

## Project Structure
```
index.html       - Main HTML structure with three screens
style.css        - Complete styling with custom CSS variables
my_tetris.js     - Game logic, rendering, and controller
html_server.js   - Local development server
```

### The Core Team

Developed as a demonstration of pure JavaScript game development skills following the official Tetris Guidelines and best practices in game architecture.

---

<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>