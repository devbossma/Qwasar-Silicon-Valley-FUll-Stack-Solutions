require_relative "my_sqlite_request"

# Tset MySqliteRequest Style 1 (SELECT & WHERE)

# MySqliteRequest.new("nba_players").select("*").where("birth_state", "New York").run #output =>[{nil=>"746", "Player"=>"Zaid Abdul-Aziz", "height"=>"206", "weight"=>"106", "collage"=>"Iowa State University", "born"=>"1946", "birth_city"=>"Brooklyn", "birth_state"=>"New York"}, ...
# MySqliteRequest.new("nba_players").select("Player").where("birth_state", "New York").run #output => [{"Player"=>"Zaid Abdul-Aziz"}, {"Player"=>"Kareem Abdul-Jabbar*"}, ...
# MySqliteRequest.new("nba_players").select(["Player", "birth_state"]).where("birth_state", "New York").run # [{"Player"=>"Mike Tobey", "birth_state"=>"New York"}, {"Player"=>"Isaiah Whitehead", "birth_state"=>"New York"}, ...



# Tset MySqliteRequest Style 2 (SELECT & WHERE)

# request =  MySqliteRequest.new
# request.from("nba_players")
# request.select("Player")
# request.where("birth_state", "New York")
# request.run


# Tset MySqliteRequest (Order Method)

#INPUT
# MySqliteRequest.new("nba_players").select(["Player", "height"]).order(:asc, "height").run

#OUTPUT
# [{"Player"=>"Muggsy Bogues", "height"=>"160"}, ... {"Player"=>"Gheorghe Muresan", "height"=>"231"}, {"Player"=>"nan", "height"=>nil}]

#INPUT
# MySqliteRequest.new("nba_players").select(["Player", "height"]).order(:desc, "height").run

#OUTPUT
# [{"Player"=>"nan", "height"=>nil}, {"Player"=>"Gheorghe Muresan", "height"=>"231"}, ... {"Player"=>"Muggsy Bogues", "height"=>"160"}]