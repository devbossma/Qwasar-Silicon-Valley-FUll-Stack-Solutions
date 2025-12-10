##
##
## QWASAR.IO -- my_count_on_it
##
##
## @param {String[]} param_1
##
## @return {integer[]}
##


def my_count_on_it(param_1)
    param_2 = []
    param_1.each do |el|
        param_2.push(el.length)
    end
    return param_2
end