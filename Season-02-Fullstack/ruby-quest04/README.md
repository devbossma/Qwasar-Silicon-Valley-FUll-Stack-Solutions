# Welcome to Ruby Quest04
***

## Task
Master essential string manipulation techniques in Ruby including character searching, case conversion, and length calculation. 
This quest focuses on building fundamental text processing skills that are crucial for data validation, user input handling, and text transformation in web applications.

## Description

### **Exercise Overview:**

1. **Character Search (`my_string_index`)**

* **Objective**: Find the first occurrence of a character in a string

* **Algorithm**: Linear search with early termination

* **Return Values**: Position index (`0-based`) or `-1` if not found

* **Key Insight**: Manual character-by-character comparison vs built-in methods

2. **Case Conversion**

* **Uppercase (`my_upcase`)**: Convert all characters to uppercase

* **Lowercase (`my_downcase`)**: Convert all characters to lowercase

* **Approach**: Character mapping with **`ASCII`** value manipulation

* **Edge Cases**: Empty strings, already converted strings

3. **String Length (`my_size`)**

* **Objective**: Calculate the number of characters in a string

* **Algorithm**: Character counting iteration

* **Edge Cases**: Empty strings, strings with spaces

### **Ruby Programming Concepts:**

1. **String Iteration Patterns:**

```Ruby
# Manual character iteration
def my_string_index(param_1, param_2)

    param_1.each_char.with_index do |char, index|
        
        if char == param_2
            return index
        end
    end
    return -1
end
```

2. **Character Case Conversion Logic:**

```Ruby
def my_upcase(param_1)
    return param_1.upcase
end
```

3. **String Length Calculation:**

```Ruby
def my_size(param_1)
    return param_1.length
end
```

## Installation
1. clone or download the project reposetory:

```bash
git clone git@git.us.qwasar.io:ruby-quest04_194411_sbu4zd/ruby-quest04.git
```

2. make sure you can run ruby scripts

```bash
# Run individual Ruby scripts
ruby ex00/my_string_index.rb
ruby ex01/my_upcase.rb
ruby ex02/my_downcase.rb
ruby ex03/my_size.rb
```

## Usage

0. **make sure to add commented code bellow to each function**

1. **String Iteration Patterns:**

```Ruby
# Manual character iteration
def my_string_index(param_1, param_2)

    param_1.each_char.with_index do |char, index|
        
        if char == param_2
            return index
        end
    end
    return -1
end

# Uncomment for testing:
# my_string_index("hello", 'l') 
# my_string_index("aaa", 'b') 
```

2. **Character Case Conversion Logic:**

```Ruby
def my_upcase(param_1)
    return param_1.upcase
end

# Uncomment for testing:
# my_upcase("aAbAbc") 
# my_upcase("abcd") 

```

3. **String Length Calculation:**

```Ruby
def my_size(param_1)
    return param_1.length
end

# Uncomment for testing:
# my_size("Hello world!")
# my_size("")

```

### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
