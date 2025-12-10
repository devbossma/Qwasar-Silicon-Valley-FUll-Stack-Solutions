#include <stdio.h>
#include "my_mastermind.h"

void feedback(const char *secret, char *guess, int *well_placed, int *misplaced) {

    // NOT: Even if it wasn't mentioned as a detail, I will assume that the user could enter duplicate digits in the code,
    // as a part of game strategy.

    int i, j;
    int secret_used[4] = {0};  // Tracking which secret positions are used.
    int guess_used[4] = {0};   // Tracking which guess positions are used
    
    // First pass: Count well placed pieces.
    for (i = 0; i < 4; i++) {
        if (secret[i] == guess[i]) {
            (*well_placed)++;
            secret_used[i] = 1;  // Mark as used
            guess_used[i] = 1;   // Mark as used
        }
    }
    
    // Second pass: Count misplaced pieces.
    for (i = 0; i < 4; i++) {
        if (!guess_used[i]) {  // I Only check unmatched guess positions.
            for (j = 0; j < 4; j++) {
                if (!secret_used[j] && guess[i] == secret[j]) {
                    (*misplaced)++;
                    secret_used[j] = 1;  // Mark secret position as used.
                    break;  // Stop searching for this guess digit.
                }
            }
        }
    }
    
    // Print The feedback final results
    if (*well_placed == 4) {
        printf("Congratz! You did it!\n");
    } else {
        printf("Well placed pieces: %d\n", *well_placed);
        printf("Misplaced pieces: %d\n", *misplaced);
    }
}