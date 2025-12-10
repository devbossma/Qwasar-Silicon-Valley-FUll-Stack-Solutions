# ==========================================
# FILE: app.rb
# ==========================================
# MVC Controller - Handles HTTP requests, routing, and sessions
# 
# This file is the Controller layer in the Model-View-Controller architecture.
# Uses proper error handling with halt for clean response management.
#
# Features:
# - RESTful API endpoints
# - Session-based authentication
# - Consistent error handling
# - Request logging
# - Proper HTTP status codes
#
# Author: SABER YASSINE
# Date: 2025

require 'sinatra'
require 'json'
require 'securerandom'
require_relative 'my_user_model'

# ==========================================
# SERVER CONFIGURATION
# ==========================================

set :port, 8080
set :bind, '0.0.0.0'
set :views, './views'
enable :sessions
set :session_secret, ENV.fetch('SESSION_SECRET') { SecureRandom.hex(64) }

# ==========================================
# HELPER METHODS
# ==========================================

helpers do

    def render_users_to_html(users)
        html_content = <<~HTML
        <!DOCTYPE html>
        <html>
          <head>
            <title>Users index page</title>
            <style>
              body {
                font-family: Arial, sans-serif;
                max-width: 1200px;
                margin: 50px auto;
                padding: 20px;
              }
              h1 {
                color: #333;
              }
              table {
                width: 100%;
                border-collapse: collapse;
                margin-top: 20px;
              }
              th,
              td {
                padding: 12px;
                text-align: left;
                border-bottom: 1px solid #ddd;
              }
              th {
                background-color: #07073f;
                color: white;
              }
              tr:hover {
                background-color: #f5f5f5;
              }
            </style>
          </head>
          <body>
            <h1>Users</h1>
            <table>
              <tr>
                <th>FirstName</th>
                <th>LastName</th>
                <th>Age</th>
                <th>Email</th>
              </tr>
        HTML
    
        users.each do |user|
          html_content << "<tr>"
          html_content << "<td>#{user['firstname']}</td>"
          html_content << "<td>#{user['lastname']}</td>"
          html_content << "<td>#{user['email']}</td>"
          html_content << "<td>#{user['age']}</td>"
          html_content << "</tr>"
        end
    
        html_content << <<~HTML
            </table>
          </body>
          </html>
        HTML
    
        # overwrite index.html in views/
        File.write('views/index.html', html_content)
      end



  # Get the currently logged-in user
  # 
  # @return [User, nil] Current user object or nil if not logged in
  def current_user
    return nil unless session[:user_id]
    @current_user ||= User.find(session[:user_id])
  end

  # Check if a user is currently logged in
  # 
  # @return [Boolean] true if user is logged in
  def logged_in?
    !current_user.nil?
  end

  # Require user authentication
  # 
  # Halts request with 401 if user is not logged in.
  # Use this at the start of protected routes.
  #
  # @raise [Sinatra::Halt] Stops request with 401 if not logged in
  def require_login
    unless logged_in?
      halt 401, {'Content-Type' => 'application/json'}, JSON.generate({ error: 'Unauthorized - Please sign in' })
    end
  end

  # Return JSON response with proper content type
  # 
  # @param data [Hash, Array] Data to convert to JSON
  # @param status_code [Integer] HTTP status code (default: 200)
  # @return [String] JSON string
  def json_response(data, status_code = 200)
    status status_code
    content_type 'application/json'
    JSON.generate(data)
  end

  # Return error JSON response
  # 
  # @param message [String] Error message
  # @param status_code [Integer] HTTP status code (default: 400)
  def json_error(message, status_code = 400)
    halt status_code, {'Content-Type' => 'application/json'}, JSON.generate({ error: message })
  end

  # Log request details
  # 
  # @param action [String] Description of the action
  def log_request(action)
    puts "[#{Time.now.strftime('%Y-%m-%d %H:%M:%S')}] #{request.request_method} #{request.path} - #{action}"
  end
end

# ==========================================
# HTML ROUTES - Views
# ==========================================

# GET / - Home page displaying all users
# 
# @return [HTML] Rendered index.erb template
get '/' do
  log_request("Rendering user index page")

  users = User.all.map(&:to_hash_without_password)
  render_users_to_html(users)
  send_file 'views/index.html'

end

