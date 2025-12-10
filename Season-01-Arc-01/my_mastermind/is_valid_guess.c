#include <stdio.h>
#include "my_mastermind.h"

int is_valid_guess(char *buffer, int len) {
    int i;
    
    // Check length: must be exactly 4
    if (len != 4) {
        printf("Wrong input!\n");
        return 0;  // Invalid
    }
    
    // Check each character
    for (i = 0; i < 4; i++) {
        // Check if it's a digit between '0' and '8'
        if (buffer[i] < '0' || buffer[i] > '8') {
            printf("Wrong input!\n");
            return 0;  // Invalid character
        }
    }
    
    return 1;  // Valid!
}