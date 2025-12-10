#include <unistd.h>
/*

**
** QWASAR.IO -- my_print_words_array
**
** @param {string_array*} param_1
**
** @return {void}
**
*/
#ifndef STRUCT_STRING_ARRAY
#define STRUCT_STRING_ARRAY
typedef struct s_string_array
{
    int size;
    char** array;
} string_array;
#endif


void my_putstr(char* param_1)
{
    int i = 0;

    while (param_1[i] != '\0')
    {
        write(1, &param_1[i], 1);
        i++;
    }
}

void my_print_words_array(string_array *param_1)
{
    char nl[] = "\n";
    for (int i = 0; i < param_1->size; i++)
    {
        my_putstr(param_1->array[i]);
        my_putstr(nl);
    }
    

}