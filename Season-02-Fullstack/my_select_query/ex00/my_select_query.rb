class MySelectQuery

    attr_accessor :record
    
    def initialize(csv_content)
      @record = []
      @csv_content = csv_content
      @data = my_csv_parser(@csv_content, ",")
      @head = @data[0]
    end
    
    def where(column_name, criteria)
      @data.each_with_index do |record, index|
        next if index == 0
          if record[@head.index(column_name)] == criteria
            res = record.join(",")
            @record.push(res)
          end
      end
      return @record      
    end
    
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
        lines = param_1.split("\n")
        lines.each do |line|
            temp = line.split(param_2)
            result.push(temp)
        end
        return result
    end
  end

  