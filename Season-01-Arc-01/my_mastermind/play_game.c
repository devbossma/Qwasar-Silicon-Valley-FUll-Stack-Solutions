#include <stdio.h>
#include <unistd.h>
#include "my_mastermind.h"



int play_game(const char *secret_code, int max_attempts) {
    int round = 0;
    char guess[BUFFER_SIZE];
    int well_placed = 0;
    int misplaced = 0;
    int len = 0;
    
    for (round = 0; round < max_attempts; round++) {
        printf("---\n");
        printf("Round %d\n", round);
        write(1, ">", 1);
        
        // Read user input
        len = readline(guess, BUFFER_SIZE);
        
        if (len == -1) {
            return 0;
        }
        
        // Validating the guesses.
        if (!is_valid_guess(guess, len)) {
            round--;
            continue;  // We don't increment round.
        }

        // Processing the Validated Guess and return the feed back. 
        feedback(secret_code, guess, &well_placed, &misplaced);


        if (well_placed == 4)
        {
            return 0; // The User already won here.
        }

        well_placed = 0;
        misplaced = 0;
    }
    printf("Game over! The secret code was: %s\n", secret_code);
    return 0;
}