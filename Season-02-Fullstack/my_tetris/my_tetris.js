// ============================================================================
// TETRIS GAME IMPLEMENTATION
// Following Official Tetris Guidelines (2009)
// ============================================================================

// ============================================================================
// CONSTANTS AND CONFIGURATION
// ============================================================================

/**
 * Game board dimensions
 * COLS: Number of columns in the playfield (standard Tetris width)
 * ROWS: Total rows including hidden spawn area (40 total)
 * VISIBLE_ROWS: Rows visible to player (20 rows)
 * BLOCK_SIZE: Size of each tetromino block in pixels
 */
const COLS = 10;
const ROWS = 40;
const VISIBLE_ROWS = 20;
const BLOCK_SIZE = 32;

/**
 * Official Tetris tetromino colors
 * Each piece type has a specific color according to Tetris Guidelines
 */
const COLORS = {
    I: '#00f0f0', // Cyan - I-piece (line piece)
    O: '#f0f000', // Yellow - O-piece (square)
    T: '#a000f0', // Purple - T-piece
    S: '#00f000', // Green - S-piece
    Z: '#f00000', // Red - Z-piece
    J: '#0000f0', // Blue - J-piece
    L: '#f0a000'  // Orange - L-piece
};

/**
 * Tetromino shapes using Super Rotation System (SRS)
 * Each shape is represented as a 2D array where:
 * - 1 represents a filled block
 * - 0 represents an empty space
 * Shapes are defined in their spawn orientation
 */
const SHAPES = {
    I: [[0, 0, 0, 0], [1, 1, 1, 1], [0, 0, 0, 0], [0, 0, 0, 0]], // 4x4 grid for I-piece
    O: [[1, 1], [1, 1]],                                           // 2x2 grid for O-piece
    T: [[0, 1, 0], [1, 1, 1], [0, 0, 0]],                         // 3x3 grid for T-piece
    S: [[0, 1, 1], [1, 1, 0], [0, 0, 0]],                         // 3x3 grid for S-piece
    Z: [[1, 1, 0], [0, 1, 1], [0, 0, 0]],                         // 3x3 grid for Z-piece
    J: [[1, 0, 0], [1, 1, 1], [0, 0, 0]],                         // 3x3 grid for J-piece
    L: [[0, 0, 1], [1, 1, 1], [0, 0, 0]]                          // 3x3 grid for L-piece
};

/**
 * SRS (Super Rotation System) Wall Kick Data
 * Defines offset tests for rotation attempts when blocked
 * Format: 'currentRotation->newRotation': [[x, y], [x, y], ...]
 * Each array contains 5 kick tests to try in order
 * 
 * JLSTZ: Wall kicks for J, L, S, T, Z pieces
 * I: Special wall kicks for I-piece (uses different kick table)
 */
const WALL_KICKS = {
    JLSTZ: {
        '0->1': [[0, 0], [-1, 0], [-1, 1], [0, -2], [-1, -2]],  // 0° to 90° clockwise
        '1->0': [[0, 0], [1, 0], [1, -1], [0, 2], [1, 2]],       // 90° to 0° counter-clockwise
        '1->2': [[0, 0], [1, 0], [1, -1], [0, 2], [1, 2]],       // 90° to 180° clockwise
        '2->1': [[0, 0], [-1, 0], [-1, 1], [0, -2], [-1, -2]],   // 180° to 90° counter-clockwise
        '2->3': [[0, 0], [1, 0], [1, 1], [0, -2], [1, -2]],      // 180° to 270° clockwise
        '3->2': [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]],    // 270° to 180° counter-clockwise
        '3->0': [[0, 0], [-1, 0], [-1, -1], [0, 2], [-1, 2]],    // 270° to 0° clockwise
        '0->3': [[0, 0], [1, 0], [1, 1], [0, -2], [1, -2]]       // 0° to 270° counter-clockwise
    },
    I: {
        '0->1': [[0, 0], [-2, 0], [1, 0], [-2, -1], [1, 2]],     // I-piece specific kicks
        '1->0': [[0, 0], [2, 0], [-1, 0], [2, 1], [-1, -2]],
        '1->2': [[0, 0], [-1, 0], [2, 0], [-1, 2], [2, -1]],
        '2->1': [[0, 0], [1, 0], [-2, 0], [1, -2], [-2, 1]],
        '2->3': [[0, 0], [2, 0], [-1, 0], [2, 1], [-1, -2]],
        '3->2': [[0, 0], [-2, 0], [1, 0], [-2, -1], [1, 2]],
        '3->0': [[0, 0], [1, 0], [-2, 0], [1, -2], [-2, 1]],
        '0->3': [[0, 0], [-1, 0], [2, 0], [-1, 2], [2, -1]]
    }
};

/**
 * Scoring system based on Tetris Guidelines
 * Base points are multiplied by current level
 * Back-to-back Tetris/T-Spins receive 1.5x multiplier
 */
const SCORES = {
    SINGLE: 100,           // 1 line clear
    DOUBLE: 300,           // 2 lines clear
    TRIPLE: 500,           // 3 lines clear
    TETRIS: 800,           // 4 lines clear (Tetris!)
    MINI_T_SPIN: 100,      // Mini T-spin
    T_SPIN_SINGLE: 800,    // T-spin with 1 line
    T_SPIN_DOUBLE: 1200,   // T-spin with 2 lines
    T_SPIN_TRIPLE: 1600,   // T-spin with 3 lines
    SOFT_DROP: 1,          // Points per cell soft dropped
    HARD_DROP: 2           // Points per cell hard dropped
};

// ============================================================================
// GAME STATE
// ============================================================================

/**
 * Global game state object
 * Contains all variables needed to track game progress and current state
 */
