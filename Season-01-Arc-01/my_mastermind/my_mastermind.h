#ifndef MY_MASTERMIND_H
    #define MY_MASTERMIND_H


#define BUFFER_SIZE 100
#define CODE_LENGTH 4

void randcode(char *code);
int readline(char *buffer, int max_size);
int is_valid_guess(char *buffer, int len);
void feedback(const char *secret, char *guess, int *well_placed, int *misplaced);

// After receiving the peer's review notes. ( Thanks to "misane_a" )
void parse_command_line(int argc, char *argv[], char *code, int *attempts);
void display_welcome_message();
int play_game(const char *secret_code, int max_attempts);


#endif