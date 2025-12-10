# Welcome to Ruby Quest06
***

## Task
Implement a complete data processing pipeline for CSV data including parsing, transformation,and aggregation.
This quest focuses on real-world data manipulation scenarios commonly encountered in fullstack applications dealing with user data,
analytics, and reporting.

## Description
This quest implements a three-stage data processing pipeline that transforms raw CSV data into actionable insights.
The solution demonstrates professional data handling techniques including parsing, feature engineering, and statistical aggregation.

### Pipeline Architecture:
1. CSV Parser (`my_csv_parser`)

* **Objective:** Convert CSV string data into a structured 2D array

* **Input:** Raw CSV string and column separator character

* **Output:** Array of arrays representing rows and columns

* **Algorithm:** Split by newlines, then split each line by separator

2. Data Transformer (`my_data_transform`)

* **Objective**: Apply business logic to transform specific columns into actionable categories

#### **Transformations:**

 - **Email:** Extract domain provider from full email address
 - **Age:** Categorize into ranges (`1-20, 21-40, 41-65, 66-99`)
 - **Order Time:** Convert timestamp to time of day categories (`morning, afternoon, evening`)
 - **DateTime Processing:** Uses Ruby's DateTime class for precise time analysis

3. **Data Processor (`my_data_process`)**

* **Objective:** Aggregate transformed data into statistical summaries

* **Output:** JSON string containing hash of hashes with value counts

* **Columns Processed:** Gender, Email, Age, City, Device, Order At

* **Columns Discarded:** FirstName, LastName, UserName, Coffee Quantity

* **Methodology:** Uses Ruby's tally method for efficient frequency counting


## Installation

1. clone or download the reposetoty

```bash
git clone git@git.us.qwasar.io:ruby-quest06_194526_x-zegt/ruby-quest06.git
```
2. befor tesing any script you have to make sur that you can run rubby language

```bash# Run individual Ruby scripts
ruby ex00/my_csv_parser.rb
ruby ex01/my_data_transform.rb  
ruby ex02/my_data_process.rb
```

## Usage
1. uncomment the code bellow each exercice than test it by running any of the following comands 
```bash# Run individual Ruby scripts
ruby ex00/my_csv_parser.rb
ruby ex01/my_data_transform.rb  
ruby ex02/my_data_process.rb
```
2.  `my_csv_parser`

```ruby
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

# result = my_csv_parser("a,b,c,e\n1,2,3,4\n" , ',')
# result.each do | l |
#     puts l
# end
```

3. `my_data_transform`

```ruby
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

=begin
    # split and join
    1. split by " " then by ","
    2. push to array of strings
    3. modify indexes
    3.1 Email array.index = 4 => split by @
    3.2 Age array.index = 5 => compare intervals (
    [1->20] - 
    [21->40] - 
    [41->65] - 
    [66->99] 
    age > 1 && age <= 20
    age > 21 && age <= 40
    age > 41 && age <= 65
    age > 66 && age <= 99
    )
    3.3 Order At array.index = 9 =>
                    split by " " => compare by intervals => (NOTE: DateTime.parse('2020-03-06 16:37:56', '%Y-%m-%d %H:%M:%S'))
                    ([morning => 06:00am -> 11:59am] - [afternoon => 12:00pm -> 5:59pm] - [evening => 6:00pm -> 11:59pm])

    4. join by "," each array
    5. push to array of csv

=end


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
        # puts DateTime.parse(order_at, '%H:%M') > DateTime.parse("16:38", '%H:%M')

        line = temp.join(",")
        result.push(line) 
        
        
    end
    return result
end

# row_data = "Gender,FirstName,LastName,UserName,Email,Age,City,Device,Coffee Quantity,Order At\nMale,Carl,Wilderman,carl,wilderman_carl@yahoo.com,29,Seattle,Safari iPhone,2,2020-03-06 16:37:56\nMale,Marvin,Lind,marvin,marvin_lind@hotmail.com,77,Detroit,Chrome Android,2,2020-03-02 13:55:51\nFemale,Shanelle,Marquardt,shanelle,marquardt.shanelle@hotmail.com,21,Las Vegas,Chrome,1,2020-03-05 17:53:05\nFemale,Lavonne,Romaguera,lavonne,romaguera.lavonne@yahoo.com,81,Seattle,Chrome,2,2020-03-04 10:33:53\nMale,Derick,McLaughlin,derick,mclaughlin.derick@hotmail.com,47,Chicago,Chrome Android,1,2020-03-05 15:19:48\n"
# expected_data = ["Gender,FirstName,LastName,UserName,Email,Age,City,Device,Coffee Quantity,Order At", "Male,Carl,Wilderman,carl,yahoo.com,21->40,Seattle,Safari iPhone,2,afternoon", "Male,Marvin,Lind,marvin,hotmail.com,66->99,Detroit,Chrome Android,2,afternoon", "Female,Shanelle,Marquardt,shanelle,hotmail.com,21->40,Las Vegas,Chrome,1,afternoon", "Female,Lavonne,Romaguera,lavonne,yahoo.com,66->99,Seattle,Chrome,2,morning", "Male,Derick,McLaughlin,derick,hotmail.com,41->65,Chicago,Chrome Android,1,afternoon"]

# # puts my_data_transform(row_data).inspect
# puts my_data_transform(row_data) == expected_data


```

4. `my_data_process`

```ruby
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


    
    # puts pivot[head.index("Gender")]
    result[:Gender] = pivot[head.index("Gender")].tally
    result["Email"] = pivot[head.index("Email")].tally
    result["Age"] = pivot[head.index("Age")].tally
    result["City"] = pivot[head.index("City")].tally
    result["Device"] = pivot[head.index("Device")].tally
    result["Order At"] = pivot[head.index("Order At")].tally

    return result.to_json
end

# raw = ["Gender,FirstName,LastName,UserName,Email,Age,City,Device,Coffee Quantity,Order At", "Male,Carl,Wilderman,carl,yahoo.com,21->40,Seattle,Safari iPhone,2,afternoon", "Male,Marvin,Lind,marvin,hotmail.com,66->99,Detroit,Chrome Android,2,afternoon", "Female,Shanelle,Marquardt,shanelle,hotmail.com,21->40,Las Vegas,Chrome,1,afternoon", "Female,Lavonne,Romaguera,lavonne,yahoo.com,66->99,Seattle,Chrome,2,morning", "Male,Derick,McLaughlin,derick,hotmail.com,41->65,Chicago,Chrome Android,1,afternoon"]
# expected_data = '{"Gender":{"Male":3,"Female":2},"Email":{"yahoo.com":2,"hotmail.com":3},"Age":{"21->40":2,"66->99":2,"41->65":1},"City":{"Seattle":2,"Detroit":1,"Las Vegas":1,"Chicago":1},"Device":{"Safari iPhone":1,"Chrome Android":2,"Chrome":2},"Order At":{"afternoon":4,"morning":1}}'
# output =        '{"Gender"=>{"Male"=>3, "Female"=>2}, "Email"=>{"yahoo.com"=>2, "hotmail.com"=>3}, "Age"=>{"21->40"=>2, "66->99"=>2, "41->65"=>1}, "City"=>{"Seattle"=>2, "Detroit"=>1, "Las Vegas"=>1, "Chicago"=>1}, "Device"=>{"Safari iPhone"=>1, "Chrome Android"=>2, "Chrome"=>2}, "Order At"=>{"afternoon"=>4, "morning"=>1}}'
# res =  my_data_process(raw)


# puts res.to_json

# puts res == expected_data
```
### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
