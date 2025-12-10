require 'date'

##
##
## QWASAR.IO -- my_data_transform
##
##
## @param {String} param_1
##
## @return {string[]}
##


def my_data_transform(param_1)
    row = []
    result = []

    list = param_1.split("\n")
    list.each do |recode|
        row.push(recode)
    end
    result[0] = row[0]
    row.each_with_index do |line, index|
        
        next if index == 0
        temp = line.split(',')
        email = temp[4]
        temp[4]=  email.split("@")[1]
        age = temp[5].to_i
        temp[5] = (age > 1 && age <= 20) ? "1->20" 
                                        : (age >= 21 && age <= 40) ? "21->40" 
                                        : (age >= 41 && age <= 65) ? "41->65"
                                        : (age >= 66 && age <= 99) ? "66->99"
                                        : ""
        order_at = temp[9].split(" ")[1]
        # [morning => 06:00am -> 11:59am] - [afternoon => 12:00pm -> 5:59pm] - [evening => 6:00pm -> 11:59pm]
        temp[9] = (DateTime.parse(order_at, '%H:%M') >= DateTime.parse("06:00", '%H:%M') && DateTime.parse(order_at, '%H:%M') <= DateTime.parse("11:59", '%H:%M')) ? "morning"
        : (DateTime.parse(order_at, '%H:%M') >= DateTime.parse("12:00", '%H:%M') && DateTime.parse(order_at, '%H:%M') <= DateTime.parse("17:59", '%H:%M')) ? "afternoon"
        : (DateTime.parse(order_at, '%H:%M') >= DateTime.parse("18:00", '%H:%M') && DateTime.parse(order_at, '%H:%M') <= DateTime.parse("23:59", '%H:%M')) ? "evening"
        : ""

        line = temp.join(",")
        result.push(line) 
        
        
    end
    return result
end