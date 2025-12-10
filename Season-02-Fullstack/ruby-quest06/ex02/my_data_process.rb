require 'json'
##
##
## QWASAR.IO -- my_data_process
##
##
## @param {String[]} param_1
##
## @return {string}
##


def my_data_process(param_1)
    result = Hash.new
    temp  = []

    
    
    param_1.each_with_index do |line, index|
        temp.push(line.split(","))
    end
    head = temp[0]
    pivot = Array.new(head.length)
    

    for i in 0..head.length do
        piv = []
        temp.each_with_index do |line, index|
            next if index == 0
            piv.push(line[i])

        end
        pivot[i]= piv
    end


    result["Gender"] = pivot[head.index("Gender")].tally
    result["Email"] = pivot[head.index("Email")].tally
    result["Age"] = pivot[head.index("Age")].tally
    result["City"] = pivot[head.index("City")].tally
    result["Device"] = pivot[head.index("Device")].tally
    result["Order At"] = pivot[head.index("Order At")].tally

    return result.to_json
end
