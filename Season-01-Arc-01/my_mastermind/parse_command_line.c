#include <string.h>
#include <stdlib.h>
#include "my_mastermind.h"


void parse_command_line(int argc, char *argv[], char *code, int *attempts) {
    randcode(code);
    
    if (argc > 2 && argc < 6) {
        for (int i = 1; i < argc; i++) {
            if (strcmp(argv[i], "-c") == 0 && i + 1 < argc) {
                strncpy(code, argv[i + 1], 4);
                code[4] = '\0';
                i++;
            }
            else if (strcmp(argv[i], "-t") == 0 && i + 1 < argc) {
                int custom_attempts = atoi(argv[i + 1]);
                if (custom_attempts > 0 && custom_attempts <= 10) {
                    *attempts = custom_attempts;
                }
                i++;
            }
        }
    }
}