const game = {
    board: [],                      // 2D array representing the playfield
    currentPiece: null,             // Currently falling tetromino
    holdPiece: null,                // Piece in hold box (can be swapped once per lock)
    canHold: true,                  // Whether hold can be used (resets after lock)
    nextPieces: [],                 // Queue of upcoming pieces (shows 6)
    bag: [],                        // Current 7-bag for random generation
    score: 0,                       // Current score
    lines: 0,                       // Total lines cleared
    level: 1,                       // Current level (1-15)
    gameOver: false,                // Game over flag
    paused: false,                  // Pause state
    mode: 'marathon',               // Game mode: 'marathon', 'sprint', or 'ultra'
    timer: 120,                     // Timer for ultra mode (2 minutes = 120 seconds)
    lastDrop: 0,                    // Timestamp of last automatic drop
    dropInterval: 1000,             // Milliseconds between automatic drops
    lockDelay: 500,                 // Lock delay in milliseconds (500ms standard)
    lockTimer: 0,                   // Current lock delay timer
    ghostY: 0,                      // Y position of ghost piece
    lastClear: null,                // Type of last clear ('tetris', 't-spin', or null)
    movesBeforeLock: 0,             // Count of moves during lock delay (max 15)
    lastRotation: null,             // Last rotation data for T-spin detection
    isOnSurface: false,             // Whether piece is currently touching ground
    hasPlayedLandingSound: false,   // Flag to play landing sound only once
    gameId: 0                       // Unique ID for current game instance
};

// ============================================================================
// SOUND MANAGEMENT
// ============================================================================

/**
 * Sound effects manager
 * Stores Audio objects for all game sounds
 */
const sounds = {
    move: null,          // Left/right movement
    rotate: null,        // Piece rotation
    softDrop: null,      // Soft drop (down arrow)
    hardDrop: null,      // Hard drop (space bar)
    hold: null,          // Hold piece swap
    lineClear1: null,    // Single line clear
    lineClear2: null,    // Double line clear
    lineClear3: null,    // Triple line clear
    tetris: null,        // Tetris (4 lines)
    levelUp: null,       // Level increase
    gameOver: null,      // Game over
    startTimer: null,    // Countdown timer
    tickTock: null,      // Ultra mode final 10 seconds
    korobeiniki: null,   // Background music (Korobeiniki theme)
    landing: null,       // Piece lands on surface
    touchWall: null,     // Piece touches wall
    lock: null           // Piece locks to board
};

/**
 * Initialize all sound objects from audio files
 * Loads sounds from sounds/ directory
 * Handles missing files gracefully with error logging
 */
function initSounds() {
    const soundFiles = {
        move: 'sounds/move.mp3',
        rotate: 'sounds/rotate.mp3',
        softDrop: 'sounds/soft-drop.mp3',
        hardDrop: 'sounds/hard-drop.wav',
        hold: 'sounds/hold.wav',
        lineClear1: 'sounds/1-line-cleared.mp3',
        lineClear2: 'sounds/2-lines-cleared.mp3',
        lineClear3: 'sounds/3-lines-cleared.mp3',
        tetris: 'sounds/tetris.mp3',
        levelUp: 'sounds/game-level-up.mp3',
        gameOver: 'sounds/game-over.mp3',
        startTimer: 'sounds/start-timer.mp3',
        tickTock: 'sounds/reminder-timer.mp3',
        korobeiniki: './sounds/korobeiniki.mp3',
        landing: 'sounds/landing.wav',
        touchWall: 'sounds/wall.mp3',
        lock: 'sounds/lock.mp3'
    };

    // Create Audio object for each sound file
    for (let key in soundFiles) {
        sounds[key] = new Audio(soundFiles[key]);
        sounds[key].onerror = () => console.log(`Sound ${key} not found`);
    }
}

/**
 * Play a sound effect by name
 * @param {string} soundName - Key from sounds object
 * Resets playback position to start (except for looping sounds)
 */
function playSound(soundName) {
    if (sounds[soundName]) {
        // Don't reset ticktock timer (let it loop naturally)
        if (soundName != "tickTock") {
            sounds[soundName].currentTime = 0;
        }
        sounds[soundName].play().catch(() => { });
    }
}

/**
 * Stop a sound effect by name
 * @param {string} soundName - Key from sounds object
 * Resets to beginning and pauses playback
 */
function stopSound(soundName) {
    if (sounds[soundName]) {
        sounds[soundName].currentTime = 0;
        sounds[soundName].pause.catch(() => { });
    }
}

// ============================================================================
// RANDOM PIECE GENERATION (7-BAG SYSTEM)
// ============================================================================

/**
 * Generate a random bag of all 7 tetrominos
 * Uses Fisher-Yates shuffle algorithm
 * @returns {Array} Shuffled array of all 7 piece types
 * 
 * This ensures fair distribution - you'll never go more than
 * 12 pieces without seeing each tetromino type
 */
function generateBag() {
    const pieces = ['I', 'O', 'T', 'S', 'Z', 'J', 'L'];

    // Fisher-Yates shuffle
    for (let i = pieces.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [pieces[i], pieces[j]] = [pieces[j], pieces[i]];
    }

    return pieces;
}

/**
 * Get next piece from the bag
 * Automatically generates new bag when current bag is empty
 * @returns {string} Next piece type ('I', 'O', 'T', 'S', 'Z', 'J', or 'L')
 */
function getNextPiece() {
    if (game.bag.length === 0) {
        game.bag = generateBag();
    }
    return game.bag.shift();
}

// ============================================================================
// BOARD MANAGEMENT
// ============================================================================

/**
 * Initialize empty game board
 * Creates 40x10 grid filled with zeros (empty cells)
 * Non-zero values represent locked piece colors
 */
