##
##
## QWASAR.IO -- my_csv_parser
##
##
## @param {String} param_1
## @param {String} param_2
##
## @return {string[][]}
##


def my_csv_parser(param_1, param_2)
    result = []
    lines = param_1.split(' ')
    lines.each do |line|
        temp = line.split(param_2)
        result.push(temp)
    end
    return result
end