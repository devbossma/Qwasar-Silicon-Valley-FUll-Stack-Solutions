/*
**
** QWASAR.IO -- my_is_sort
**
** @param {integer_array*} param_1
**
** @return {bool}
**
*/
#include <stdbool.h>
#ifndef STRUCT_INTEGER_ARRAY
#define STRUCT_INTEGER_ARRAY
typedef struct s_integer_array
{
    int size;
    int* array;
} integer_array;
#endif

bool my_is_sort(integer_array* param_1)
{
    bool des = false;
    bool asc = false;
    bool sorted = true;

    if (param_1->size == 0)
    {
        return sorted;
    }
    for (int i = 0; i < param_1->size - 1; i++)
    {
        if (param_1->array[i] > param_1->array[i + 1])
        {
            asc = true;
            break;
        }
        if (param_1->array[i] < param_1->array[i + 1])
        {
            des = true;
            break;
        }
        if (param_1->array[i] == param_1->array[i + 1])
        {
            continue;
        }
    }
    if (asc)
    {
        for (int i = 0; i < param_1->size - 1; i++)
        {
            if (param_1->array[i] < param_1->array[i + 1])
            {
                sorted = !asc;
            }
        }
    }
    if (des)
    {
        for (int i = 0; i < param_1->size - 1; i++)
        {
            if (param_1->array[i] > param_1->array[i + 1])
            {
                sorted = !des;
            }
        }
    }

    return sorted;
}