function initBoard() {
    game.board = Array(ROWS).fill().map(() => Array(COLS).fill(0));
}

// ============================================================================
// PIECE CREATION AND MANIPULATION
// ============================================================================

/**
 * Create a new tetromino piece
 * @param {string} type - Piece type ('I', 'O', 'T', 'S', 'Z', 'J', 'L')
 * @returns {Object} Piece object with shape, position, rotation, and color
 * 
 * Spawns pieces at official positions:
 * - I and O pieces spawn in center columns
 * - Other pieces spawn in left-center columns
 * - I spawns at row 19, others at row 20
 */
function createPiece(type) {
    const shape = SHAPES[type];
    const spawnCol = type === 'I' || type === 'O' ? 3 : 3;
    const spawnRow = type === 'I' ? 19 : 20;

    return {
        type: type,                                // Piece identifier
        shape: JSON.parse(JSON.stringify(shape)),  // Deep copy of shape array
        x: spawnCol,                               // Column position
        y: spawnRow,                               // Row position
        rotation: 0,                               // Current rotation state (0-3)
        color: COLORS[type]                        // Piece color
    };
}

/**
 * Check for collision between piece and board/boundaries
 * @param {Object} piece - Piece to check
 * @param {number} offsetX - Horizontal offset to test
 * @param {number} offsetY - Vertical offset to test
 * @param {Array} newShape - Optional shape to test (for rotation)
 * @returns {boolean} True if collision detected
 * 
 * Collision occurs when:
 * - Piece goes out of bounds (left, right, or bottom)
 * - Piece overlaps with locked blocks on board
 */
function collision(piece, offsetX = 0, offsetY = 0, newShape = null) {
    const shape = newShape || piece.shape;

    // Check each filled cell in the piece
    for (let y = 0; y < shape.length; y++) {
        for (let x = 0; x < shape[y].length; x++) {
            if (shape[y][x]) {
                const newX = piece.x + x + offsetX;
                const newY = piece.y + y + offsetY;

                // Check boundaries
                if (newX < 0 || newX >= COLS || newY >= ROWS) {
                    return true;
                }

                // Check collision with locked pieces (only if in visible area)
                if (newY >= 0 && game.board[newY][newX]) {
                    return true;
                }
            }
        }
    }
    return false;
}

/**
 * Rotate a piece shape 90 degrees
 * @param {Object} piece - Piece to rotate
 * @param {number} direction - 1 for clockwise, -1 for counter-clockwise
 * @returns {Array} New rotated shape array
 * 
 * Uses matrix transposition and reversal algorithm
 */
function rotate(piece, direction) {
    const size = piece.shape.length;
    const newShape = Array(size).fill().map(() => Array(size).fill(0));

    for (let y = 0; y < size; y++) {
        for (let x = 0; x < size; x++) {
            if (direction === 1) {
                // Clockwise: transpose then reverse each row
                newShape[x][size - 1 - y] = piece.shape[y][x];
            } else {
                // Counter-clockwise: reverse each row then transpose
                newShape[size - 1 - x][y] = piece.shape[y][x];
            }
        }
    }

    return newShape;
}

/**
 * Attempt rotation with SRS wall kicks
 * @param {number} direction - 1 for clockwise, -1 for counter-clockwise
 * @returns {boolean} True if rotation successful
 * 
 * Tests rotation with up to 5 different position offsets (kicks)
 * according to Super Rotation System rules
 */
function tryRotate(direction) {
    const piece = game.currentPiece;
    const newRotation = (piece.rotation + direction + 4) % 4;
    const newShape = rotate(piece, direction);

    // Get appropriate wall kick data for this piece type
    const kickType = piece.type === 'I' ? 'I' : 'JLSTZ';
    const kickKey = `${piece.rotation}->${newRotation}`;
    const kicks = WALL_KICKS[kickType][kickKey] || [[0, 0]];

    // Try each kick position in order
    for (let kick of kicks) {
        if (!collision(piece, kick[0], kick[1], newShape)) {
            // Rotation successful with this kick
            game.lastRotation = { kick: kick, rotation: newRotation };
            piece.shape = newShape;
            piece.rotation = newRotation;
            piece.x += kick[0];
            piece.y += kick[1];
            game.movesBeforeLock++;
            playSound('rotate');
            return true;
        }
    }

    return false;
}

/**
 * Move piece horizontally
 * @param {number} dir - Direction (-1 for left, 1 for right)
 * @returns {boolean} True if move successful
 * 
 * Plays appropriate sound for movement or wall collision
 */
function move(dir) {
    if (!game.currentPiece || game.gameOver || game.paused) return false;

    const piece = game.currentPiece;

    if (!collision(piece, dir, 0)) {
        piece.x += dir;
        game.movesBeforeLock++;
        playSound('move');
        return true;
    } else {
        // Play wall touch sound when blocked
        playSound('touchWall');
    }

    return false;
}

/**
 * Soft drop - move piece down one row
 * @returns {boolean} True if drop successful
 * 
 * Awards 1 point per cell dropped
 * Player can still control piece after soft drop
 */
function softDrop() {
    if (!game.currentPiece || game.gameOver || game.paused) return false;

    const piece = game.currentPiece;

    if (!collision(piece, 0, 1)) {
        piece.y += 1;
        game.score += SCORES.SOFT_DROP;
        playSound('softDrop');
        return true;
    }

    return false;
}

/**
 * Hard drop - instantly drop piece to bottom
 * Awards 2 points per cell dropped
 * Immediately locks piece (no lock delay)
 */
