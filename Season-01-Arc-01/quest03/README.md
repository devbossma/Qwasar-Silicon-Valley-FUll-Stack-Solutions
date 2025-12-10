# Welcome to Quest03
***

## Task
Advancing a bit to intermediate C programming by implementing standard library functions,
mastering string manipulation algorithms, and introducing structured data types.

## Description
This quest focuses on rebuilding core C library functions and introducing data structures:

### Core Concepts Covered:

. String Algorithm Implementation: Recreating essential C standard library functions.

. Advanced Pointer Manipulation: Complex string operations and memory management.

. Structure Implementation: Working with custom data types and structured memory.

. Algorithm Design: Nested loops, search algorithms, and sorting verification.

### Key Technical Exercises:

. String Reversal: In-place algorithm without auxiliary data structures.

. String Comparison: ASCII-based comparison with proper return values.

. String Copy Operations: Full and limited-length string copying.

. Character Search: First and last occurrence location in strings.

. Substring Search: Needle-in-haystack algorithm with nested loops.

. Structure Handling: Accessing and processing structured data.

. Sort Verification: Array order detection (ascending/descending).

### Advanced Skills Developed:

. Implementing industry-standard library functions.

. Memory-efficient algorithm design (in-place operations).

. Nested loop optimization and boundary condition handling.

. Structure pointer manipulation and data access.

. Boolean logic for complex condition verification.
## Installation

```bash
    # Clone this repo from the commande bellow

    git clone https://git.us.qwasar.io/quest03_189604_6ed2r1/quest03.git

```

## Usage
in order to use and run the files you need to add the main programme entry function to each files.

1. pick an exercise

```bash
  cd ex04

```
2. open the file with your code editor, you will find the following code

```JavaScript
/*
**
** QWASAR.IO -- my_strchr
**
** @param {char*} param_1
** @param {char} param_2
**
** @return {char*}
**
*/

    char* my_strchr(char* param_1, char param_2)
    {

        while (*param_1 != '\0')
        {
            if (*param_1 == param_2)
            {
                
                return param_1;
            }
            param_1++;
        }

        return 0;
        
    }
```
3. add the main() function bellow the fouded code.
```JavaScript
/*
**
** QWASAR.IO -- my_strchr
**
** @param {char*} param_1
** @param {char} param_2
**
** @return {char*}
**
*/

    char* my_strchr(char* param_1, char param_2)
    {

        while (*param_1 != '\0')
        {
            if (*param_1 == param_2)
            {
                
                return param_1;
            }
            param_1++;
        }

        return 0;
        
    }
int main(){
    printf("\n......Starting......\n");
    char src[] = "Hello World";
    char c = 'l';
    my_strchr(src, c);
    printf("%s", src);

    printf("\n......Ending......\n");
    return 0;
}

```
4. Now you should compile the .c file (Google about C compilers, in this exemple i'll use gcc).

```bash
    #ex:  gcc -o ./file_name ./file_name.c
    gcc -o ./my_strchr ./my_strchr.c

```
5. run the code
```bash

  ./my_strchr

```



### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
