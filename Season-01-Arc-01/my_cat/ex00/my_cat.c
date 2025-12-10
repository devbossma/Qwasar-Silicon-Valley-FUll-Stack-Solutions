#include <stdio.h>
#include <stdlib.h>

#define BUFFER_SIZE 4096


int main(int argc, char *argv[]) {
    FILE *fp;
    char buffer[BUFFER_SIZE];
    size_t bytes_read;
    int i;
    
    // Check if at least one file argument is provided
    if (argc < 2) {
        fprintf(stderr, "Usage: %s file1 [file2 ...]\n", argv[0]);
        return 1;
    }
    
    // Process each file argument
    for (i = 1; i < argc; i++) {
        // Open file for reading
        fp = fopen(argv[i], "r");
        if (fp == NULL) {
            fprintf(stderr, "my_cat: %s: No such file or directory\n", argv[i]);
            continue;  // Continue with next file
        }
        
        // Read and print file contents
        while ((bytes_read = fread(buffer, 1, BUFFER_SIZE, fp)) > 0) {
            fwrite(buffer, 1, bytes_read, stdout);
        }
        
        // Close the file
        fclose(fp);
    }
    
    return 0;
}