function hardDrop() {
    if (!game.currentPiece || game.gameOver || game.paused) return;

    const piece = game.currentPiece;
    let dropDistance = 0;

    // Drop until collision
    while (!collision(piece, 0, 1)) {
        piece.y += 1;
        dropDistance++;
    }

    game.score += dropDistance * SCORES.HARD_DROP;
    playSound('hardDrop');
    lockPiece();
}

/**
 * Calculate ghost piece position
 * Shows where current piece will land
 * Updates game.ghostY with the landing Y coordinate
 */
function calculateGhost() {
    if (!game.currentPiece) return;

    const piece = game.currentPiece;
    let ghostY = piece.y;

    // Find lowest valid position
    while (!collision(piece, 0, ghostY - piece.y + 1)) {
        ghostY++;
    }

    game.ghostY = ghostY;
}

/**
 * Hold current piece and swap with held piece
 * Can only be used once per piece lock
 * 
 * Rules:
 * - First hold: Store piece and spawn next from queue
 * - Subsequent holds: Swap current with held piece
 * - Cannot hold again until current piece locks
 */
function holdPiece() {
    if (!game.canHold || !game.currentPiece || game.gameOver) return;

    const currentType = game.currentPiece.type;

    if (game.holdPiece) {
        // Swap current piece with held piece
        const temp = game.holdPiece;
        game.holdPiece = currentType;
        game.currentPiece = createPiece(temp);
    } else {
        // First hold - store piece and spawn next
        game.holdPiece = currentType;
        spawnPiece();
    }

    game.canHold = false;
    playSound('hold');
    calculateGhost();
}

// ============================================================================
// PIECE LOCKING AND LINE CLEARING
// ============================================================================

/**
 * Lock current piece to the board
 * 
 * Process:
 * 1. Play lock sound
 * 2. Transfer piece blocks to board grid
 * 3. Check for completed lines
 * 4. Check for T-spin
 * 5. Update score
 * 6. Reset lock variables
 * 7. Spawn next piece
 */
function lockPiece() {
    const piece = game.currentPiece;

    // Play lock sound
    playSound('lock');

    // Place piece blocks on board
    for (let y = 0; y < piece.shape.length; y++) {
        for (let x = 0; x < piece.shape[y].length; x++) {
            if (piece.shape[y][x]) {
                const boardY = piece.y + y;
                const boardX = piece.x + x;

                // Only place if within bounds
                if (boardY >= 0 && boardY < ROWS && boardX >= 0 && boardX < COLS) {
                    game.board[boardY][boardX] = piece.color;
                }
            }
        }
    }

    // Check for line clears
    const linesCleared = clearLines();

    // Check for T-spin (must be done before spawning new piece)
    const isTSpin = checkTSpin();

    // Update score based on clear type
    updateScore(linesCleared, isTSpin);

    // Reset lock state for next piece
    game.lockTimer = 0;
    game.movesBeforeLock = 0;
    game.canHold = true;
    game.lastRotation = null;
    game.isOnSurface = false;
    game.hasPlayedLandingSound = false;

    // Spawn next piece
    spawnPiece();
}

/**
 * Check if current piece placement is a T-spin
 * @returns {boolean} True if valid T-spin detected
 * 
 * T-spin detection (3-corner rule):
 * - Must be a T-piece
 * - Must have rotated (lastRotation exists)
 * - At least 3 of 4 corners must be filled or out of bounds
 */
function checkTSpin() {
    if (!game.currentPiece || game.currentPiece.type !== 'T') return false;
    if (!game.lastRotation) return false;

    const piece = game.currentPiece;

    // Check all 4 corners of 3x3 bounding box
    const corners = [
        [piece.x, piece.y],             // Top-left
        [piece.x + 2, piece.y],         // Top-right
        [piece.x, piece.y + 2],         // Bottom-left
        [piece.x + 2, piece.y + 2]      // Bottom-right
    ];

    let filledCorners = 0;
    for (let corner of corners) {
        const [x, y] = corner;
        // Corner is "filled" if out of bounds or occupied
        if (x < 0 || x >= COLS || y < 0 || y >= ROWS || game.board[y][x]) {
            filledCorners++;
        }
    }

    // T-spin requires at least 3 corners filled
    return filledCorners >= 3;
}

/**
 * Clear all completed lines and shift board down
 * @returns {number} Number of lines cleared
 * 
 * Process:
 * - Scan board from bottom to top
 * - Remove full lines
 * - Add empty line at top for each removed
 * - Play appropriate sound
 * - Update level (Marathon mode only)
 */
function clearLines() {
    let linesCleared = 0;

    // Scan from bottom to top
    for (let y = ROWS - 1; y >= 0; y--) {
        // Check if line is completely filled
        if (game.board[y].every(cell => cell !== 0)) {
            game.board.splice(y, 1);              // Remove full line
            game.board.unshift(Array(COLS).fill(0)); // Add empty line at top
            linesCleared++;
            y++; // Re-check same row (now has new line)
        }
    }

    if (linesCleared > 0) {
        game.lines += linesCleared;

        // Play appropriate clear sound
        if (linesCleared === 1) playSound('lineClear1');
        else if (linesCleared === 2) playSound('lineClear2');
        else if (linesCleared === 3) playSound('lineClear3');
        else if (linesCleared === 4) playSound('tetris');

        // Level progression (Marathon mode only)
        const oldLevel = game.level;
        if (game.mode === 'marathon') {
            game.level = Math.floor(game.lines / 10) + 1;
            if (game.level > 15) game.level = 15; // Max level 15
        }

        // Play level up sound if level increased
        if (game.level > oldLevel) {
            playSound('levelUp');
            updateDropSpeed();
        }
    }

    return linesCleared;
}

