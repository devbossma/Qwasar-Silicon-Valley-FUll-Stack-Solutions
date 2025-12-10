/*
**
** QWASAR.IO -- my_downcase
**
** @param {char*} param_1
**
** @return {char*}
**
*/

#include <stdio.h>
char* my_downcase(char* param_1)
{
    char* ptr = param_1;

    //  97-122 lower ASCIIs
    //  65-90  upper ASCIIs
    
    while (*ptr != '\0') {
        if (*ptr >= 'A' && *ptr <= 'Z') {
            *ptr = *ptr + 32; // 32 = upper ASCII + 32 ex: 'A' + 32 = 65 + 32 = 97 
        }
        ptr++;
    }

    return param_1;

}
