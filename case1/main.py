"""
Кейс-задача № 1.
Создайте программу для стилистического преобразования чисел:
•	Напишите программу, которая запрашивает у пользователя последовательно день его рождения, месяц и год;
•	Напишите функцию, которая определяет какому дню недели соответствует эта дата?
•	Напишите функцию, которая определяет - високосный это был год, или нет?
•	Напишите функцию, которая определяет сколько сейчас лет пользователю;
•	Реализуйте вывод в консоль даты рождения пользователя в формате дд мм гггг, где цифры прорисованы звёздочками (*), как на электронном табло.
"""

from datetime import date


def get_day_of_week(day: int, month: int, year: int) -> str:
    days = ["Понедельник", "Вторник", "Среда", "Четверг", "Пятница", "Суббота", "Воскресенье"]
    return days[date(year, month, day).weekday()]


def is_leap_year(year: int) -> bool:
    return (year % 4 == 0 and year % 100 != 0) or (year % 400 == 0)


def calculate_age(day: int, month: int, year: int) -> int:
    today = date.today()
    age = today.year - year
    if (today.month, today.day) < (month, day):
        age -= 1
    return age



DIGITS = {
    '0': ["***", "* *", "* *", "* *", "* *", "* *", "***"],
    '1': ["  *", "  *", "  *", "  *", "  *", "  *", "  *"],
    '2': ["***", "  *", "  *", "***", "*  ", "*  ", "***"],
    '3': ["***", "  *", "  *", "***", "  *", "  *", "***"],
    '4': ["* *", "* *", "* *", "***", "  *", "  *", "  *"],
    '5': ["***", "*  ", "*  ", "***", "  *", "  *", "***"],
    '6': ["***", "*  ", "*  ", "***", "* *", "* *", "***"],
    '7': ["***", "  *", "  *", "  *", "  *", "  *", "  *"],
    '8': ["***", "* *", "* *", "***", "* *", "* *", "***"],
    '9': ["***", "* *", "* *", "***", "  *", "  *", "***"],
}


def render_number(num_str: str) -> list[str]:
    digits = [DIGITS[ch] for ch in num_str]
    lines = []
    for i in range(7):
        lines.append(" ".join(d[i] for d in digits))
    return lines


def format_date_stars(day: int, month: int, year: int) -> str:
    day_str = f"{day:02d}"
    month_str = f"{month:02d}"
    year_str = str(year)

    day_lines = render_number(day_str)
    month_lines = render_number(month_str)
    year_lines = render_number(year_str)

    result = []
    for i in range(7):
        line = f"{day_lines[i]}   {month_lines[i]}   {year_lines[i]}"
        result.append(line)

    return "\n".join(result)


def main():
    print("=" * 50)
    print("  Программа для стилистического преобразования дат")
    print("=" * 50)
    print()

    try:
        day = int(input("Введите день рождения (1-31): "))
        month = int(input("Введите месяц рождения (1-12): "))
        year = int(input("Введите год рождения: "))
        date(year, month, day)
    except ValueError as e:
        print(f"\nОшибка: введена некорректная дата. ({e})")
        return

    print()
    print("-" * 50)
    print(f"День недели: {get_day_of_week(day, month, year)}")
    print(f"Високосный год: {'Да' if is_leap_year(year) else 'Нет'}")
    print(f"Возраст: {calculate_age(day, month, year)} лет")
    print("-" * 50)
    print()

    print(format_date_stars(day, month, year))


if __name__ == "__main__":
    main()