#include <stdio.h>
#include <stdlib.h>

int main(){


    system("find . -type f -name \"*.sh\" -exec basename {} .sh \\;  ");
    // system("ls -laR | grep \".sh$\"");
    return 0;
}