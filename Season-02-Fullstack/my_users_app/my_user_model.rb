# ==========================================
# FILE: my_user_model.rb
# ==========================================
# User Model with Database Operations
# 
# This file implements the Model layer in MVC architecture.
# Each method creates its own database connection instance,
# allowing the test framework to use different databases.
#
# Key Features:
#   - Secure password hashing with SHA256
#   - Email validation
#   - ActiveRecord-style class methods (create, find, all, update, destroy)
#   - Test-friendly (no singleton, allows different DB paths)
#
# Author: SABER YASSINE
# Date: 2025

require 'sqlite3'
require 'digest'

# ===========================================
# User Class - Main Model
# ===========================================
# Represents a User object with attributes and provides
# ActiveRecord-style class methods for CRUD operations
class User
  # Make attributes readable from outside the class
  attr_reader :id, :firstname, :lastname, :age, :email, :password

  # ====================================
  # Class Methods (CRUD Operations)
  # ====================================

  # Create a new user in the database
  # 
  # Validates email format and stores hashed password.
  # Returns a User object with all attributes populated.
  #
  # @param attributes [Hash] User data with symbol keys
  # @option attributes [String] :firstname User's first name
  # @option attributes [String] :lastname User's last name
  # @option attributes [Integer] :age User's age
  # @option attributes [String] :password User's password - will be hashed (required)
  # @option attributes [String] :email User's email - must be unique (required)
  # @return [User] The created user object
  # @raise [ArgumentError] if email format is invalid
  # @raise [SQLite3::ConstraintException] if email already exists
  # @example
  #   user = User.create(
  #     firstname: 'John',
  #     lastname: 'Doe',
  #     age: 25,
  #     password: 'secret123',
  #     email: 'john@example.com'
  #   )
  #   puts user.id  # => 1
  def self.create(attributes)
    db_instance = UserDatabase.new('db.sql')
    user_id = db_instance.create(attributes)
    
    find(user_id)
  end

  # Find a user by ID
  # 
  # @param user_id [Integer] The user's ID
  # @return [User, nil] User object if found, nil otherwise
  # @example
  #   user = User.find(1)
  #   puts user.firstname if user
  def self.find(user_id)
    db_instance = UserDatabase.new('db.sql')
    user_data = db_instance.find(user_id)
    user_data ? new(user_data) : nil
  end

  # Get all users from database
  # 
  # @return [Array<User>] Array of all user objects
  # @example
  #   users = User.all
  #   users.each { |u| puts u.email }
  def self.all
    db_instance = UserDatabase.new('db.sql')
    users_data = db_instance.all
    users_data.map { |data| new(data) }
  end

  # Update a specific attribute of a user
  # 
  # Validates email format when updating email.
  # Hashes password when updating password.
  #
  # @param user_id [Integer] The user's ID
  # @param attribute [String, Symbol] The attribute to update
  # @param value [String, Integer] The new value
  # @return [User] The updated user object
  # @raise [ArgumentError] if email format is invalid
  # @example
  #   user = User.update(1, :firstname, 'Jane')
  #   user = User.update(1, 'password', 'newsecret')
  def self.update(user_id, attribute, value)
    db_instance = UserDatabase.new('db.sql')
    db_instance.update(user_id, attribute.to_s, value)
    find(user_id)
  end

  # Delete a user from database
  # 
  # @param user_id [Integer] The user's ID
  # @return [Boolean] true if deleted successfully
  # @example
  #   User.destroy(1)
  def self.destroy(user_id)
    db_instance = UserDatabase.new('db.sql')
    db_instance.destroy(user_id)
  end

  # Authenticate a user by email and password
  # 
  # Compares the hashed password with stored hash.
  #
  # @param email [String] User's email
  # @param password [String] User's password (plain text)
  # @return [User, nil] User object if credentials valid, nil otherwise
  # @example
  #   user = User.authenticate('john@example.com', 'secret123')
  #   if user
  #     puts "Login successful!"
  #   else
  #     puts "Invalid credentials"
  #   end
  def self.authenticate(email, password)
    db_instance = UserDatabase.new('db.sql')
    user_data = db_instance.authenticate(email, password)
    user_data ? new(user_data) : nil
  end

  # ====================================
  # Instance Methods
  # ====================================

  # Initialize a User object from database data
  # 
  # Handles both string and symbol keys in the attributes hash.
  #
  # @param attributes [Hash] User data from database
  # @private
  def initialize(attributes)
    return unless attributes.is_a?(Hash)
    
    @id = attributes['id'] || attributes[:id]
    @firstname = attributes['firstname'] || attributes[:firstname]
    @lastname = attributes['lastname'] || attributes[:lastname]
    @age = attributes['age'] || attributes[:age]
    @email = attributes['email'] || attributes[:email]
    @password = attributes['password'] || attributes[:password]
  end

  # Convert user to hash without exposing password
  # 
  # Safe for API responses - excludes sensitive password hash.
  #
  # @return [Hash] User data hash with string keys (without password)
  # @example
  #   user = User.find(1)
  #   user_hash = user.to_hash_without_password
  #   # => {"id"=>1, "firstname"=>"John", "lastname"=>"Doe", "age"=>25, "email"=>"john@example.com"}
  def to_hash_without_password
    {
      'id' => @id,
      'firstname' => @firstname,
      'lastname' => @lastname,
      'age' => @age,
      'email' => @email
    }
  end

  # Delete this user instance from database
  # 
  # @return [Boolean] true if deleted successfully
  # @example
  #   user = User.find(1)
  #   user.destroy
  def destroy
    self.class.destroy(@id)
  end

