# Welcome to My Roman Numerals Converter
***

## Task
Implement a function that converts decimal numbers to Roman numerals using the standard Roman numeral system with proper handling of subtraction cases (IV, IX, XL, XC, CD, CM).
The solution must correctly convert numbers from 1 to 3000 following historical Roman numeral conventions.

## Description
This solution implements a robust Roman numeral converter using a greedy algorithm approach with a predefined mapping of decimal values to Roman symbols.
The algorithm processes numbers from largest to smallest values, 
properly handling the special subtraction cases that make Roman numerals efficient.

### Algorithm Overview:

#### Greedy Approach:

* Start with the largest Roman numeral value (`1000 = M`)

* Repeatedly subtract the largest possible value from the input number

* Append the corresponding Roman symbol for each subtraction

* Continue until the number is reduced to zero

#### Subtraction Cases Handled:

* IV = 4 (5-1)

* IX = 9 (10-1)

* XL = 40 (50-10)

* XC = 90 (100-10)

* CD = 400 (500-100)

* CM = 900 (1000-100)

### **Implementation Details:**

#### Roman Numerals Mapping:

```ruby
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
```
#### Conversion Algorithm:

```ruby
def my_roman_numerals_converter(num)
    roman_numeral = ""
    
    roman_numerals_hash.each do |key, value|
        while num >= key
            roman_numeral += value
            num -= key
        end
    end
    
    roman_numeral
end
```

## Installation
**Clone the reposetory**

```bash
git clone git@git.us.qwasar.io:my_roman_numerals_converter_194597_wpu3oq/my_roman_numerals_converter.git
```

## Usage
1. after cloning this reposetory open the file inside ex00 directory and add these test_cases function:

```ruby
def test_roman_numerals
  test_cases = {
    1 => "I",
    4 => "IV", 
    9 => "IX",
    14 => "XIV",
    29 => "XXIX",
    49 => "XLIX",
    99 => "XCIX",
    449 => "CDXLIX",
    949 => "CMXLIX",
    1999 => "MCMXCIX",
    2023 => "MMXXIII",
    3000 => "MMM"
  }
  
  test_cases.each do |input, expected|
    result = my_roman_numerals_converter(input)
    status = result == expected ? "PASS" : "FAIL"
    puts "#{status}: #{input} => #{result} (expected: #{expected})"
  end
end

# Run tests
test_roman_numerals
```
2. Run the test:
```bash
ruby ex00/my_roman_numerals_converter
```

### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
