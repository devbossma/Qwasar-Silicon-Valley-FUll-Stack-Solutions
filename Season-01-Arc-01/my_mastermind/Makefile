# Variables
TARGET = my_mastermind
SRC = my_mastermind.c readline.c randcode.c is_valid_guess.c feedback.c parse_command_line.c display_welcome_message.c  play_game.c
OBJ = $(SRC:.c=.o)
HEADER = my_mastermind.h
CFLAGS = -Wall -Wextra -Werror
CC = gcc

# Default rule
all: $(TARGET)

# Link object files to create executable
$(TARGET): $(OBJ)
	${CC} $(CFLAGS) -o $(TARGET) $(OBJ)

# Compile source files to object files
$(OBJ): $(SRC)
	${CC} $(CFLAGS) -c $(SRC)

# Remove object files
clean:
	rm -f *.o

# Remove object files and executable
fclean: clean
	rm -f $(TARGET)

# Rebuild everything
re: fclean all