#include <stdlib.h>
#include <stdio.h>

/*
**
** QWASAR.IO -- my_range
**
** @param {int} param_1
** @param {int} param_2
**
** @return {int*}
**
*/

int* my_range(int param_1, int param_2)
{
    if (param_1 >= param_2)
    {
        return 0;
    }

    int* array = malloc(sizeof(int) * (param_2 - param_1));

    if (array == 0)
    {
        return 0;
    }

    for (int i = 0; i < (param_2 - param_1); i++)
    {
        array[i] = param_1 + i;
    }

    return array;
}