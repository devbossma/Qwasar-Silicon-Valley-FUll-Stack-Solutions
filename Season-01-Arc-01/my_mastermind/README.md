# Welcome to My Mastermind
***

## Task
The challenge is to implement the classic Mastermind game in C. 
The program must generate or accept a secret code of 4 distinct digits (0-8) and allow the player to guess it within a limited number of attempts (default 10).
After each guess, the game provides feedback indicating how many pieces are well placed (correct digit in correct position) and how many are misplaced (correct digit but wrong position).
The program must handle command-line options for specifying a custom code and number of attempts, use the `read()` system call for input (reading character by character),
handle EOF (Ctrl+D) gracefully, and compile with strict flags (`-Wall -Wextra -Werror`) while using only permitted functions (`printf`, `write`, `read`, `rand`, `srand`, `time`, `atoi`, `strcmp`).


## Description
The solution is structured into multiple modules for clean code organization.

* The main game loop handles argument parsing, random code generation (if no code is provided), and manages the game rounds.
* Input reading is implemented using the `read()` system call, reading one character at a time until a newline or EOF is encountered. 
* Validation ensures each guess is exactly 4 digits within the range 0-8.
* The feedback mechanism uses two passes: first counting well-placed pieces (exact position matches), then counting misplaced pieces (correct digits in wrong positions) while tracking which positions have already been used to avoid double-counting.
* Random code generation ensures all 4 digits are distinct by maintaining a tracking array.
* The program handles edge cases including invalid input (which doesn't count as a round), EOF conditions, and piped input from testing systems.

### Function Descriptions:

1. randcode() - Random Code Generator

* File: randcode.c
* Purpose: Generates a random secret code with 4 distinct digits (0-8).
* How it works:

- Uses srand(time(NULL)) to seed the random number generator with current time.
- Maintains a used[9] array to track which digits (0-8) have been selected.
- Loops 4 times to generate each digit:

**. Generates random number using rand() % 9 (gives 0-8)
**. Checks if digit is already used via the tracking array
**. If used, generates another random digit (do-while loop)
**. Marks digit as used and stores it as character ('0' + digit)


* Null-terminates the string with '\0'.

* Why it's needed: Ensures the secret code follows Mastermind rules (no duplicate digits).

2. readline() - Input Reader

* File: readline.c
* Purpose: Reads user input character by character using the read() system call.
* How it works:

- Uses a loop to read one character at a time: read(0, &c, 1)
- Builds a buffer by appending each character
- Stops reading when:

**. Newline (\n) is encountered → end of user input.
**. EOF (Ctrl+D) is detected → read() returns 0.
**. Error occurs → read() returns -1.


- Handles EOF gracefully:

**- If EOF at start of line (no input yet), prints "exit" and returns -1
**- If EOF after some input, processes the partial input


**- Null-terminates the buffer before returning
**- Returns the length of the input string

* Why it's needed: The exercise specifically requires using read() instead of higher-level functions like scanf() or fgets(). This also allows proper handling of piped input and EOF.

3. is_valid_guess() - Input Validator

* File: is_valid_guess.c
* Purpose: Validates that user input meets Mastermind requirements.
* How it works:

**- Length check: Verifies input is exactly 4 characters

**- If not, prints "Wrong input!" and returns 0


**- Character check: Loops through each character and verifies it's between '0' and '8' (ASCII check)

**- Uses condition: buffer[i] >= '0' && buffer[i] <= '8'
**- If any character is invalid, prints "Wrong input!" and returns 0


**- Returns 1 if all checks pass (valid input)

* Why it's needed: Prevents invalid input from being processed. Note: Intentionally allows duplicate digits in guesses (e.g., "1111" is valid) because users don't know the secret code and may strategically guess duplicates.

4. feedback() - Feedback Calculator

* File: feedback.c
* Purpose: Calculates and displays how many pieces are well-placed and misplaced.
* How it works:

** Uses two tracking arrays:

- secret_used[4]: Marks which secret positions have been matched
- guess_used[4]: Marks which guess positions have been matched


**  <span>First pass - Well-placed pieces:</span>

**  Compares each position directly: secret[i] == guess[i]
**  If match found:

- ncrements well_placed counter
- Marks both positions as used




** <span>Second pass - Misplaced pieces:</span>

- Only checks guess positions that weren't well-placed
- For each unmatched guess digit, searches secret for a match
- Only considers secret positions that haven't been used
- If match found:

- Increments misplaced counter
- Marks secret position as used
- Breaks to avoid counting same secret digit twice




<span>Output:</span>

If all 4 well-placed: prints "Congratz! You did it!"
Otherwise: prints well-placed and misplaced counts



* Why it's needed: Core game logic. The two-pass algorithm ensures each digit is counted only once, preventing double-counting bugs (e.g., secret "0123" vs guess "1111" correctly shows 1 well-placed, 0 misplaced).

### Upadated code:
* I Have added 3 new functions to make the Projects more clean and modular ( Thanks to <span><i><a href='https://git.us.qwasar.io/misane_a'>misane_a</a></i></span> )

 

5. parse_command_line() - Argument Parser 

* Processes command-line arguments (-c for code, -t for attempts)
* Validates argument format and bounds
* Generates random code if no -c option provided
* Sets default attempt count if no -t option provided

6. display_welcome_message() - Welcome Screen

* Displays the game introduction message
* Provides instructions to the player

7. play_game() - Game Loop Controller

* Manages the main game loop for all rounds
* Coordinates input reading, validation, and feedback
* Tracks round progression (only increments on valid input)
* Detects win condition and exits appropriately
* Uses write() for prompt to avoid output buffering issues

###  Key Design Decisions

#### Why separate files?

* Modularity: Each function has single responsibility
* Testability: Can test each function independently
* Maintainability: Easier to debug and modify
* Readability: Clear project structure
#### Why these specific functions?

##### randcode(): Complex logic for ensuring distinct digits
##### readline(): Low-level read() handling is tricky
##### is_valid_guess(): Validation logic separate from main flow
##### feedback(): Complex algorithm deserves its own function

#### Function Summary Table:

| Function | File | Input | Output | Purpose |
|----------|------|-------|--------|---------|
| `randcode()` | randcode.c | `char *code` | void | Generates random 4-digit code |
| `readline()` | readline.c | `char *buffer, int max_size` | int (length or -1) | Reads user input char-by-char |
| `is_valid_guess()` | is_valid_guess.c | `char *buffer, int len` | int (1=valid, 0=invalid) | Validates input format |
| `feedback()` | feedback.c | `const char *secret, char *guess, int *well, int *mis` | void | Calculates and prints feedback |
| `parse_command_line()` | parse_command_line.c | ` argc, argv, code, attempts ` | void | Parses command-line options and initializes code |
| `display_welcome_message()` | display_welcome_message | `void` | void | Displays game introduction |
| `play_game()` | play_game.c | `secret_code, max_attempts` | int | Manages complete game loop |



## Installation
**Clone the repository:**
```bash
 git clone https://git.us.qwasar.io/my_mastermind_190426_s2ltg5/my_mastermind.git
 cd my_mastermind
```

## Usage

### 1. Compile the project:

```bash
    make
```
### 2. Clean object files:
```bash
    make clean
```
### 3. Remove all generated files (object files and executable):
```bash
    make fclean
```
### 4. Rebuild from scratch:
```bash
    make re
```
### 5. Verify installation:
```bash
    ./my_mastermind -c "0123"
```

### 6. run the program with optional command-line arguments:
```bash
    #Basic usage (random code):
    ./my_mastermind
    #Specify a secret code:
    ./my_mastermind -c "0123"
    #Specify number of attempts:
    ./my_mastermind -t 5
    #Combine both options:
    ./my_mastermind -c "4567" -t 8
```

### 7. Game flow example:
```bash
    ./my_mastermind -c "0123"
    Will you find the secret code?
    Please enter a valid guess
    ---
    Round 0
    >1456
    Well placed pieces: 0
    Misplaced pieces: 1
    ---
    Round 1
    >tata
    Wrong input!
    >4132
    Well placed pieces: 1
    Misplaced pieces: 2
    ---
    Round 2
    >0123
    Congratz! You did it!
```


### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
