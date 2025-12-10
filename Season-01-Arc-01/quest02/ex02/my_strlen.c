/*
**
** QWASAR.IO -- my_strlen
**
** @param {char*} param_1
**
** @return {int}
**
*/

int my_strlen(char* param_1)
{
    int strlen = 0;

    while (param_1[strlen] != '\0') {
       strlen++;
    }
    return strlen;
}