# Welcome to My Levenshtein
***

## Task
Createt a function that calculates the difference between two strings of equal length,
by counting the number of positions where characters differ.
The challenge is to handle string comparison efficiently while validating input constraints.

## Description
I solved this by first checking if both strings have the same length - if not, 
returning -1 immediately. 
For strings of equal length, I iterated through each character position using a for loop, 
comparing characters at the same index in both strings. 
Each mismatch increments a diff counter, which is returned as the final difference value.

## Installation
This is a standalone JavaScript function. 
You can simply clone it and include the my_levenshtein function in your project
 - no installation or dependencies required -
```Bash
    git clone https://git.us.qwasar.io/my_levenshtein_189049_2i3rcw/my_levenshtein.git
```

## Usage
```JavaScript
    my_levenshtein("hello", "hello")     // Returns 0
    my_levenshtein("hello", "hallo")     // Returns 1  
    my_levenshtein("abc", "abcd")        // Returns -1 (different lengths)
```

### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
