# Welcome to Quest04
***

## Task
Master dynamic memory allocation and complex data structure manipulation.
Implementing practical memory management functions and algorithmic problem-solving.

## Description
This quest focuses on the core power of C programming - Dynamic memory management and advanced data structure operations:
### Core Concepts Covered:
1. Dynamic Memory Allocation: Mastering malloc for arrays, strings, and structures.

2. Structure Manipulation: Working with nested data structures and pointer arrays.

3. Memory Management Patterns: Proper allocation, initialization, and size calculation.

4. Algorithm Implementation: Complex string operations and spatial navigation algorithms.

### Key Technical Exercises:

- Range Generation: Creating dynamic integer sequences with proper bounds checking.

- String Duplication: Implementing strdup with complete memory allocation.

- Array Processing: Iterating through string arrays and calculating element lengths.

- String Joining: Memory-efficient concatenation with separator handling.

- Spaceship Navigation: Complex state machine with coordinate tracking and direction changes.

### Advanced Skills Developed:

- Nested memory allocation (structures containing arrays).

- Dynamic string manipulation and concatenation.

- State machine implementation for navigation systems.

- Memory size calculation and efficient allocation strategies.

- Complex output formatting with dynamic string creation.
## Installation
```bash
    # Clone this repo from the commande bellow

    git clone https://git.us.qwasar.io/quest04_189902_hbq7br/quest04.git
```
## Usage
in order to use and run the files you need to add the main programme entry function to each files.

1. pick an exercise

```bash
  cd ex04
```

2. open the file with your code editor, you will find the following code in this exemple we will oppen the file inside ex04 folder
```JavaScript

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

```

2. dd the main() function bellow the fouded code.

```JavaScript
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

    int main(int argc, char const *argv[])
    {
        int *arr = my_range(2, 6);
        for (int i = 0; i < 4; i++)
        {
            printf("%d", arr[i]);
        }

        // free(&arr);
        return 0;
    }

```

3. Now you should compile the .c file (Google about C compilers, in this exemple i'll use gcc).
```bash
    #ex:  gcc -o ./file_name ./file_name.c
    gcc -o ./my_join ./my_join.c
```
4. run the code

```bash
  ./my_strchr
```

### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
