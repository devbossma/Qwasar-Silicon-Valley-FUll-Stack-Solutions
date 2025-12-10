require "csv"
# The Query Builder class for MySqlite.
# It implements the Builder Pattern to construct SQL-like requests method by method,
# and executes them against CSV files using the {MyCSV} helper class.
#
# @authors Saber Yassine (Developper) 
# @authors Mohamed lamine El aoud (Contributor) 
# @version 0.1
class MySqliteRequest
    # @!attribute [r] file_path
    #   @return [String] path to the CSV file
    # @!attribute [r] from_table
    #   @return [String] table name without .csv extension
    # @!attribute [r] select_columns
    #   @return [String, Array<String>] columns to select
    # @!attribute [r] where_conditions
    #   @return [Hash, nil] WHERE condition with :column and :value keys
    # @!attribute [r] join_info
    #   @return [Hash, nil] JOIN information with :column_a, :table_b, :column_b keys
    # @!attribute [r] order_config
    #   @return [Hash, nil] ORDER BY configuration with :direction and :column keys
    # @!attribute [r] operation_type
    #   @return [Symbol] operation type (:select, :insert, :update, :delete)
    # @!attribute [r] insert_data
    #   @return [Hash, nil] data for INSERT operation
    # @!attribute [r] update_data
    #   @return [Hash, nil] data for UPDATE operation
    # @!attribute [r] result
    #   @return [Array] query results (populated after run())

    attr_reader :file_path, :from_table, :select_columns, :where_conditions,
        :join_info, :order_config, :operation_type, :insert_data,
        :update_data, :result

    # Initializes a new request instance.
    #
    # @param table_name [String, nil] Optional table name to start the request
    def initialize(table_name = nil)
        @file_path = nil
        @from_table = nil
        @select_columns = "*"
        @where_conditions = nil
        @join_info = nil
        @order_config = nil
        @operation_type = :select
        @insert_data = nil
        @update_data = nil
        @result = []
    
        # If table name provided in constructor, set it up
        from(table_name) if table_name
    end

    
    # Sets the table (CSV file) to query from.
    # Adds .csv extension if missing and validates file existence.
    #
    # @param table_name [String] The name of the table/file
    # @return [self] Returns self for method chaining
    # @raise [IOError] If the file does not exist
    def from(table_name)
        return self if table_name.nil? || table_name.empty?

        # Add .csv extension if not present
        @file_path = table_name.end_with?(".csv") ? table_name : "#{table_name}.csv"
        @from_table = table_name.gsub(".csv", "")

        # Validate whether the file exists earlier.
        unless File.exist?(@file_path)
            raise IOError, "Table '#{@from_table}' does not exist"
        end


        self  # Return self for chaining
    end

    # Sets the columns to select.
    #
    # @param columns [String, Array<String>] Single column name, array of names, or '*'
    # @return [self]
    def select(columns)
        @select_columns = columns
        self
    end

    # Sets a WHERE condition (Equality only).
    #
    # @param column_name [String] The column to filter by
    # @param value [String, Integer] The value to match
    # @return [self]
    # @raise [ArgumentError] If column_name is empty or value is niln
    def where(column_name, value)
        
        # Validate that column_name is provided and not empty
        if column_name.nil? || column_name.to_s.strip.empty?
          raise ArgumentError, "Column name cannot be empty"
        end
    
        # Validate that value is provided.
        if value.nil?
          raise ArgumentError, "Value cannot be nil for WHERE clause"
        end
    
        @where_conditions = {column: column_name, value: value}
        self
    end

    # Sets the sorting order.
    #
    # @param order [Symbol] :asc or :desc
    # @param column_name [String] The column to sort by
    # @return [self
    def order(order, column_name)
        @order_config = {
            direction: order, #:asc or :desc
            column: column_name
        }
        self
    end

    # Configures an INNER JOIN with another CSV file.
    #
    # @param column_on_db_a [String] Column from the primary table
    # @param filename_db_b [String] The filename of the table to join
    # @param column_on_db_b [String] Column from the second table
    # @return [self]
    def join(column_on_db_a, filename_db_b, column_on_db_b)
        @join_info = {
            column_a: column_on_db_a,
            table_b: filename_db_b,
            column_b: column_on_db_b
          }
        self
    end

    # Prepares an INSERT operation.
    #
    # @param table_name [String] The target table
    # @return [self]
    def insert(table_name)

        @operation_type = :insert
        from(table_name)

        # Validate file exists (double check)
        unless @file_path && File.exist?(@file_path)
        raise IOError, "Table '#{table_name}' does not exist"
        end
    
        self
    end

    # Sets the data for INSERT.
    #
    # @param data [Hash] Key-value pairs of column_name => value
    # @return [self]
    def values(data)
        @insert_data = data
        self
    end

    # Prepares an UPDATE operation.
    #
    # @param table_name [String] The target table
    # @return [self]
    def update(table_name)
        @operation_type = :update
        from(table_name)  
        self
    end

    # Sets the data for UPDATE.
    #
    # @param data [Hash] Key-value pairs of columns to update
    # @return [self]
    def set(data)
        @update_data = data
        self
    end

    # Prepares a DELETE operation.
    #
    # @return [self]
    def delete
        @operation_type = :delete
        self
    end

    # Executes the constructed request.
    #
    # @return [Array<Hash>] The result of the query.
    #   For SELECT: Returns rows.
    #   For INSERT/UPDATE/DELETE: Returns a status hash (e.g., { "updated_rows" => 5 }).
    # @raise [StandardError] If the operation type is unknown or request is invalid.
    def run
        return nil unless valid_request?

        case @operation_type
        when :select
            execute_select
        when :insert
            execute_insert
        when :update
            execute_update
        when :delete
            execute_delete
        else
            raise StandardError.new("Unknown Query")
        end
    end

    private

    # Validate that we have minimum requirements
    def valid_request?
      case @operation_type
      when :select
        !@file_path.nil? && File.exist?(@file_path)
      when :insert
        !@file_path.nil? && !@insert_data.nil?
      when :update
        !@file_path.nil? && !@update_data.nil?
      when :delete
        !@file_path.nil?
      else
        false
      end
    end

    # Execute SELECT query
    def execute_select
        csv = MyCSV.new(@file_path)
        rows = csv.rows
        current_header = csv.header

        # Apply JOIN first if exist?
        if @join_info
            csv_b = MyCSV.new(normalize_filename(@join_info[:table_b]))
            join_result = csv.join(csv_b, @join_info[:column_a], @join_info[:column_b])
            rows = join_result[:rows]
            current_header = join_result[:header]
        end

        # Apply WHERE filter
        if @where_conditions
            # Need to manually filter since we might have a custom header.
            col_index = current_header.index(@where_conditions[:column])
            unless col_index
              raise ArgumentError, "Column '#{@where_conditions[:column]}' does not exist in table"
            end
            rows = rows.select { |row| row[col_index] == @where_conditions[:value] }
        end

        # Apply ORDER
        if @order_config
            rows = csv.sort_rows(rows, @order_config[:column], @order_config[:direction], current_header)
        end

        # Apply SELECT columns
        rows = csv.select_columns(rows, @select_columns, current_header)

        # Convert to hash format for output
        csv.rows_to_hash(rows, @select_columns, current_header)
    end

    # Normalize File name to include (.csv) extension
    def normalize_filename(file_name)
        file_name.end_with?(".csv") ? file_name : "#{file_name}.csv"
    end

    # Execute INSERT query
    def execute_insert
        csv = MyCSV.new(@file_path)
        new_id = csv.insert(@insert_data)

        # Return confirmation
        [{"id" => new_id, "status" => "inserted"}]
    end

    # Execute UPDATE query
    def execute_update
        csv = MyCSV.new(@file_path)

        # Apply WHERE condition if exists
        column = @where_conditions ? @where_conditions[:column] : nil
        value = @where_conditions ? @where_conditions[:value] : nil

        updated_count = csv.update(@update_data, column, value)

        # Return confirmation
        [{"updated_rows" => updated_count}]
    end

    # Execute DELETE query
    def execute_delete
        csv = MyCSV.new(@file_path)

        # Apply WHERE condition if exists
        column = @where_conditions ? @where_conditions[:column] : nil
        value = @where_conditions ? @where_conditions[:value] : nil

        deleted_count = csv.delete(column, value)

        # Return confirmation
        [{"deleted_rows" => deleted_count}]
    end
