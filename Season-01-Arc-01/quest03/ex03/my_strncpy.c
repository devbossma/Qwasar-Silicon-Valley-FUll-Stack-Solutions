/*
**
** QWASAR.IO -- my_strncpy
**
** @param {char*} param_1
** @param {char*} param_2
** @param {int} param_3
**
** @return {char*}
**
*/

char* my_strncpy(char* param_1, char* param_2, int param_3)
{
    int i;
    for (i = 0; (i < param_3) && (*param_2 != '\0'); i++)
    {
        *param_1 = *param_2;
        param_1++;
        param_2++;
    }

    for (; i < param_3; i++) {
        *param_1 = '\0';
        param_1++;

    }
}