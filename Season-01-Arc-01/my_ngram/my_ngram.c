#include <stdio.h>






int main(int argc, char *argv[])
{
    if (argc < 2)
    {
        return 1;
    }

    int characters[128] = {0};

    for (int i = 1; i < argc; i++)
    {
        for (int j = 0; argv[i][j] != '\0'; j++)
        {
            if (argv[i][j] != '"')
            {
                
                characters[(int)argv[i][j]]++;
            }

        }
    }
    
    for (int i = 0; i < 128; i++)
    {
        if (characters[i] > 0)
        {
            printf("%c:%d\n", i, characters[i]);
        }
        
    }
    
    return 0;
}
