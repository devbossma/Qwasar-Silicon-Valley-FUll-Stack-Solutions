# Welcome to Quest02
***

## Task
Master pointer manipulation and string operations in C;
through practical exercises that build on fundamental programming concepts,
 while introducing memory address management.

## Description

This quest focuses on the critical concept of pointers while reinforcing string manipulation and function implementation:

### Core Concepts Covered:

. Pointer Fundamentals: Understanding memory addresses, dereferencing, and pointer arithmetic

. String Manipulation: Implementing custom versions of standard string functions

. Memory Management: Working with character arrays and pointer-based string operations

. Function Implementation: Creating utility functions with pointer parameters

### Key Technical Exercises:

1. Pointer Operations: Variable initialization and value swapping through memory addresses

2. String Functions: Custom implementations of strlen, putstr, case conversion, and character searching

3. Mathematical Operations: Basic arithmetic functions with proper parameter handling

4. String Formatting: Formatted output with multiple parameters and pointer-based strings

### Advanced Skills Developed:

. Direct memory manipulation through pointers

. String traversal and modification using pointer arithmetic

. Building foundational library functions from scratch

. Understanding the relationship between arrays and pointers

. Memory address management and dereferencing operations

## Installation

```bash

    git clone https://git.us.qwasar.io/quest02_189532_pzdieq/quest02.git

```


## Usage

in order to use and run the files yyou must add the Min entry function to each files.
1. cd to the desired exercise
```bach 
    cd ex03
```

2. open the file with your code editor, you will find the following code 
```JavaScript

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

```

3. add the main() function bellow the fouded code.

```JavaScript
    int main(){

        my_putstr("ABC");       // returnd 3
        my_putstr("");          // returnd 0
        my_putstr("366fdgr");   // returnd 7
        return 0;
    }
```

4. Now you should compile the .c file (Google about C compilers, in this exemple i'll use gcc).
```bash
    gcc -o ./my_initializer ./my_initializer.c
```

5. run the code

```bash
    ./my_initializer
```

### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
