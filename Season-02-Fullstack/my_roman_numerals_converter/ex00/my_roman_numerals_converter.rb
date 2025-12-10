##
##
## QWASAR.IO -- my_roman_numerals_converter
##
## Converts a decimal number to Roman numerals
##
## @param {Integer} param_1 The number to convert (1-3000)
##
## @return {string} The Roman numeral representation
##

def my_roman_numerals_converter(param_1)
    # Variable to progressively build the Roman numeral result
    roman_numeral = ""
    
    # Hash containing decimal values and their Roman equivalents
    # Ordered from largest to smallest for the greedy algorithm
    # Includes subtraction cases (IV, IX, XL, XC, CD, CM)
    roman_numerals_hash = {
        1000 => "M",   # 1000
        900 => "CM",   # 900 (subtraction case)
        500 => "D",    # 500
        400 => "CD",   # 400 (subtraction case)
        100 => "C",    # 100
        90 => "XC",    # 90 (subtraction case)
        50 => "L",     # 50
        40 => "XL",    # 40 (subtraction case)
        10 => "X",     # 10
        9 => "IX",     # 9 (subtraction case)
        5 => "V",      # 5
        4 => "IV",     # 4 (subtraction case)
        1 => "I"       # 1
    }
    
    # Iterate through each key-value pair in the hash
    roman_numerals_hash.each do |key, value|
        # While the number is greater than or equal to the current value
        # Keep adding the Roman symbol and subtracting the value
        while param_1 >= key
            roman_numeral += value
            param_1 -= key
        end
    end
    
    # Return the final result
    return roman_numeral
end