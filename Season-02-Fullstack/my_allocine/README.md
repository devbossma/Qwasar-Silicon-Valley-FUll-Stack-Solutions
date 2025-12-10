# Welcome to My Allocine
***

## Task
The challenge was to build a comprehensive movie database query system using SQLite. 
The project involved writing complex SQL queries to extract meaningful information from a relational database containing movies, actors, directors, genres, and reviews. 
The main challenges included understanding complex table relationships, writing multi-table JOIN queries, 
handling date ranges, and ensuring query results matched specific expected outputs.

## Description

### **I solved this problem by:**
* Analyzing the database schema to understand table relationships and foreign key constraints

* Writing optimized SQL queries using JOIN operations to connect related data across multiple tables

* Implementing subqueries and NOT IN clauses for complex filtering conditions

* Handling date-based queries using SQLite's strftime function for accurate year extraction

* Testing queries thoroughly to ensure they matched the expected output formats

### **Key technical achievements:**

* Successfully implemented 3+ table JOINs for complex relationships

* Solved date range filtering challenges by identifying the correct date field (`mov_dt_rel` vs `mov_year`)

* Created queries that handle many-to-many relationships through junction tables

* Ensured proper column ordering and formatting to match test requirements



## Installation

```bash
# Clone the repository
$> git clone git@git.us.qwasar.io:my_allocine_194889_yskyq8/my_allocine.git

# Navigate to the project directory
$> cd ex00/my_allocine

# The project uses SQLite3 database
sqlite3 database.db

# To run the queries, execute the SQL commands in the sqlite3 prompt
```

## Usage

1. Get the database `movies.db`

```bash
$> wget https://storage.googleapis.com/qwasar-public/track-claris/movies.db
```

2. Connect to the database with Sqlite:

```bash
$> sqlite3 movies.db
```

3. Type in the command line to perform sql queries:

```bash
SQLite version 3.45.1 2024-01-30 16:01:20
Enter ".help" for usage hints.

# pick the Queries from the my_allocine.rb and past into sqlite prompt
sqlite> SELECT * FROM actors; #< -- dont forget the ';'>
101|James|Stewart|M
102|Deborah|Kerr| F
103|Peter|OToole|M
104|Robert|De Niro|M
105|F.Murray|Abraham|M
106|Harrison|Ford|M
107|Nicole|Kidman|F
108|Stephen|Baldwin M|
109|Jack|Nicholson|M
110|Mark|Wahlberg|M
111|Woody|Allen|M
112|Claire|Danes|F
113|Tim|Robbins|M
114|Kevin|Spacey|M
115|Kate|Winslet|F
116|Robin|Williams|M
117|Jon|Voight|M
118|Ewan|McGregor|M
119|Christian|Bale|M
120|Maggie|Gyllenhaal|F
121|Dev|Patel|M
122|Sigourney|Weaver|F
123|David|Aston|M
124|Ali|Astin|F
sqlite>
```

4. exit with: Ctrl + D

### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
