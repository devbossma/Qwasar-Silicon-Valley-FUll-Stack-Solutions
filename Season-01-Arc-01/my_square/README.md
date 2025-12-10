# Welcome to My Square
***

## Task
Creating a program which displays a beautiful square.

## Description
This program takes two command-line arguments (width and height) and generates 
a beautifully formatted ASCII square with the following characteristics:

### Features:

. Border Detection: Proper corner placement using 'o' characters.

. Edge Handling: Horizontal edges use '-' and vertical edges use '|'.

. Empty Space: Interior spaces filled with appropriate spacing.

. Dimension Validation: Handles edge cases including 1x1 squares and zero dimensions.

. Command-line Interface: Accepts parameters through main function arguments.

### Border Logic:

. Corners: 'o' at (0,0), (width-1,0), (0,height-1), (width-1,height-1).

. Top/Bottom edges: '-' between corners.

. Left/Right edges: '|' between corners.

. Interior: Spaces for empty areas.

## Installation
```bash


    # Clone The repo in order to use this program locally.

    git clone https://git.us.qwasar.io/my_square_190192_8siitt/my_square.git
    

```

## Usage
```bash
#from inside ex00 folder 
cd ex00
# Compile the program
gcc -o ./exmy_square my_square.c

# Run with dimensions
./my_square [width] [height]

```

### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><i>Made By <a href='https://www.linkedin.com/in/yassine-saber-84b919275/'>SABER YASSINE</a></i></span>

<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
