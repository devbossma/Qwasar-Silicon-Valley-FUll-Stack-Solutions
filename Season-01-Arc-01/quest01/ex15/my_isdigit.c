/*
**
** QWASAR.IO -- my_isdigit
**
** @param {char} param_1
**
** @return {int}
**
*/

int my_isdigit(char param_1)
{
    if (param_1 >= 48 && param_1 <= 57 ) {
        return 1;
    } else {
        return 0;
    }

}