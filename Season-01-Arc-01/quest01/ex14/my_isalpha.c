/*
**
** QWASAR.IO -- my_isalpha
**
** @param {char} param_1
**
** @return {int}
**
*/

int my_isalpha(char param_1)
{
    if (param_1 >= 65 && param_1 <= 90 || param_1 >= 97 && param_1 <= 122 ) {
        return 1;
    } else {
        return 0;
    }
   
}