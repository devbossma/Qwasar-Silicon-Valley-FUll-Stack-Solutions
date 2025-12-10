# Welcome to My Spaceship
***

## Task
Simulate a rocket ship's movement through space,
by processing a flight path string containing movement commands (R: turn right, L: turn left, A: advance)
and track its final position and orientation on an infinite grid.

## Description
I solved this by creating a state machine that tracks the ship's position (x, y) and direction. Using a direction transition object,
I mapped how left/right turns change orientation. For each command in the flight path, 
I update the direction using the transition table or move the ship forward based on its current orientation,
following computer graphics coordinate system rules.

## Installation
This is a standalone JavaScript function. 
Simply clone it and include the my_spaceship function in your project - no installation or dependencies required.

```bash

    git clone https://git.us.qwasar.io/my_spaceship_189090_syrgpt/my_spaceship.git

'''

## Usage
``` JavaScript
    my_spaceship("RAALALL")  // Returns "{x: 2, y: -1, direction: 'down'}"
    my_spaceship("AAAA")     // Returns "{x: 0, y: -4, direction: 'up'}"
    my_spaceship("")         // Returns "{x: 0, y: 0, direction: 'up'}"
    
```

### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
