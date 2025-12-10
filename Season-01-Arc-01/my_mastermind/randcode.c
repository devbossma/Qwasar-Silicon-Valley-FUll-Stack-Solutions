#include <time.h>
#include <stdlib.h>
#include "my_mastermind.h"


void randcode(char *code) {
    int i;
    int used[9] = {0};
    int digit;
    
    srand(time(NULL));
    
    
    for (i = 0; i < 4; i++) {
        do {
            // Random 0-8.
            digit = rand() % 9;  
        } while (used[digit] == 1);
        
        // Mark this digit as used
        used[digit] = 1; 
        
        // Store as character '0'-'8'
        code[i] = '0' + digit;  
    }
    
    code[4] = '\0';
}