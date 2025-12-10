##
##
## QWASAR.IO -- my_is_sort
##
##
## @param {Integer[]} param_1
##
## @return {boolean}
##


def my_is_sort(param_1)

    if param_1.empty? 
        return true
    end
    desc_sorted_arr = param_1.sort { |a, b| b <=> a }
    asc_sorted_arr = param_1.sort
    return param_1 == asc_sorted_arr || param_1 == desc_sorted_arr
    
end