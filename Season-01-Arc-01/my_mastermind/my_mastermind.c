#include <stdio.h>
#include <string.h>
#include <stdlib.h>
#include <time.h>
#include <unistd.h>
#include "my_mastermind.h"





int main(int argc, char *argv[]) {
    
    // secret code.
    char code[5];

    // Attempts default to 10.
    int attempts = 10;


    parse_command_line(argc, argv, code, &attempts);

    display_welcome_message();

    play_game(code, attempts);
    
    return 0;
}