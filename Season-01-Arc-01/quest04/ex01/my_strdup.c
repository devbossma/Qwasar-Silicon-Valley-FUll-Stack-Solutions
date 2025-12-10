#include <stdlib.h>
/*
**
** QWASAR.IO -- my_strdup
**
** @param {char*} param_1
**
** @return {char*}
**
*/

char* my_strdup(char* param_1)
{
    int size = 0;
    char* p = param_1;
    while (*p != '\0')
    {
        size++;
        p++;
    }

    char* target = malloc(sizeof(char) * (size + 1));

    if (target == 0)
    {
        return 0;
    }

    for (int i = 0; i <= size; i++)
    {
        target[i] = param_1[i];
    }

    return target;
}