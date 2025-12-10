/*
**
** QWASAR.IO -- my_count_on_it
**
** @param {string_array*} param_1
**
** @return {integer_array*}
**
*/
#ifndef STRUCT_STRING_ARRAY
#define STRUCT_STRING_ARRAY
#include <stdlib.h>
typedef struct s_string_array
{
    int size;
    char** array;
} string_array;
#endif

#ifndef STRUCT_INTEGER_ARRAY
#define STRUCT_INTEGER_ARRAY
typedef struct s_integer_array
{
    int size;
    int* array;
} integer_array;
#endif

integer_array* my_count_on_it(string_array* param_1)
{
    integer_array* int_arr = malloc(sizeof(integer_array));
    int_arr->size = param_1->size;
    int* arr = malloc(sizeof(int) * param_1->size);
    int_arr->array = arr;

    for (int i = 0; i < param_1->size; i++)
    {
        int strlen = 0;
        while (param_1->array[i][strlen] != '\0')
        {
            strlen++;
        }

        int_arr->array[i] = strlen;
    }

    return int_arr;
}