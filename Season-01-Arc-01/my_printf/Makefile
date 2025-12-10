# Variables
TARGET = my_printf
SRC = my_printf.c
OBJ = $(SRC:.c=.o)
#HEADER = my_mastermind.h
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
