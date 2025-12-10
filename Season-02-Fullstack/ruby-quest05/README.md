# Welcome to Ruby Quest05
***

## Task
Master advanced array manipulation techniques in Ruby including iteration, transformation, filtering, and sorting validation. 
This quest focuses on building essential data processing skills using Ruby's powerful enumerable methods and array operations.

## Description
This quest introduces sophisticated array manipulation patterns that form the foundation of data processing in Ruby applications. 
Each exercise demonstrates practical array operations commonly used in real-world scenarios for data transformation, analysis, and validation.

### Exercise Overview:

1. **Array Iteration (`my_each`)**

    * **Objective:** Iterate through an array and perform an action on each element

    * **Ruby Features:** each method, block syntax, side effects

    * **Key Insight:** Separation of iteration logic from action logic

2. **Array Transformation (`my_map_mult_two`)**

    * **Objective:** Transform each element of an array by applying a operation

    * **Ruby Features:** map method, mathematical operations, return new array

    * **Key Insight:** Creating new arrays without modifying the original

3. **String Length Mapping (`my_count_on_it`)**

    * **Objective:** Transform string array to integer array of lengths

    * **Algorithm:** Element-wise transformation with length method

    * **Use Case:** Data analysis and string processing

4. **Duplicate Removal (`my_array_uniq`)**

    * **Objective:** Remove duplicate elements from an array

    * **Ruby Features:** uniq method, array deduplication

    * **Key Insight:** Preserving order while removing duplicates

5. **Sort Validation (`my_is_sort`)**

    * **Objective:** Determine if an array is sorted in ascending or descending order

    * **Algorithm:** Comparison with sorted versions, edge case handling

    * **Complexity:** `O(n log n)` due to sorting, handles empty arrays and duplicates

## Installation

1. **clone or download the project reposetory:**

```bash
git clone git@git.us.qwasar.io:ruby-quest05_194412_lprcqj/ruby-quest05.git
```

2. **make sure you can run ruby scripts**

```bash
# Run individual Ruby scripts
ruby ex00/my_each.rb
ruby ex01/my_map_mult_two.rb
ruby ex02/my_count_on_it.rb
ruby ex03/my_array_uniq.rb
ruby ex04/my_is_sort.rb
```
## Usage
1. **make sure to add commented code bellow to each function**

2. **Array Iteration:**

```ruby
##
##
## QWASAR.IO -- my_each
##
##
## @param {String[]} param_1
##
##


def my_each(param_1)
    param_1.each do |el|
        puts el
      end
end

# Uncomment for testing:
# my_each(["blah1", "blah2", "blah3"])

```

3. **Array Transformation:**

```ruby
##
##
## QWASAR.IO -- my_map_mult_two
##
##
## @param {Integer[]} param_1
##
## @return {integer[]}
##


def my_map_mult_two(param_1)
    param_2 =  param_1.map do |number|
        number * 2
    end
    return param_2    
end

# Uncomment for testing:
# puts(my_map_mult_two([1, 2, 3, 4, 5]))


```
4. **String Length Mapping:**

```ruby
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

# Uncomment for testing:
# puts(my_count_on_it(["This", "is", "the", "way"]))

```

5. **Duplicate Removal:**

```ruby
##
##
## QWASAR.IO -- my_array_uniq
##
##
## @param {Integer[]} param_1
##
## @return {integer[]}
##


def my_array_uniq(param_1)
    param_2 = []
    param_2 = param_1.uniq
    return param_2
end

# Uncomment for testing:
# puts(my_array_uniq([1, 1, 1, 2, 3, 4, 1]))
```

6. **Sort Validation:**

```ruby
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

# Uncomment for testing:
# puts(my_is_sort([1, 1, 2]))

```
### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