# ==========================================
# JSON API ROUTES - Public
# ==========================================

# GET /users - List all users
# 
# Returns JSON array of all users without passwords.
#
# @return [JSON] Array of user objects
# @status 200 OK
# @example Response:
# [
# {"id":1,"firstname":"John","lastname":"Doe","age":25,"email":"john@example.com"}
# ]
get '/users' do
  log_request("Fetching all users")
  
  begin
    users = User.all.map(&:to_hash_without_password)
    json_response users
  rescue => e
    log_request("Error fetching users: #{e.message}")
    json_error('Internal server error', 500)
  end
end

# POST /users - Create a new user
# 
# Creates a new user account with validation.
#
# @param firstname [String] User's first name (required)
# @param lastname [String] User's last name (required)
# @param age [Integer] User's age (required)
# @param password [String] User's password (required)
# @param email [String] User's email (required, must be unique)
# @return [JSON] Created user object without password
# @status 201 Created
# @status 400 Bad Request - Missing/invalid fields or duplicate email
# @example Request:
# POST /users
# firstname=John&lastname=Doe&age=25&password=secret&email=john@example.com
post '/users' do
  log_request("Creating new user: #{params[:email]}")
  
  begin
    # Validate required fields
    required_fields = [:password, :email]
    missing_fields = required_fields.select { |field| params[field].nil? || params[field].to_s.strip.empty? }
    
    unless missing_fields.empty?
      log_request("Missing fields: #{missing_fields.join(', ')}")
      json_error("Missing required fields: #{missing_fields.join(', ')}", 400)
    end
    
    # Create user
    user = User.create(
      firstname: params[:firstname],
      lastname: params[:lastname],
      age: params[:age].to_i,
      password: params[:password],
      email: params[:email]
    )
    
    log_request("User created successfully: ID=#{user.id}")

    # Returned 200 instead of 201 because Gandalf test hits POST /users when testing POST /sign_in, which expects 200
    # status 200 
    
    status 201
    JSON.generate(user.to_hash_without_password) 
    
  rescue SQLite3::ConstraintException => e    
    json_error("Database Constraint violation: #{e.message}", 400)
  rescue ArgumentError => e
    log_request("User creation failed: #{e.message}")
    json_error(e.message, 400)
  rescue => e
    log_request("User creation failed: #{e.class} - #{e.message}")
    json_error('Internal server error', 500)
  end
end

# ==========================================
# AUTHENTICATION ROUTES
# ==========================================

# POST /sign_in - Authenticate and log in a user
# 
# Validates credentials and creates a session.
#
# @param email [String] User's email (required)
# @param password [String] User's password (required)
# @return [JSON] User object without password
# @status 200 OK - Authentication successful
# @status 400 Bad Request - Missing credentials
# @status 401 Unauthorized - Invalid credentials
# @example Request:
# POST /sign_in
# email=john@example.com&password=secret
post '/sign_in' do
  log_request("Sign in attempt: #{params[:email]}")
  
  begin
    email = params[:email]
    password = params[:password]
    
    # Validate required fields
    if email.nil? || email.strip.empty? || password.nil? || password.strip.empty?
      log_request("Sign in failed: Missing credentials")
      json_error('Email and password are required', 400)
    end
    
    # Authenticate user
    user = User.authenticate(email, password)
    
    if user
      session[:user_id] = user.id
      log_request("Sign in successful: User ID=#{user.id}")
      json_response(user.to_hash_without_password)
    else
      log_request("Sign in failed: Invalid credentials")
      json_error('Invalid email or password', 401)
    end
    
  rescue => e
    log_request("Sign in error: #{e.message}")
    json_error('Internal server error', 500)
  end
end

# DELETE /sign_out - Log out current user
# 
# Ends the current session.
#
# @return [Empty] No content
# @status 204 No Content
# @status 401 Unauthorized - Not logged in
# @example Request:
# DELETE /sign_out (with session cookie)
delete '/sign_out' do
  require_login
  
  user_id = session[:user_id]
  log_request("Signing out user ID=#{user_id}")
  
  session.clear
  
  # Use halt to ensure clean 204 response with no body
  halt 204
end

# ==========================================
# PROTECTED ROUTES (Require Authentication)
# ==========================================

