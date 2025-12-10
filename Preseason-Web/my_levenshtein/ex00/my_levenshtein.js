function my_levenshtein(string_1, string_2){

    if(string_1.length != string_2.length){
        return -1;
    } 
    var diff = 0;
    for (let index = 0; index < string_1.length; index++) {
        if (string_1[index] != string_2[index]){
            diff++;
        }
        
    }
    return diff;

}