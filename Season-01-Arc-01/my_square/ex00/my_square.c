#include <stdio.h>
#include <stdlib.h>

void my_square(int *width, int *length)
{
    if (*width == 0 || *length == 0 )
    {
        printf("%s", "");
    }
    else
    {
        for (int i = 0; i < *length; i++)
        {
            if (i == 0 || i == *length - 1)
            {
                for (int j = 0; j < *width; j++)
                {
                    if (j == 0 || j == *width - 1)
                    {
                        printf("%c", 'o');
                    }
                    else
                    {
                        printf("%c", '-');
                    }
                }
                printf("%s\n", "");
            }
            else if (*width == 1)
            {
                printf("%s\n", "|");
            }
            else
            {
                for (int j = 0; j < *width; j++)
                {
                    if (j == 0 || j == *width - 1)
                    {
                        printf("%c", '|');
                    }
                    else
                    {
                        printf("%c", ' ');
                    }
                }
                printf("%s\n", "");
            }
        }
    }
}

int main(int ac, char **av)
{
    if (ac != 3)
    {
        return 0;
    }
    int x = atoi(av[1]);
    int y = atoi(av[2]);

    my_square(&x, &y);

    return 0;
}