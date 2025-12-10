##
##
## QWASAR.IO -- my_map_mult_two
##
##
## @param {Integer[]} param_1
##
## @return {integer[]}
##


def my_map_mult_two(param_1)
    param_2 =  param_1.map do |number|
        number * 2
    end
    return param_2    
end