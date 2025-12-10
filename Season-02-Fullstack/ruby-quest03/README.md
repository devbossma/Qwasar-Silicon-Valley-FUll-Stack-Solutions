# Welcome to Ruby Quest03
***

## Task
Master Ruby scripting with command-line arguments and implement essential mathematical functions including:
- absolute value.
- arithmetic operations
- and string formatting. 
This quest focuses on practical Ruby programming skills for both system interaction and algorithmic problem-solving.

## Description
This quest combines Ruby's scripting capabilities with function implementation, 
demonstrating how to create reusable utilities and mathematical operations. 
The exercises progress from basic script arguments to sophisticated string formatting with multiple parameters.

### Exercise Overview:
1. Command-Line Scripting (`my_first_script_with_args`)

* **Objective:** Process and display command-line arguments in Ruby

* **Ruby Features:** ARGV array, array iteration, command-line interface

* **Key Insight:** Ruby provides easy access to script arguments through the ARGV constant

2. Mathematical Functions

* **Sign Detection ( `my_is_negative` ):** Return 1 for positive/zero, 0 for negative

* **Absolute Value ( `my_abs` ):** Implement absolute value function

* **Arithmetic Operations:** Addition ( `my_add` ), subtraction ( `my_sub` ), multiplication ( `my_mult` )

* **Ruby Features:** Conditional logic, mathematical operators, return values

3. String Formatting ( `my_string_formatting` )

* **Objective:** Create formatted output with multiple parameters

* **Ruby Features:** String interpolation, multiple parameters, output formatting

* **Key Insight:** Ruby's string interpolation makes complex formatting elegant

## Installation

* clone or download The repository

```bash

    git clone git@git.us.qwasar.io:ruby-quest03_194008_wobtd-/ruby-quest03.git

```




## Usage

### Command-Line Arguments:

```ruby
# ex00/my_first_script_with_args.rb
ARGV.each do |arg|
  puts arg
end
```

```bash
# Run scripts with arguments
$>ruby my_first_script_with_args.rb "blah1 blah2 blah3"

#output: 

blah1
blah2
blah3
$>

```
### Sign Detection:

```ruby
# ex01/my_is_negative.rb
def my_is_negative(param_1)
  if param_1 < 0
    return 0
  else
    return 1
  end
end


# Test calls (commented out for automated testing)
# puts my_is_negative(-1)
# puts my_is_negative(1)
# puts my_is_negative(0)

```

### Absolute Value:

```ruby
# ex02/my_abs.rb
def my_abs(param_1)
  if param_1 < 0
    return -param_1
  else
    return param_1
  end
end

# Test calls (commented out for automated testing)
#puts my_is_negative(-1);
#puts my_is_negative(1);
#puts my_is_negative(0);
# puts my_is_negative(1337);

```

### Arithmetic Operations:

```ruby
# ex03/my_add.rb
def my_add(param_1, param_2)
param_1 + param_2
end

# ex04/my_sub.rb
def my_sub(param_1, param_2)
param_1 - param_2
end

# ex05/my_mult.rb
def my_mult(param_1, param_2)
param_1 * param_2
end

```

### String Formatting:

```ruby
# ex06/my_string_formatting.rb
def my_string_formatting(param_1, param_2, param_3)
puts "Hello, my name is #{param_1} #{param_2}, I'm #{param_3}."
end

```





### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