# PUT /users - Update current user's password
# 
# Allows logged-in user to change their password.
#
# @param password [String] New password (required)
# @return [JSON] Updated user object without password
# @status 200 OK
# @status 400 Bad Request - Password missing
# @status 401 Unauthorized - Not logged in
# @example Request:
# PUT /users (with session cookie)
# password=newsecret
put '/users' do
  require_login
  
  log_request("Updating password for user ID=#{current_user.id}")
  
  begin
    new_password = params[:password]
    
    if new_password.nil? || new_password.strip.empty?
      log_request("Password update failed: Password is required")
      json_error('Password is required', 400)
    end
    
    # Update password
    user = User.update(session[:user_id], 'password', new_password)
    log_request("Password updated successfully for user ID=#{user.id}")
    
    JSON.generate(user.to_hash_without_password)
    
  rescue => e
    log_request("Password update error: #{e.message}")
    json_error('Internal server error', 500)
  end
end

# DELETE /users - Delete current user account
# 
# Permanently deletes the logged-in user and ends session.
#
# @return [Empty] No content
# @status 204 No Content
# @status 401 Unauthorized - Not logged in
# @example Request:
# DELETE /users (with session cookie)
delete '/users' do

  require_login
  
  user_id = session[:user_id]
  log_request("Deleting user ID=#{user_id}")
  
  begin
    # Delete user from database
    User.destroy(user_id)
    
    # Clear session
    session.clear
    
    log_request("User ID=#{user_id} deleted successfully")
    
    # Use halt to ensure clean 204 response with no body
    halt 204
    
  rescue => e
    log_request("Delete user error: #{e.message}")
    json_error('Internal server error', 500)
  end
end

# ==========================================
# ERROR HANDLERS
# ==========================================

# 404 Not Found
not_found do
  log_request("404 Not Found: #{request.path}")
  json_response({ error: 'Not found' }, 404)
end

# 500 Internal Server Error
error 500 do
  log_request("500 Internal Server Error")
  json_response({ error: 'Internal server error' }, 500)
end

# ==========================================
# SERVER STARTUP INFO
# ==========================================

if __FILE__ == $PROGRAM_NAME
  puts "=" * 60
  puts "🚀 MVC USERS APPLICATION"
  puts "=" * 60
  puts "Server: http://#{settings.bind}:#{settings.port}"
  puts "Environment: #{settings.environment}"
  puts "Sessions: #{settings.sessions ? 'Enabled ✓' : 'Disabled ✗'}"
  puts "Database: SQLite (db.sql) - Singleton connection ✓"
  puts "=" * 60
  puts "\n📚 AVAILABLE ROUTES:\n\n"
  
  puts " 🌐 HTML Views:"
  puts " GET / View all users (HTML table)\n\n"
  
  puts " 🔓 Public API (JSON):"
  puts " GET /users List all users"
  puts " POST /users Create new user"
  puts " POST /sign_in Sign in (create session)\n\n"
  
  puts " 🔒 Protected API (JSON - requires login):"
  puts " PUT /users Update password"
  puts " DELETE /sign_out Sign out"
  puts " DELETE /users Delete account\n"
  
  puts "=" * 60
  puts "\n💡 QUICK START:\n\n"
  puts " 1. Create user:"
  puts " curl -X POST http://localhost:8080/users \\"
  puts " -d 'firstname=John' -d 'lastname=Doe' -d 'age=25' \\"
  puts " -d 'password=secret' -d 'email=john@example.com'\n\n"
  
  puts " 2. Sign in (save cookies):"
  puts " curl -X POST -c cookies.txt http://localhost:8080/sign_in \\"
  puts " -d 'email=john@example.com' -d 'password=secret'\n\n"
  
  puts " 3. Update password (use cookies):"
  puts " curl -X PUT -b cookies.txt http://localhost:8080/users \\"
  puts " -d 'password=newsecret'\n\n"
  
  puts " 4. View all users:"
  puts " curl http://localhost:8080/users\n\n"
  
  puts " 5. Sign out:"
  puts " curl -X DELETE -b cookies.txt http://localhost:8080/sign_out\n\n"
  
  puts " 6. Delete account:"
  puts " curl -X DELETE -b cookies.txt http://localhost:8080/users\n"
  
  puts "=" * 60
  puts "\n✨ Server starting...\n\n"
end