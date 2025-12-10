# Welcome to My Printf
***

## Task
The challenge is to implement a custom version of the C standard library's printf function from scratch that conforms to strict requirements.
The implementation must handle variadic arguments, support multiple format specifiers (d, o, u, x, c, s, p), 
use only authorized functions (write, malloc, free, va_* functions), compile with strict flags (-Wall -Wextra -Werror), 
and avoid global/static variables.

The solution must produce output identical to the standard printf for the supported specifiers.

## Description
The solution implements a fully functional printf replacement using a pure stack-based approach with recursive algorithms for all number conversions.

* The core my_printf function handles variadic argument parsing and format string interpretation according to the POSIX printf specification.

* Output is handled exclusively using the authorized write() system call for all character output.

* Number conversion implements recursive algorithms for different bases (decimal, octal, hexadecimal) without any dynamic memory allocation.

* The entire implementation is stack-based, using recursion for digit processing instead of buffers or arrays.

### Function Descriptions:

1. **my_printf()** - Main Variadic Function

* **Purpose:** Core function that processes format strings and variadic arguments according to printf specification.

* **How it works:**

    * - Uses va_list, va_start, va_arg, and va_end for standard-compliant variadic handling

    * - Scans format string character by character, copying ordinary characters directly to output

    * - Detects % characters and processes subsequent conversion specifiers

    * - For each specifier, fetches appropriate argument type and dispatches to formatting functions

    * - Maintains accurate count of characters written for return value

    * - Handles edge cases like null pointers and empty strings according to standard behavior

* **Why it's needed:** Serves as the entry point and central dispatcher, implementing the standard printf interface.

2. **ft_putchar()** - Character Output

* **Purpose:** Outputs single characters using the authorized write() system call.

* **How it works:**

    * - Calls write(1, &c, 1) to output exactly one character to stdout

    * - Returns 1 to maintain accurate character count

    * - Provides the fundamental output mechanism for all other functions

* **Why it's needed:** Required by project constraints to use system calls instead of stdio functions.

3. **ft_putstr()** - String Output with Null Safety

* **Purpose:** Outputs null-terminated strings with proper handling of null pointers.

* **How it works:**

    * - Checks if input pointer is NULL and substitutes the string "(null)" as per standard printf behavior

    * - Iterates through each character of the string, calling ft_putchar for output

    * - Returns total count of characters written, including the "(null)" substitution

    * - Handles empty strings by returning 0 characters written

* **Why it's needed:** Implements the %s specifier with standard-compliant null pointer handling.

4. **print_int()** - Signed Decimal Conversion

* **Purpose:** Converts signed integers to decimal string representation using pure recursion.

* **How it works:**

    * - Handles negative numbers by outputting '-' character and converting to positive

    * - Uses recursive algorithm to process digits from most significant to least

    * - Base case: single-digit numbers output directly via ft_putchar

    * - Recursive case: divides number by 10, processes quotient recursively, then outputs remainder

    * - Converts digits to characters by adding '0' ASCII offset

* **Why it's needed:** Implements %d specifier without using any buffers or dynamic memory.

5. **print_unsigned()** - Unsigned Decimal Conversion

* **Purpose:** Converts unsigned integers to decimal string representation using recursion.

* **How it works:**

    * - Similar recursive algorithm to print_int but without sign handling

    * - Processes the full range of unsigned integers (0 to 4,294,967,295)

    * - Uses base-10 division and modulus operations

    * - Handles the special case of 0 correctly

* **Why it's needed:** Implements %u specifier for unsigned decimal output.

6. **print_octal()** - Octal Base Conversion

* **Purpose:** Converts unsigned integers to octal (base-8) representation using recursion.

* **How it works:**

    * - Uses recursive algorithm with base 8 instead of base 10

    * - Divides number by 8 in each recursive call

    * - Converts remainders (0-7) to character digits by adding '0' ASCII offset

    * - Handles leading zeros correctly (e.g., 8 becomes "10" in octal)

* **Why it's needed:** Implements %o specifier for unsigned octal output.

7. **print_hex()** - Hexadecimal Conversion

* **Purpose:** Converts unsigned integers to uppercase hexadecimal representation using recursion.

* **How it works:**

    * -Uses base-16 recursive algorithm with division and modulus operations

    * -Maintains a digit mapping string "0123456789ABCDEF" for digit conversion

    * -Maps remainders (0-15) to corresponding hexadecimal digits

    * -Processes numbers recursively to avoid any memory allocation

* **Why it's needed:** Implements %x specifier for unsigned hexadecimal output.

8. **print_pointer()** - Memory Address Formatting

