#include <string.h>
/*
**
** QWASAR.IO -- my_upcase
**
** @param {char*} param_1
**
** @return {char*}
**
*/

char* my_upcase(char* param_1)
{
    char* ptr = param_1;

    //  97-122 lower ASCIIs
    //  65-90  upper ASCIIs
    
    while (*ptr != '\0') {
        if (*ptr >= 'a' && *ptr <= 'z') {
            *ptr = *ptr - 32; // 32 = lower ASCII - upper ASCII ex: 'a' - 'A' = 97 - 65
        }
        ptr++;
    }
    
    return param_1;
}

