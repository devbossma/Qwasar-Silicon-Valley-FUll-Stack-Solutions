#include <stdlib.h>
/*
**
** QWASAR.IO -- my_join
**
** @param {string_array*} param_1
** @param {char*} param_2
**
** @return {char*}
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

// Helper: Calculate string length
int my_strlen(char* str)
{
    int len = 0;
    while (str[len] != '\0')
    {
        len++;
    }
    return len;
}

// Helper: Copy string to destination
void my_strcpy_at(char* dest, char* src)
{
    int i = 0;
    while (src[i] != '\0')
    {
        dest[i] = src[i];
        i++;
    }
}

char* my_join(string_array* param_1, char* param_2)
{
    // Edge case: empty array
    if (param_1->size == 0)
    {
        return 0;  // or NULL
    }
    
    // Step 1: Calculate total size needed
    int total_size = 0;
    int separator_len = my_strlen(param_2);
    
    // Add length of all strings
    for (int i = 0; i < param_1->size; i++)
    {
        total_size += my_strlen(param_1->array[i]);
    }
    
    // Add length of separators (size - 1 separators)
    total_size += separator_len * (param_1->size - 1);
    
    // Add 1 for null terminator
    total_size += 1;
    
    // Step 2: Allocate memory
    char* result = malloc(total_size);
    if (result == 0)
    {
        return 0;  // malloc failed
    }
    
    // Step 3: Build the result string
    int pos = 0;  // Current position in result
    
    for (int i = 0; i < param_1->size; i++)
    {
        // Copy current string
        char* current = param_1->array[i];
        int j = 0;
        while (current[j] != '\0')
        {
            result[pos] = current[j];
            pos++;
            j++;
        }
        
        // Add separator (except after last string)
        if (i < param_1->size - 1)
        {
            j = 0;
            while (param_2[j] != '\0')
            {
                result[pos] = param_2[j];
                pos++;
                j++;
            }
        }
    }
    
    // Step 4: Add null terminator
    result[pos] = '\0';
    
    return result;
}