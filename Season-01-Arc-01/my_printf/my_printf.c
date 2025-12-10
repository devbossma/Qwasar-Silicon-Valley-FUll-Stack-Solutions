#include <stdarg.h>
#include <unistd.h>

// Helper: Write character
int my_putchar(char c)
{
    return write(1, &c, 1);
}

// Helper: Write string
int my_putstr(char *str)
{
    int count = 0;

    if (!str) str = "(null)";

    while (*str) count += my_putchar(*str++);

    return count;
}

// Print signed integer (decimal)
int print_int(int n)
{
    int count = 0;

    if (n < 0)
    {
        count += my_putchar('-');
        n = -n;
    }

    if (n >= 10) count += print_int(n / 10);

    count += my_putchar((n % 10) + '0');

    return count;
}

// Print unsigned integer (decimal)
int print_unsigned(unsigned int n)
{
    int count = 0;

    if (n >= 10) count += print_unsigned(n / 10);

    count += my_putchar((n % 10) + '0');

    return count;
}

// Print octal (base 8)
int print_octal(unsigned int n)
{
    int count = 0;

    if (n >= 8) count += print_octal(n / 8);

    count += my_putchar((n % 8) + '0');

    return count;
}

// Print hexadecimal (base 16)
int print_hex(unsigned int n)
{
    int count = 0;
    char *hex_digits = "0123456789ABCDEF";

    if (n >= 16) count += print_hex(n / 16);

    count += my_putchar(hex_digits[n % 16]);

    return count;
}

// Helper for pointer (recursive hex)
int print_pointer_hex(unsigned long n)
{
    int count = 0;
    char *hex_digits = "0123456789abcdef";

    if (n >= 16) count += print_pointer_hex(n / 16);

    count += my_putchar(hex_digits[n % 16]);

    return count;
}

// Print pointer address
int print_pointer(void *ptr)
{
    int count = 0;
    unsigned long addr = (unsigned long)ptr;

    count += my_putstr("0x");
    count += print_pointer_hex(addr);

    return count;
}

// Main printf function
int my_printf(char *format, ...)
{
    va_list args;
    va_start(args, format);

    int count = 0;

    while (*format)
    {
        if (*format == '%')
        {
            format++;

            if (*format == 'c')
                count += my_putchar((char)va_arg(args, int));
            else if (*format == 's')
                count += my_putstr(va_arg(args, char *));
            else if (*format == 'd')
                count += print_int(va_arg(args, int));
            else if (*format == 'u')
                count += print_unsigned(va_arg(args, unsigned int));
            else if (*format == 'o')
                count += print_octal(va_arg(args, unsigned int));
            else if (*format == 'x')
                count += print_hex(va_arg(args, unsigned int));
            else if (*format == 'p')
                count += print_pointer(va_arg(args, void *));
            else if (*format == '%')
                count += my_putchar('%');
            else
                count += my_putchar(*format);
        }
        else
        {
            count += my_putchar(*format);
        }
        format++;
    }

    va_end(args);
    return count;
}