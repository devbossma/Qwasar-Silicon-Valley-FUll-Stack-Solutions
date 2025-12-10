##
##
## QWASAR.IO -- my_string_index
##
##
## @param {String} param_1
## @param {Character} param_2
##
## @return {integer}
##


def my_string_index(param_1, param_2)

    param_1.each_char.with_index do |char, index|
        
        if char == param_2
            return index
        end
    end
    return -1
end