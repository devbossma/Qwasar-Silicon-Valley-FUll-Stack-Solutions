#include <unistd.h>
#include <stdio.h>
#include "my_mastermind.h"


int readline(char *buffer, int max_size) {
    char c;
    int i = 0;
    ssize_t bytes_read;
    
    while (i < max_size - 1) {
        bytes_read = read(0, &c, 1);
        
        if (bytes_read == 0) {
            // EOF (Ctrl+D)
            if (i == 0) {
                printf("exit\n");
                return -1;
            }
            break;
        }
        
        if (bytes_read == -1) {
            return -1;  // Error signal
        }
        
        if (c == '\n') {
            break;  // End of input
        }
        
        buffer[i] = c;
        i++;
    }
    
    buffer[i] = '\0';
    return i;
}