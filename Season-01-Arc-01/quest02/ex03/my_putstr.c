#include <unistd.h>
/*
**
** QWASAR.IO -- my_putstr
**
** @param {char*} param_1
**
** @return {void}
**
*/

void my_putstr(char* param_1)
{
    int strlen = 0;

    while (param_1[strlen] != '\0')
    {
        write(1, &param_1[strlen], 1);
        strlen++;
    }
}