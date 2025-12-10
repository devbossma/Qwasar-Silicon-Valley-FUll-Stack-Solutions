#include <unistd.h>

/*
**
** QWASAR.IO -- my_print_alphabet
**
**
** @return {void}
**
*/

void my_print_alphabet()
{
    char i;
    for (i = 97; i < 123; i++) {
        write(1, &i, 1);
    }
    write(1, "\n", 1);

}