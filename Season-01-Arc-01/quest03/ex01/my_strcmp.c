/*
**
** QWASAR.IO -- my_strcmp
**
** @param {char*} param_1
** @param {char*} param_2
**
** @return {int}
**
*/

int my_strcmp(char* param_1, char* param_2)
{
    while (*param_1 != '\0' && *param_2 != '\0')
    {
        if (*param_1 < *param_2)
        {
            return -1;
        }
        if (*param_1 > *param_2)
        {
            return 1;
        }
        param_1++;
        param_2++;
    }

    
    if (*param_1 == '\0' && *param_2 == '\0')
    {
        return 0;
    }
    if (*param_1 == '\0')
    {
        return -1;
    }
    return 1;
}