/**
 * Update score based on lines cleared and special moves
 * @param {number} linesCleared - Number of lines cleared
 * @param {boolean} isTSpin - Whether move was a T-spin
 * 
 * Scoring includes:
 * - Base points for line clears (multiplied by level)
 * - Bonus points for T-spins
 * - Back-to-back bonus (1.5x for consecutive Tetris/T-spins)
 */
function updateScore(linesCleared, isTSpin) {
    if (linesCleared === 0) {
        game.lastClear = null;
        return;
    }

    let points = 0;
    const isBackToBack = game.lastClear === 'tetris' || game.lastClear === 't-spin';

    if (isTSpin) {
        // T-spin scoring
        if (linesCleared === 1) points = SCORES.T_SPIN_SINGLE;
        else if (linesCleared === 2) points = SCORES.T_SPIN_DOUBLE;
        else if (linesCleared === 3) points = SCORES.T_SPIN_TRIPLE;

        game.lastClear = 't-spin';
    } else {
        // Normal line clear scoring
        if (linesCleared === 1) {
            points = SCORES.SINGLE;
            game.lastClear = null;
        }
        else if (linesCleared === 2) {
            points = SCORES.DOUBLE;
            game.lastClear = null;
        }
        else if (linesCleared === 3) {
            points = SCORES.TRIPLE;
            game.lastClear = null;
        }
        else if (linesCleared === 4) {
            points = SCORES.TETRIS;
            game.lastClear = 'tetris';
        }
    }

    // Apply back-to-back bonus
    if (isBackToBack && (linesCleared === 4 || isTSpin)) {
        points *= 1.5;
    }

    // Multiply by level and add to score
    game.score += points * game.level;
}

/**
 * Update drop speed based on current level
 * Uses official Tetris speed curve
 * Speed increases with level (faster drops at higher levels)
 */
function updateDropSpeed() {
    // Official Tetris drop speeds (milliseconds per drop)
    const speeds = [1000, 793, 618, 473, 355, 262, 190, 135, 94, 64, 43, 28, 18, 11, 7];
    game.dropInterval = speeds[Math.min(game.level - 1, 14)];
}

/**
 * Spawn a new piece at the top of the playfield
 * 
 * Process:
 * 1. Ensure next pieces queue has 6 pieces
 * 2. Take first piece from queue
 * 3. Create piece at spawn position
 * 4. Drop one space if possible (guideline requirement)
 * 5. Check for game over (block out)
 * 6. Calculate ghost position
 */
function spawnPiece() {
    // Maintain 6-piece preview queue
    while (game.nextPieces.length < 6) {
        game.nextPieces.push(getNextPiece());
    }

    const nextType = game.nextPieces.shift();
    game.currentPiece = createPiece(nextType);

    // Immediately drop one space if no collision (guideline rule)
    if (!collision(game.currentPiece, 0, 1)) {
        game.currentPiece.y += 1;
    }

    // Check for game over (block out - piece spawns on occupied space)
    if (collision(game.currentPiece, 0, 0)) {
        gameOver();
        return;
    }
    calculateGhost();
}
/**

End the game

Actions:


Set gameOver flag




Play game over sound




Stop background music




Display final statistics




Show game over overlay
*/
function gameOver() {
    game.gameOver = true;

    playSound('gameOver');
    // Stop all music
    if (sounds.korobeiniki) {
        sounds.korobeiniki.pause();
    }
    if (sounds.tickTock) {
        sounds.tickTock.pause();
    }
    // Display final stats
    document.getElementById('finalScore').textContent = game.score;
    document.getElementById('finalLines').textContent = game.lines;
    document.getElementById('finalLevel').textContent = game.level;
    document.getElementById('gameOverOverlay').classList.add('active');
}

/**
 * Main game update loop
 * @param {number} timestamp - Current timestamp from requestAnimationFrame
 * @param {number} gameId - ID of the game instance that started this loop
 * 
 * Handles:
 * - Ultra mode timer countdown
 * - Sprint mode completion check
 * - Automatic piece dropping with gravity
 * - Lock delay mechanics
 * - Rendering
 * - Loop continuation
 */
function update(timestamp, gameId) {
    // Stop this loop if it's from an old game instance
    if (gameId !== game.gameId) {
        return;
    }

    // Skip updates if game over or paused
    if (game.gameOver || game.paused) {
        requestAnimationFrame((ts) => update(ts, gameId));
        return;
    }

    // Ultra mode: Update timer and check for time out
    if (game.mode === 'ultra' && game.timer > 0) {
        game.timer -= 0.016; // ~1 frame at 60 FPS

        if (game.timer <= 0) {
            game.timer = 0;
            gameOver();
        }

        // Play tick-tock sound in final 10 seconds
        if (game.timer <= 10 && game.timer > 0) {
            playSound('tickTock');
        }

        // Update timer display
        const minutes = Math.floor(game.timer / 60);
        const seconds = Math.floor(game.timer % 60);
        document.getElementById('timer').textContent =
            `${minutes}:${seconds.toString().padStart(2, '0')}`;
    }

    // Sprint mode: Check for 40 lines completion
    if (game.mode === 'sprint' && game.lines >= 40) {
        gameOver();
    }

    // Piece dropping logic
    if (!game.currentPiece) {
        spawnPiece();
    } else {
        const elapsed = timestamp - game.lastDrop;

        // Time to drop piece automatically
        if (elapsed > game.dropInterval) {
            if (!collision(game.currentPiece, 0, 1)) {
                // Piece can drop - move down
                game.currentPiece.y += 1;
                game.lockTimer = 0;
                game.isOnSurface = false;
                game.hasPlayedLandingSound = false;
            } else {
                // Piece is on surface - start lock delay
                if (!game.isOnSurface) {
                    game.isOnSurface = true;
                    game.hasPlayedLandingSound = false;
                }

                // Play landing sound only once per landing
                if (!game.hasPlayedLandingSound) {
                    playSound('landing');
                    game.hasPlayedLandingSound = true;
                }

                // Increment lock delay timer
                game.lockTimer += elapsed;

                // Lock piece if:
                // - Lock delay exceeded (500ms), OR
                // - Maximum moves reached (15 moves)
                if (game.lockTimer >= game.lockDelay || game.movesBeforeLock >= 15) {
                    lockPiece();
                }
            }

            game.lastDrop = timestamp;
        }
    }

    // Render current game state
    render();

    // Continue loop with game ID
    requestAnimationFrame((ts) => update(ts, gameId));
}