end


# Helper class for direct CSV file manipulation.
# Handles reading, writing, filtering, and raw data storage.
class MyCSV
    attr_reader :file_path, :header, :rows
  
    # @param file_path [String] Path to the .csv file
    # @raise [IOError] If file does not exist
    def initialize(file_path)
      @file_path = file_path
      unless File.exist?(@file_path)
        raise IOError, "Table '#{@file_path.gsub(".csv", "")}' does not exist"
      end
      load_data
    end
  
    # Loads CSV content into memory.
    def load_data
      return unless File.exist?(@file_path)
      table = CSV.read(@file_path)
      @header = table[0] || []
      @rows = table[1..] || []
    end
  
    # Filters columns from the dataset.
    #
    # @param rows [Array<Array>] The dataset rows
    # @param columns [String, Array<String>] Columns to keep
    # @param custom_header [Array<String>] Optional header if different from instance header
    # @return [Array<Array>] Rows containing only selected columns
    def select_columns(rows, columns, custom_header = nil)
      return rows if columns == "*" || columns.nil?
      working_header = custom_header || @header
      column_list = columns.is_a?(Array) ? columns : [columns]
  
      column_list.each do |col|
        unless working_header.include?(col)
          raise ArgumentError, "Column '#{col}' does not exist in table"
        end
      end
  
      indices = column_list.map { |col| working_header.index(col) }
      rows.map { |row| indices.map { |idx| row[idx] } }
    end
  
    # Sorts rows based on a column value.
    # Handles mixed types (Integer vs String) intelligently.
    #
    # @param rows [Array<Array>] Dataset to sort
    # @param column_name [String] Column to sort by
    # @param direction [Symbol] :asc or :desc
    # @param custom_header [Array<String>] Optional header
    # @return [Array<Array>] Sorted rows
    def sort_rows(rows, column_name, direction = :asc, custom_header = nil)
      working_header = custom_header || @header
      unless working_header.include?(column_name)
        raise ArgumentError, "Column '#{column_name}' does not exist in table"
      end
  
      col_index = working_header.index(column_name)
      sorted = rows.sort_by do |row|
        value = row[col_index]
        # Custom sorting: Empty strings last, numbers numerically, strings alphabetically
        if value.nil? || value.to_s.strip.empty?
          [1, ""]
        elsif value.to_i.to_s == value
          [0, value.to_i]
        else
          [0, value]
        end
      end
      (direction == :desc) ? sorted.reverse : sorted
    end
  
    # Performs an INNER JOIN between this CSV and another.
    # Handles duplicate column names by appending '_b'.
    #
    # @param other_csv [MyCSV] The other CSV instance
    # @param col_a [String] Join column in this table
    # @param col_b [String] Join column in other table
    # @return [Hash] { rows: Array, header: Array }
    def join(other_csv, col_a, col_b)
      unless column_exists?(col_a)
        raise ArgumentError, "Column '#{col_a}' does not exist in first table"
      end
      unless other_csv.column_exists?(col_b)
        raise ArgumentError, "Column '#{col_b}' does not exist in second table"
      end
  
      col_a_index = @header.index(col_a)
      col_b_index = other_csv.header.index(col_b)
      merged_header = build_merged_header(other_csv.header)
      result_rows = []
  
      @rows.each do |row_a|
        other_csv.rows.each do |row_b|
          if row_a[col_a_index] == row_b[col_b_index]
            result_rows << merge_rows(row_a, row_b, other_csv.header, merged_header)
          end
        end
      end
      {rows: result_rows, header: merged_header}
    end
  
    # Inserts a new row into the CSV.
    #
    # @param data_hash [Hash] Column => Value map
    # @return [Integer] The new generated ID
    # @raise [ArgumentError] If unknown columns are provided
    def insert(data_hash)
      # VALIDATION: Check if all provided columns exist in the table
      data_hash.keys.each do |key|
        unless @header.include?(key.to_s)
          raise ArgumentError, "Column '#{key}' does not exist in table"
        end
      end
  
      new_id = generate_next_id
      new_row = @header.map do |col|
        if col == "id"
          new_id.to_s
        else
          data_hash[col] || data_hash[col.to_sym] || ""
        end
      end
  
      @rows << new_row
      save_to_file
      new_id
    end
  
    # Updates rows matching criteria.
    #
    # @param data_hash [Hash] Data to update
    # @param column_name [String, nil] Where column
    # @param value [String, nil] Where value
    # @return [Integer] Count of updated rows
    def update(data_hash, column_name = nil, value = nil)
      data_hash.each do |key, _|
        unless column_exists?(key.to_s)
          raise ArgumentError, "Column '#{key}' does not exist in table"
        end
      end
  
      if column_name && !column_exists?(column_name)
        raise ArgumentError, "Column '#{column_name}' does not exist in table"
      end
  
      updated_count = 0
      col_idx_filter = column_name ? @header.index(column_name) : nil
  
      @rows.each do |row|
        should_update = column_name.nil? || row[col_idx_filter] == value
  
        if should_update
          data_hash.each do |key, new_value|
            col_key = key.to_s
            row[@header.index(col_key)] = new_value
          end
          updated_count += 1
        end
      end
  
      save_to_file if updated_count > 0
      updated_count
    end
  
    # Deletes rows matching criteria.
    #
    # @param column_name [String, nil] Where column
    # @param value [String, nil] Where value
    # @return [Integer] Count of deleted rows
    def delete(column_name = nil, value = nil)
      if column_name && !column_exists?(column_name)
        raise ArgumentError, "Column '#{column_name}' does not exist in table"
      end
  
      original_count = @rows.length
      if column_name.nil?
        @rows = []
      else
        col_index = @header.index(column_name)
        @rows.reject! { |row| row[col_index] == value }
      end
  
      deleted_count = original_count - @rows.length
      save_to_file if deleted_count > 0
      deleted_count
    end
  
    def column_exists?(column_name)
      @header.include?(column_name.to_s)
    end
  
    # Writes the current state of @rows back to the CSV file.
    def save_to_file
      CSV.open(@file_path, "w") do |csv|
        csv << @header
        @rows.each { |row| csv << row }
      end
    end
  
    # Converts array of rows to array of hashes (Result format).
    def rows_to_hash(rows, columns = "*", custom_header = nil)
      return [] if rows.empty?
      working_header = custom_header || @header
  
      if columns == "*"
        rows.map do |row|
          hash = {}
          row.each_with_index do |value, idx|
            hash[working_header[idx]] = value if idx < working_header.length
          end
          hash
        end
      else
        column_list = columns.is_a?(Array) ? columns : [columns]
        rows.map do |row|
          hash = {}
          row.each_with_index do |value, idx|
            hash[column_list[idx]] = value if idx < column_list.length
          end
          hash
        end
      end
    end
  
    # Static method: Reads just the header line of a file.
    # @return [Array<String>] Header columns
    def self.header(file_path)
      return [] unless File.exist?(file_path)
      CSV.open(file_path, &:readline)
    rescue
      []
    end
  
    private
  
    # Auto-increments ID based on max existing ID.
    def generate_next_id
      return 1 if @rows.empty?
      ids = @rows.map { |row| row[0].to_i }
      ids.max + 1
    end
  
    def build_merged_header(header_b)
      merged = @header.dup
      header_b.each do |col|
        merged << (@header.include?(col) ? "#{col}_b" : col)
      end
      merged
    end
  
    def merge_rows(row_a, row_b, header_b, merged_header)
      row_a + row_b
    end
  end
  