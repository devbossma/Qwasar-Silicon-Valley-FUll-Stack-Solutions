char *reverse_string(char *param_1)
{
    char* start = param_1;
    char* end = param_1;
    char temp;
    
    // Move end to last character
    while (*end != '\0') {
        end++;
    }
    
    while (start < --end) {
        temp = *start;
        *start = *end;
        *end = temp;
        start++;
    }
    
    return param_1;
}