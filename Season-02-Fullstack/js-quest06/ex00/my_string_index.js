function my_string_index(param_1, param_2) {

    for (let index = 0; index < param_1.length; index++) {
        
        if(param_2 === param_1[index] ){
            return index;
        } else if(param_2 !== param_1[index] && index == ( param_1.length - 1)) {
            return -1;
        }

    }

};