* **Purpose:** Converts pointer addresses to standard hexadecimal representation.

* **How it works:**

    * - First outputs the standard "0x" prefix for pointer notation

    * - Converts the pointer value to unsigned long for consistent sizing

    * - Calls helper function print_pointer_hex for the actual hexadecimal conversion

    * - Uses lowercase hexadecimal digits as per standard pointer format

* **Why it's needed:** Implements %p specifier for memory address display.

9. **print_pointer_hex()** - Pointer Hexadecimal Helper

* **Purpose:** Handles the lowercase hexadecimal conversion for pointer addresses using recursion.

* **How it works:**

    * - imilar algorithm to print_hex but uses lowercase digits "0123456789abcdef"

    * - Processes unsigned long values to handle full pointer range

    * - Uses base-16 recursive division algorithm

    * - Ensures all pointer values are properly formatted without buffers

* **Why it's needed:** Separates pointer prefix logic from hex conversion for cleaner code organization.

### Key Design Decisions

#### Why Pure Recursive Algorithms?

* Zero Dynamic Memory: Completely avoids malloc and free calls

* No Static Buffers: Uses stack recursion instead of character arrays

* Memory Compliance: No global or static variables as prohibited

* Arbitrary Precision: Handles numbers of any size limited only by stack depth

* Clean Implementation: Recursive solutions naturally handle digit extraction in correct order

#### Why Stack-Only Approach?
**Project Compliance:** Meets all authorization requirements

**No Memory Leaks:** Impossible with pure stack-based operations

**Performance:** Stack operations are faster than heap allocation

**Simplicity:** Eliminates complex memory management code

### Authorized Functions Used:

**write(2)** - for all output operations

**va_start, va_arg, va_end** - for variadic argument handling

**No malloc, free**, or any other unauthorized functions

### Supported Format Specifiers Compliance

| Specifier | Standard Behavior | Our Implementation |
|-----------|-------------------|-------------------|
| `%d` | Signed decimal integer | `print_int()` with recursive conversion |
| `%o` | Unsigned octal | `print_octal()` with base-8 recursion |
| `%u` | Unsigned decimal | `print_unsigned()` with recursive conversion |
| `%x` | Unsigned hexadecimal | `print_hex()` with uppercase digits |
| `%c` | Character | Direct `ft_putchar()` call |
| `%s` | String | `ft_putstr()` with null pointer protection |
| `%p` | Pointer address | `print_pointer()` with "0x" prefix |
| `%%` | Literal percent | Direct character output |


## Installation

1. clone the reposetory

```bash
    git clone https://git.us.qwasar.io/my_printf_190524_wfj9g_/my_printf.git
```

2. Add `int main(){}` function and compile the project with `make` commands
```c

int main() {
    // Test %u (unsigned)
    my_printf("Unsigned: %u\n", 42);
    my_printf("Max unsigned: %u\n", 4294967295);
    
    // Test %o (octal)
    my_printf("Octal 8: %o\n", 8);     // Output: 10
    my_printf("Octal 64: %o\n", 64);   // Output: 100
    
    // Test %x (hex)
    my_printf("Hex 255: %x\n", 255);   // Output: ff
    my_printf("Hex 16: %x\n", 16);     // Output: 10
    
    // Test %p (pointer)
    int x = 42;
    my_printf("Address: %p\n", &x);    // Output: 0x7ffd...
    
    // Test %% (literal %)
    my_printf("100%% complete\n");      // Output: 100% complete
    
    // Test combination
    my_printf("Dec: %d, Hex: %x, Oct: %o\n", 16, 16, 16);
    
    // Output: Dec: 16, Hex: 10, Oct: 20
    
    return 0;
}
```



## Usage
### 1. Compile the project:

```bash
    make
```
### 2. Clean object files:
```bash
    make clean
```
### 3. Remove all generated files (object files and executable):
```bash
    make fclean
```
### 4. Rebuild from scratch:
```bash
    make re
```
### 5. Verify installation:
```bash
    ./my_printf
```

### 6. you should get:

```bash
    Unsigned: 42
    Max unsigned: 4294967295
    Octal 8: 10
    Octal 64: 100
    Hex 255: FF
    Hex 16: 10
    Address: 0x7fff560f5594
    100% complete
    Dec: 16, Hex: 10, Oct: 20
```

### The Core Team


<span><i>Made at <a href='https://qwasar.io'>Qwasar SV -- Software Engineering School</a></i></span>
<span><img alt='Qwasar SV -- Software Engineering School's Logo' src='https://storage.googleapis.com/qwasar-public/qwasar-logo_50x50.png' width='20px' /></span>