/**
* Render game graphics
*   Draws in order:
*   - Clear canvas (black background)
*   - Locked pieces on board
*   - Ghost piece (landing preview)
*   - Current falling piece
*   - Grid lines
*   - Hold piece
*   - Next pieces
*   - Score/stats UI
*/
function render() {
    const canvas = document.getElementById('gameCanvas');
    const ctx = canvas.getContext('2d');

    // Clear canvas with black background
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    // Draw locked pieces on board (only visible 20 rows)
    for (let y = ROWS - VISIBLE_ROWS; y < ROWS; y++) {
        for (let x = 0; x < COLS; x++) {
            if (game.board[y][x]) {
                const drawY = (y - (ROWS - VISIBLE_ROWS)) * BLOCK_SIZE;
                ctx.fillStyle = game.board[y][x];
                ctx.fillRect(x * BLOCK_SIZE, drawY, BLOCK_SIZE, BLOCK_SIZE);
                // Add block border
                ctx.strokeStyle = 'rgba(0,0,0,0.5)';
                ctx.strokeRect(x * BLOCK_SIZE, drawY, BLOCK_SIZE, BLOCK_SIZE);
            }
        }
    }
    // Draw ghost piece with creative wireframe styling
    if (game.currentPiece) {
        const piece = game.currentPiece;
        for (let y = 0; y < piece.shape.length; y++) {
            for (let x = 0; x < piece.shape[y].length; x++) {
                if (piece.shape[y][x]) {
                    const drawX = (piece.x + x) * BLOCK_SIZE;
                    const drawY = (game.ghostY + y - (ROWS - VISIBLE_ROWS)) * BLOCK_SIZE;

                    if (drawY >= 0) {
                        // Radial gradient fill (fades from center)
                        const gradient = ctx.createRadialGradient(
                            drawX + BLOCK_SIZE / 2, drawY + BLOCK_SIZE / 2, 0,
                            drawX + BLOCK_SIZE / 2, drawY + BLOCK_SIZE / 2, BLOCK_SIZE / 2
                        );
                        gradient.addColorStop(0, piece.color + '40'); // 25% opacity at center
                        gradient.addColorStop(1, piece.color + '08'); // 3% opacity at edges

                        ctx.fillStyle = gradient;
                        ctx.fillRect(drawX, drawY, BLOCK_SIZE, BLOCK_SIZE);

                        // Dashed border
                        ctx.strokeStyle = piece.color;
                        ctx.lineWidth = 2;
                        ctx.setLineDash([6, 4]); // 6px dash, 4px gap
                        ctx.strokeRect(drawX + 1, drawY + 1, BLOCK_SIZE - 2, BLOCK_SIZE - 2);

                        // Corner accent lines
                        ctx.setLineDash([]);
                        ctx.lineWidth = 1;
                        ctx.strokeStyle = piece.color + 'AA'; // 66% opacity

                        // Top-left corner
                        ctx.beginPath();
                        ctx.moveTo(drawX + 4, drawY + 1);
                        ctx.lineTo(drawX + 1, drawY + 1);
                        ctx.lineTo(drawX + 1, drawY + 4);
                        ctx.stroke();

                        // Top-right corner
                        ctx.beginPath();
                        ctx.moveTo(drawX + BLOCK_SIZE - 4, drawY + 1);
                        ctx.lineTo(drawX + BLOCK_SIZE - 1, drawY + 1);
                        ctx.lineTo(drawX + BLOCK_SIZE - 1, drawY + 4);
                        ctx.stroke();

                        // Bottom-left corner
                        ctx.beginPath();
                        ctx.moveTo(drawX + 1, drawY + BLOCK_SIZE - 4);
                        ctx.lineTo(drawX + 1, drawY + BLOCK_SIZE - 1);
                        ctx.lineTo(drawX + 4, drawY + BLOCK_SIZE - 1);
                        ctx.stroke();

                        // Bottom-right corner
                        ctx.beginPath();
                        ctx.moveTo(drawX + BLOCK_SIZE - 1, drawY + BLOCK_SIZE - 4);
                        ctx.lineTo(drawX + BLOCK_SIZE - 1, drawY + BLOCK_SIZE - 1);
                        ctx.lineTo(drawX + BLOCK_SIZE - 4, drawY + BLOCK_SIZE - 1);
                        ctx.stroke();
                    }
                }
            }
        }

        // Reset line dash for subsequent drawings
        ctx.setLineDash([]);
    }
    // Draw current falling piece (solid colors)
    if (game.currentPiece) {
        const piece = game.currentPiece;
        for (let y = 0; y < piece.shape.length; y++) {
            for (let x = 0; x < piece.shape[y].length; x++) {
                if (piece.shape[y][x]) {
                    const drawY = (piece.y + y - (ROWS - VISIBLE_ROWS)) * BLOCK_SIZE;
                    if (drawY >= 0) {
                        ctx.fillStyle = piece.color;
                        ctx.fillRect((piece.x + x) * BLOCK_SIZE, drawY, BLOCK_SIZE, BLOCK_SIZE);
                        // Add highlight border
                        ctx.strokeStyle = 'rgba(255,255,255,0.3)';
                        ctx.strokeRect((piece.x + x) * BLOCK_SIZE, drawY, BLOCK_SIZE, BLOCK_SIZE);
                    }
                }
            }
        }
    }
    // Draw grid lines (subtle)
    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    // Horizontal lines
    for (let y = 0; y <= VISIBLE_ROWS; y++) {
        ctx.beginPath();
        ctx.moveTo(0, y * BLOCK_SIZE);
        ctx.lineTo(COLS * BLOCK_SIZE, y * BLOCK_SIZE);
        ctx.stroke();
    }
    // Vertical lines
    for (let x = 0; x <= COLS; x++) {
        ctx.beginPath();
        ctx.moveTo(x * BLOCK_SIZE, 0);
        ctx.lineTo(x * BLOCK_SIZE, VISIBLE_ROWS * BLOCK_SIZE);
        ctx.stroke();
    }
    // Render hold and next pieces
    renderHoldPiece();
    renderNextPieces();
    // Update UI text
    document.getElementById('score').textContent = game.score;
    document.getElementById('lines').textContent = game.lines;
    document.getElementById('level').textContent = game.level;
}

