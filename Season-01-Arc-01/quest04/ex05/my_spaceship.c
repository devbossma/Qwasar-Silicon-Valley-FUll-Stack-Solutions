#include <stdio.h>
#include <stdlib.h>
#include <string.h>

/*
**
** QWASAR.IO -- my_spaceship
**
** @param {char*} param_1
**
** @return {char*}
**
*/

// NOTE: Since I have already solved these Quest using JavaScript, I will try to
// reimplement the solution in C.

// Spaceship Struct definition:
#ifndef STRUCT_SPACESHIP_COORDINATES
#define STRUCT_SPACESHIP_COORDINATES
typedef struct s_spaceship_coordinates
{
    int x;
    int y;
    char *direction;
} t_spaceship_coordinates;
#endif

// Direction enumeration for easier rotation logic. in JavaScript. I used a
// nested Object.
typedef enum
{
    UP = 0,
    RIGHT = 1,
    DOWN = 2,
    LEFT = 3
} Direction;

// To make my code modular, I will use the following Helper functions:

// 1.  get_direction_string(Direction dir) => A Helper function to get direction
// string.
const char *get_direction_string(Direction dir)
{
    switch (dir)
    {
        case UP:
            return "up";
        case RIGHT:
            return "right";
        case DOWN:
            return "down";
        case LEFT:
            return "left";
        default:
            return "up";
    }
}

// turn_right(Direction current) => A Helper function to turn right (clockwise)
Direction turn_right(Direction current)
{
    return (current + 1) % 4;
}

// turn_left(Direction current) => A Helper function to turn left
// (counter-clockwise)
Direction turn_left(Direction current)
{
    return (current + 3) % 4;
}

char *my_spaceship(char *param_1)
{
    // Initiale spaceship coordinates.
    t_spaceship_coordinates ship;
    ship.x = 0;
    ship.y = 0;
    Direction dir = UP;
    ship.direction = (char *)get_direction_string(dir);

    // Handle NULL input.
    if (!param_1)
    {
        param_1 = "";
    }

    // Process flight path
    for (int i = 0; param_1[i] != '\0'; i++)
    {
        if (param_1[i] == 'A')
        {
            switch (dir)
            {
                case UP:
                    ship.y--;
                    break;
                case RIGHT:
                    ship.x++;
                    break;
                case DOWN:
                    ship.y++;
                    break;
                case LEFT:
                    ship.x--;
                    break;
            }
        }
        else if (param_1[i] == 'R')
        {
            dir = turn_right(dir);
        }
        else if (param_1[i] == 'L')
        {
            dir = turn_left(dir);
        }
    }

    // Set final direction in struct
    ship.direction = (char *)get_direction_string(dir);

    // Allocate memory for result string
    char *result = malloc(100 * sizeof(char));
    if (!result)
    {
        return NULL;
    }

    // Build the result string from struct using the snprintf function (Thansk for the hint ;)).
    snprintf(result, 100, "{x: %d, y: %d, direction: '%s'}", ship.x, ship.y,
             ship.direction);

    return result;
}