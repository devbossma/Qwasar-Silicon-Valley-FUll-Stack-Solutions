function my_average_mark(param_1) {
    var sum = 0;
    param_1.forEach(grad => {
        sum += grad.integer;
    });
    var average = sum / param_1.length;
    return average.toFixed(1);
};