/**

Render hold piece in hold canvas
Shows the piece currently in hold (or empty if none)
*/
function renderHoldPiece() {
    const canvas = document.getElementById('holdCanvas');
    const ctx = canvas.getContext('2d');
    // Clear canvas
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    if (game.holdPiece) {
        const shape = SHAPES[game.holdPiece];
        const color = COLORS[game.holdPiece];
        const size = shape.length;
        const blockSize = Math.floor(canvas.width / (size + 1));
        // Draw hold piece centered in canvas
        for (let y = 0; y < size; y++) {
            for (let x = 0; x < size; x++) {
                if (shape[y][x]) {
                    ctx.fillStyle = color;
                    ctx.fillRect(x * blockSize + 10, y * blockSize + 10, blockSize, blockSize);

                    // Add border
                    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
                    ctx.strokeRect(x * blockSize + 10, y * blockSize + 10, blockSize, blockSize);
                }
            }
        }
    }
}

/**

Render next pieces preview
Shows upcoming 6 pieces in queue
*/
function renderNextPieces() {
    const canvas = document.getElementById('nextCanvas');
    const ctx = canvas.getContext('2d');
    // Clear canvas
    ctx.fillStyle = '#000000';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    let offsetY = 10;
    // Draw each piece in queue
    for (let i = 0; i < Math.min(game.nextPieces.length, 6); i++) {
        const type = game.nextPieces[i];
        const shape = SHAPES[type];
        const color = COLORS[type];
        const size = shape.length;
        const blockSize = 15;
        for (let y = 0; y < size; y++) {
            for (let x = 0; x < size; x++) {
                if (shape[y][x]) {
                    ctx.fillStyle = color;
                    ctx.fillRect(x * blockSize + 15, y * blockSize + offsetY, blockSize, blockSize);

                    // Add border
                    ctx.strokeStyle = 'rgba(255,255,255,0.3)';
                    ctx.strokeRect(x * blockSize + 15, y * blockSize + offsetY, blockSize, blockSize);
                }
            }
        }

        // Move down for next piece
        offsetY += size * blockSize + 10;
    }
}

// ============================================================================
// INPUT HANDLING
// ============================================================================

/**
* Keyboard input handler
* Supports multiple control schemes:
* Arrow keys (standard)
* WASD alternatives (not implemented but can be added)
* Numpad controls
* Letter key alternatives (Z, X, C for rotate/hold)
*/
document.addEventListener('keydown', (e) => {
    // Only allow pause/resume when game over or paused
    if (game.gameOver || game.paused) {
        if (e.key === 'Escape' || e.key === 'F1') {
            if (game.paused) resumeGame();
        }
        return;
    }

    // Handle all game controls
    switch (e.key) {
        case 'ArrowLeft':
        case '4': // Numpad 4
            e.preventDefault();
            move(-1);
            calculateGhost();
            break;
        case 'ArrowRight':
        case '6': // Numpad 6
            e.preventDefault();
            move(1);
            calculateGhost();
            break;

        case 'ArrowDown':
        case '2': // Numpad 2
            e.preventDefault();
            softDrop();
            break;

        case 'ArrowUp':
        case 'x':
        case 'X':
        case '1': // Numpad 1
        case '5': // Numpad 5
        case '9': // Numpad 9
            e.preventDefault();
            tryRotate(1); // Clockwise
            calculateGhost();
            break;

        case 'z':
        case 'Z':
        case 'Control':
        case '3': // Numpad 3
        case '7': // Numpad 7
            e.preventDefault();
            tryRotate(-1); // Counter-clockwise
            calculateGhost();
            break;

        case ' ': // Spacebar
        case '8': // Numpad 8
            e.preventDefault();
            hardDrop();
            break;

        case 'Shift':
        case 'c':
        case 'C':
        case '0': // Numpad 0
            e.preventDefault();
            holdPiece();
            break;

        case 'Escape':
        case 'F1':
            e.preventDefault();
            pauseGame();
            break;
    }
});

// ============================================================================
// UI CONTROLS
// ============================================================================
/**
* Show countdown animation before game starts
* @param {Function} callback - Function to call when countdown completes
* 
* Displays 3, 2, 1 countdown with fade in/out animation
* Plays start timer sound
*/
function showCountdown(callback) {
    const countdownEl = document.getElementById('countdown');
    let count = 3;
    playSound('startTimer');
    function showNumber() {
        if (count > 0) {
            countdownEl.textContent = count;
            countdownEl.classList.add('show');
            setTimeout(() => {
                countdownEl.classList.remove('show');
                count--;
                setTimeout(showNumber, 300);
            }, 700);
        } else {
            // Countdown complete - start game
            callback();
        }
    }
    showNumber();
}


