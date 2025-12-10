#include <stdio.h>
#include <stdlib.h>

int main(int argc, char const *argv[])
{
    
    system("find . \\( -name \"*~\" -o -name \"#*#\" \\) -delete -printf '%p\\n'");
    
    return 0;
}