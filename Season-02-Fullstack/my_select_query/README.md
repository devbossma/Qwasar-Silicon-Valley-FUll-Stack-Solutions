# Welcome to My Select Query
***

## Task
The problem is to create a class that can parse CSV content and perform simple query operations on it. The challenge involves:

Parsing CSV string content into a structured format

* Implementing a WHERE-like filtering mechanism to find records matching specific criteria

* Handling CSV data with headers and multiple rows of data

* Returning matching records in the original CSV string format

## Description

The `MySelectQuery` class receives CSV content as a string in its constructor, where the first line contains column names.
The class implements a `where` method that filters rows based on a specified column name and criteria value.

 I solved this problem by creating a Ruby class MySelectQuery that:

1. **Parses CSV content:** Uses a custom my_csv_parser method to split the CSV string by newlines and then by the specified delimiter (comma)

2. **Stores headers:** Extracts the first row as column headers for reference

3. **Implements WHERE functionality:** The where method takes a column name and criteria, finds the index of the column in the headers, then iterates through all records to find matches

4. **Returns formatted results:** Joins matching records back into CSV string format and returns them as an array

## Installation
This is a Ruby solution. To use it:

1. Ensure you have Ruby installed on your system

2. Save the code in a file named my_select_query.rb 0r clon the project:

```bash
git clone git@git.us.qwasar.io:my_select_query_194689_9ucy25/my_select_query.git
```

3. No additional dependencies or installation steps required
## Usage

1. Add the following code bellow the class definition:

```ruby
# Usage (as they expect)
query = MySelectQuery.new("name,year_start,year_end,position,height,weight,birth_date,college\nAlaa Abdelnaby,1991,1995,F-C,6-10,240,'June 24, 1968',Duke University\nZaid Abdul-Aziz,1969,1978,C-F,6-9,235,'April 7, 1946',Iowa State University\nKareem Abdul-Jabbar,1970,1989,C,7-2,225,'April 16, 1947','University of California, Los Angeles
Mahmoud Abdul-Rauf,1991,2001,G,6-1,162,'March 9, 1969',Louisiana State University\n")
results = query.where("name", "Mahmoud Abdul-Rauf")
puts results.inspect
```
2. run the ruby script:

```bash
&> ruby ex00/my_select_query.rb
# Result will be:
$> ["Mahmoud Abdul-Rauf,1991,2001,G,6-1,162,'March 9, 1969',Louisiana State University"]
```

### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