/**
 * Start a new game
 * @param {string} mode - Game mode ('marathon', 'sprint', or 'ultra')
 * 
 * Initializes all game state and starts the game loop
 * Shows countdown before gameplay begins
 */
function startGame(mode) {
    // Increment game ID to invalidate old game loops
    game.gameId++;
    const currentGameId = game.gameId;

    // Stop all sounds from previous game
    if (sounds.korobeiniki) {
        sounds.korobeiniki.pause();
        sounds.korobeiniki.currentTime = 0;
    }
    if (sounds.tickTock) {
        sounds.tickTock.pause();
        sounds.tickTock.currentTime = 0;
    }

    // Reset all game state
    game.mode = mode;
    game.score = 0;
    game.lines = 0;
    game.level = 1;
    game.timer = mode === 'ultra' ? 120 : 0; // 2 minutes for ultra mode
    game.gameOver = false;
    game.paused = true; // Paused during countdown
    game.holdPiece = null;
    game.canHold = true;
    game.nextPieces = [];
    game.bag = [];
    game.lastDrop = 0;
    game.lockTimer = 0;
    game.movesBeforeLock = 0;
    game.lastClear = null;
    game.lastRotation = null;
    game.currentPiece = null;
    game.isOnSurface = false;
    game.hasPlayedLandingSound = false;

    // Initialize board and speed
    initBoard();
    updateDropSpeed();

    // Switch to game screen
    document.getElementById('gameScreen').classList.add('active');
    document.getElementById('menuScreen').classList.remove('active');

    // Show/hide timer based on mode
    if (mode === 'ultra') {
        document.getElementById('timerSection').style.display = 'block';
    } else {
        document.getElementById('timerSection').style.display = 'none';
    }

    // Start render loop (paused until countdown finishes)
    requestAnimationFrame((ts) => update(ts, currentGameId));

    // Show countdown then start game
    showCountdown(() => {
        // Only start if this is still the current game
        if (currentGameId === game.gameId) {
            game.paused = false;
            spawnPiece();
            game.lastDrop = performance.now();

            // Start background music
            if (sounds.korobeiniki) {
                sounds.korobeiniki.loop = true;
                sounds.korobeiniki.volume = 0.2; // Lower volume for better experience
                sounds.korobeiniki.play().catch(() => { });
            }
        }
    });
}

/**
* Pause the game
* Stops game loop updates and music
* Shows pause overlay
**/
function pauseGame() {
    game.paused = true;
    document.getElementById('pauseOverlay').classList.add('active');
    // Pause music
    if (sounds.korobeiniki) {
        sounds.korobeiniki.pause();
    }
}

/**

* Resume game from pause
* Shows countdown before resuming gameplay
* Restarts music
*/
function resumeGame() {
    document.getElementById('pauseOverlay').classList.remove('active');
    // Show countdown before resuming
    showCountdown(() => {
        game.paused = false;
        game.lastDrop = performance.now();
        // Resume music
        if (sounds.korobeiniki) {
            sounds.korobeiniki.volume = 0.2;
            sounds.korobeiniki.play().catch(() => { });
        }
    });
}

// ============================================================================
// EVENT LISTENERS FOR UI BUTTONS
// ============================================================================
// Welcome screen -> Menu
document.getElementById('startBtn').addEventListener('click', () => {
    document.getElementById('welcomeScreen').classList.remove('active');
    document.getElementById('menuScreen').classList.add('active');
});
// Menu -> Welcome screen
document.getElementById('backToWelcome').addEventListener('click', () => {
    document.getElementById('menuScreen').classList.remove('active');
    document.getElementById('welcomeScreen').classList.add('active');
});
// Menu mode selection buttons
document.querySelectorAll('.menu-btn').forEach(btn => {
    btn.addEventListener('click', (e) => {
        const mode = e.target.dataset.mode;
        startGame(mode);
    });
});
// In-game pause button
document.getElementById('pauseBtn').addEventListener('click', pauseGame);
// Pause overlay resume button
document.getElementById('resumeBtn').addEventListener('click', resumeGame);
// Pause overlay restart button
document.getElementById('restartBtn').addEventListener('click', () => {
    document.getElementById('pauseOverlay').classList.remove('active');
    startGame(game.mode);
});
// Pause overlay menu button
document.getElementById('menuBtn').addEventListener('click', () => {
    document.getElementById('pauseOverlay').classList.remove('active');
    document.getElementById('gameScreen').classList.remove('active');
    document.getElementById('menuScreen').classList.add('active');
    // Stop music
    if (sounds.korobeiniki) {
        sounds.korobeiniki.pause();
    }
});
// In-game quit button
document.getElementById('quitBtn').addEventListener('click', () => {
    if (confirm('Are you sure you want to quit?')) {
        document.getElementById('gameScreen').classList.remove('active');
        document.getElementById('menuScreen').classList.add('active');
        // Stop music
        if (sounds.korobeiniki) {
            sounds.korobeiniki.pause();
        }
    }
});
// Game over play again button
document.getElementById('playAgainBtn').addEventListener('click', () => {
    document.getElementById('gameOverOverlay').classList.remove('active');
    startGame(game.mode);
});
// Game over menu button
document.getElementById('backToMenuBtn').addEventListener('click', () => {
    document.getElementById('gameOverOverlay').classList.remove('active');
    document.getElementById('gameScreen').classList.remove('active');
    document.getElementById('menuScreen').classList.add('active');
});

// ============================================================================
// INITIALIZATION
// ============================================================================
/**
Initialize sounds when page loads
This must be called at the end to set up all audio objects
*/
initSounds();