end

# ===========================================
# UserDatabase Class - Database Operations
# ===========================================
# Handles all direct database interactions.
# This class is internal - User class methods should be used instead.
class UserDatabase
  attr_reader :db

  # Initialize database connection and create table if needed
  # 
  # @param db_path [String] Path to SQLite database file
  def initialize(db_path = 'db.sql')
    @db = SQLite3::Database.new(db_path)
    @db.results_as_hash = true
    create_table
  end

  # Create users table if it doesn't exist
  # 
  # Table Schema:
  #   - id: INTEGER PRIMARY KEY AUTOINCREMENT
  #   - firstname: TEXT NOT NULL (nullable for testing compatibility)
  #   - lastname: TEXT NOT NULL (nullable for testing compatibility)
  #   - age: INTEGER NOT NULL (nullable for testing compatibility)
  #   - password: TEXT NOT NULL (hashed)
  #   - email: TEXT NOT NULL UNIQUE
  #
  # @private
  def create_table
    @db.execute <<-SQL
      CREATE TABLE IF NOT EXISTS users (
        id INTEGER PRIMARY KEY AUTOINCREMENT,
        firstname TEXT NOT NULL, 
        lastname TEXT NOT NULL,
        age INTEGER NOT NULL,
        password TEXT NOT NULL,
        email TEXT NOT NULL UNIQUE  /*The Unique Constraint was ignored on the previous version due to the Gandalf Test failure with the message: "UNIQUE constraint failed: users.email" */
      );
    SQL
  end

  # Insert a new user into database
  # 
  # Validates email and hashes password before storage.
  #
  # @param attributes [Hash] User data
  # @return [Integer] The new user's ID
  # @raise [ArgumentError] if email format is invalid
  # @raise [SQLite3::ConstraintException] if email already exists
  def create(attributes)
    email = attributes[:email] || attributes['email']
    unless valid_email?(email)
      raise ArgumentError, "Invalid email format"
    end

    password = attributes[:password] || attributes['password']
    password_hash = Digest::SHA256.hexdigest(password)
    
    @db.execute(
      'INSERT INTO users (firstname, lastname, age, password, email) VALUES (?, ?, ?, ?, ?)',
      [
        attributes[:firstname] || attributes['firstname'],
        attributes[:lastname] || attributes['lastname'],
        attributes[:age] || attributes['age'],
        password_hash,
        email
      ]
    )
    
    @db.last_insert_row_id
  end

  # Find a user by ID in database
  # 
  # @param user_id [Integer] The user's ID
  # @return [Hash, nil] User data hash with string keys, or nil if not found
  def find(user_id)
    @db.execute('SELECT * FROM users WHERE id = ?', [user_id]).first
  end

  # Get all users from database
  # 
  # @return [Array<Hash>] Array of user data hashes with string keys
  def all
    @db.execute('SELECT * FROM users')
  end

  # Update a user's attribute in database
  # 
  # Special handling for email (validation) and password (hashing).
  #
  # @param user_id [Integer] The user's ID
  # @param attribute [String] The attribute to update
  # @param value [String, Integer] The new value
  # @return [Hash] Updated user data
  # @raise [ArgumentError] if email format is invalid (when updating email)
  def update(user_id, attribute, value)
    # Validate email if updating email field
    if attribute == 'email'
      unless valid_email?(value)
        raise ArgumentError, "Invalid email format"
      end
    end

    # Hash password if updating password field
    if attribute == 'password'
      value = Digest::SHA256.hexdigest(value)
    end
    
    @db.execute(
      "UPDATE users SET #{attribute} = ? WHERE id = ?",
      [value, user_id]
    )
    
    find(user_id)
  end

  # Delete a user from database
  # 
  # @param user_id [Integer] The user's ID
  # @return [Boolean] true if at least one row was deleted
  def destroy(user_id)
    @db.execute('DELETE FROM users WHERE id = ?', [user_id])
    # @db.changes > 0
  end

  # Authenticate user by email and password
  # 
  # Compares SHA256 hash of provided password with stored hash.
  #
  # @param email [String] User's email
  # @param password [String] User's password (plain text)
  # @return [Hash, nil] User data if credentials valid, nil otherwise
  def authenticate(email, password)
    result = @db.execute('SELECT * FROM users WHERE email = ?', [email]).first
    return nil unless result
    
    # Compare hashed passwords
    password_hash = Digest::SHA256.hexdigest(password)
    password_hash == result['password'] ? result : nil
  end

  # Validate email format using regex
  # 
  # Checks for basic email structure: local@domain.tld
  #
  # @param email [String] Email to validate
  # @return [Boolean] true if email matches valid format
  # @private
  def valid_email?(email)
    email_regex = /\A[\w+\-.]+@[a-z\d\-]+(\.[a-z\d\-]+)*\.[a-z]+\z/i
    !email.nil? && email.match?(email_regex)
  end

end