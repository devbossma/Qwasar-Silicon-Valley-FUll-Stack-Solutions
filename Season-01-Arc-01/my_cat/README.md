# Welcome to My Cat
***

## Task
Implement a simplified version of the Unix cat command that reads and displays the contents of one or multiple files,
mimicking the basic functionality of the system's cat command without handling additional options.

## Description
This C program replicates the core functionality of the Unix cat command by reading files specified as command-line arguments and printing their contents to standard output.
The implementation focuses on efficient file I/O operations with proper error handling.

### Key Features:

. Multiple File Support: Processes one or more files in sequence

. Efficient Reading: Uses buffered I/O with 4096-byte chunks for optimal performance

. Error Handling: Gracefully handles missing files and continues processing others

. Standard Output: Directly writes file contents to stdout without modification

. Resource Management: Properly closes file descriptors to prevent leaks

## Installation

```bash

    git clone https://git.us.qwasar.io/my_cat_190311_7ufrvb/my_cat.git

```

## Usage

```bash
    # Compile the program
    gcc -o ./my_cat ./my_cat.c

    # Make executable
    chmod +x my_cat

        # Display single file
    ./my_cat filename.txt

    # Display multiple files
    ./my_cat file1.txt fi  le2.txt file3.txt  
```

```bash
    # Example output
    ./my_cat document.txt
    This is the content of document.txt
    It will be displayed exactly as stored.
```

### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><i>Made by <a href='https://www.linkedin.com/in/yassine-saber-84b919275/'>Saber Yassine</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
