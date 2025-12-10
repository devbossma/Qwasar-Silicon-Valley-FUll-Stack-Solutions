function my_array_uniq(param_1) {

    var uniq = [];
    param_1.forEach(element => {
        if (!uniq.includes(element)) {
            uniq.push(element);
        }
    });
    return uniq;
    
};