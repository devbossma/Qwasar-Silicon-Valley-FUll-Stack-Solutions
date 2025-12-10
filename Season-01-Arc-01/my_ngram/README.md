# Welcome to My Ngram
***

## Task
The challenge is to create a program that counts character occurrences across multiple input strings,
and displays them in alphanumerical (ASCII) order.
The program must handle command-line arguments,
count each character (including spaces and special characters), and output results in the format `character:count`.
An additional challenge is filtering out extra quote characters (`"`) added by the testing system (Gandalf):
while respecting strict compilation flags (`-Wall -Wextra -Werror`) and using only `printf()` and `write()` functions.


## Description
The solution uses a character counting array indexed by ASCII values (0-127).
The program iterates through all command-line arguments, examines each character in each string,
and increments the corresponding count in the array while filtering out quote characters.
After counting, it loops through the array from 0 to 127 to print results in ASCII order,
displaying only characters with counts greater than zero.
This approach automatically provides sorted output without needing additional sorting algorithms.


## Installation
```bash

        git clone https://git.us.qwasar.io/my_ngram_190374_jlgpc9/my_ngram.git

```

## Usage

1. The provided table shows the use case of each command. (compiling process defined by Makefile):

| Command | Purpose | What it does |
|---------|---------|--------------|
| `make` or `make all` | **COMPILING** | Compiles your code and creates the executable |
| `make clean` | **CLEANING** | Removes object files (*.o) |
| `make fclean` | **FULL CLEANING** | Removes object files AND executable |
| `make re` | **RECOMPILING** | Cleans everything then recompiles from scratch |



2. Testing the functionalities of the "My Ngram" program:

```bash
 #After compilling the program:
 ./my_ngram "aaabbbccc"
# you will get the the following output

 $> 
 a:3
 b:3
 c:3

 ```


### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
