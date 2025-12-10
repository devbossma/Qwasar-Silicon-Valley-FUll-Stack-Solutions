/*
**
** QWASAR.IO -- my_strrchr
**
** @param {char*} param_1
** @param {char} param_2
**
** @return {char*}
**
*/

char* my_strrchr(char* param_1, char param_2)
{
    int end = 0;
    while (*param_1 != '\0') {
        param_1++;
        end++;
    }
    for(; end >= 0; end-- ){
        if (*param_1 == param_2) {
            return param_1;
        }
        param_1--;
    }
    return 0;


}