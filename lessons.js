// ============================================
// PYTHON LEARNING PLATFORM — LESSONS DATA
// Full curriculum from zero to professional
// ============================================

export const LESSONS = [

  // ═══════════════════════════════════════
  // TRACK 1: PYTHON BASICS
  // ═══════════════════════════════════════

  {
    id: 1,
    track: "basics",
    title: "What is Python & Your First Program",
    subtitle: "The foundation of your journey",
    difficulty: "Beginner",
    xp: 100,

    explanation: `
      <h3>🐍 What is Python?</h3>
      <p>Python is a high-level, interpreted programming language created by Guido van Rossum in 1991. It was designed with one main goal: <strong>readability</strong>. Python reads almost like plain English, which makes it the perfect first language.</p>

      <p>Python is used in virtually every field of technology:</p>
      <ul style="margin: 0.5rem 0 1rem 1.5rem; color: var(--text-secondary);">
        <li>🤖 Artificial Intelligence & Machine Learning (TensorFlow, PyTorch)</li>
        <li>🌐 Web Development (Django, Flask, FastAPI)</li>
        <li>📊 Data Science & Analysis (Pandas, NumPy)</li>
        <li>🔒 Cybersecurity & Ethical Hacking</li>
        <li>⚙️ Automation & Scripting</li>
        <li>🎮 Game Development (Pygame)</li>
      </ul>

      <h3>🖥️ How Python Works</h3>
      <p>Python is an <strong>interpreted language</strong>. This means Python reads and executes your code line by line, top to bottom. You write a <code>.py</code> file, run it, and Python reads it like a recipe.</p>

      <div class="highlight-box">
        💡 Unlike C or Java that compile to machine code first, Python interprets your code directly — making development faster and errors easier to find.
      </div>

      <h3>📝 The print() Function</h3>
      <p>The very first thing every programmer learns is how to display output. In Python, we use the <code>print()</code> function. A <strong>function</strong> is a command that does something — and <code>print()</code> displays text on the screen.</p>

      <p>The text inside the parentheses must be wrapped in quotes — either single <code>'</code> or double <code>"</code>. This text is called a <strong>string</strong>.</p>
    `,

    example: `# This is a comment — Python ignores lines starting with #
# Comments help you explain your code to humans

# Your very first Python program:
print("Hello, World!")

# You can print multiple things:
print("My name is Python.")
print("I am learning to code!")

# You can also print numbers — no quotes needed:
print(42)
print(3.14)`,

    final_code: `# My First Python Program
print("Hello, World!")
print("I am learning Python!")
print("This is amazing!")

# Print numbers
print(2024)
print(3.14159)

# Print with a message
print("My age is:", 20)
print("Pi is approximately:", 3.14159)`,

    questions: [
      {
        text: "What function do you use to display text in Python?",
        options: ["display()", "print()", "show()", "output()"],
        correct: 1
      },
      {
        text: "Which of these will run WITHOUT an error?",
        options: [
          'print("Hello)',
          "print(Hello)",
          'print("Hello")',
          "Print('Hello')"
        ],
        correct: 2
      },
      {
        text: "What symbol is used to write a comment in Python?",
        options: ["//", "/*", "#", "--"],
        correct: 2
      },
      {
        text: "What does 'interpreted language' mean?",
        options: [
          "Python translates all code before running it",
          "Python reads and runs code line by line",
          "Python requires compilation to machine code",
          "Python cannot run without internet"
        ],
        correct: 1
      }
    ],
    required_score: 3
  },

  {
    id: 2,
    track: "basics",
    title: "Variables & Data Types",
    subtitle: "Storing and managing information",
    difficulty: "Beginner",
    xp: 120,

    explanation: `
      <h3>📦 What is a Variable?</h3>
      <p>A variable is a named container that stores data in your computer's memory. Think of it like a labeled box — you put something inside, give it a name, and can access it later.</p>

      <p>In Python, you create a variable simply by writing:</p>
      <div class="highlight-box">variable_name = value</div>

      <p>The <code>=</code> sign is called the <strong>assignment operator</strong>. It puts the value on the right INTO the variable on the left.</p>

      <h3>🔤 Python's Core Data Types</h3>

      <p><strong>1. Integer (int)</strong> — Whole numbers, positive or negative, no decimal point.<br>
      Examples: <code>5</code>, <code>-100</code>, <code>0</code>, <code>1000000</code></p>

      <p><strong>2. Float (float)</strong> — Numbers with decimal points.<br>
      Examples: <code>3.14</code>, <code>-0.5</code>, <code>99.99</code>, <code>2.0</code></p>

      <p><strong>3. String (str)</strong> — Text data, always wrapped in quotes.<br>
      Examples: <code>"Hello"</code>, <code>'Python'</code>, <code>"I am 25"</code></p>

      <p><strong>4. Boolean (bool)</strong> — Only two values: <code>True</code> or <code>False</code>. Used for logic decisions.</p>

      <h3>🏷️ Variable Naming Rules</h3>
      <ul style="margin: 0.5rem 0 1rem 1.5rem; color: var(--text-secondary);">
        <li>Must start with a letter or underscore (_)</li>
        <li>Can contain letters, numbers, underscores</li>
        <li>Case-sensitive: <code>name</code> ≠ <code>Name</code></li>
        <li>Cannot be a Python keyword (<code>if</code>, <code>for</code>, etc.)</li>
      </ul>

      <h3>🔍 The type() Function</h3>
      <p>Use <code>type()</code> to check what data type a variable holds. This is very useful for debugging!</p>

      <div class="highlight-box">
        💡 Python uses "duck typing" — you don't declare the type; Python figures it out automatically based on the value you assign.
      </div>
    `,

    example: `# Creating variables
name = "Ahmed"          # String
age = 25                # Integer
height = 1.75           # Float
is_student = True       # Boolean

# Printing variables
print(name)
print(age)
print(height)
print(is_student)

# Checking types
print(type(name))       # <class 'str'>
print(type(age))        # <class 'int'>
print(type(height))     # <class 'float'>
print(type(is_student)) # <class 'bool'>

# Variables can change (that's why they're called variables!)
score = 0
print(score)   # 0
score = 100
print(score)   # 100`,

    final_code: `# Variables and Data Types in Python

# String variable
full_name = "Mahmoud Gamal"
city = "Cairo"

# Integer variable
age = 22
year = 2024

# Float variable
gpa = 3.87
temperature = 36.6

# Boolean variable
is_programmer = True
has_experience = False

# Printing with labels
print("Name:", full_name)
print("City:", city)
print("Age:", age)
print("Year:", year)
print("GPA:", gpa)
print("Temperature:", temperature)
print("Is a programmer:", is_programmer)

# Checking data types
print("---")
print("Type of full_name:", type(full_name))
print("Type of age:", type(age))
print("Type of gpa:", type(gpa))
print("Type of is_programmer:", type(is_programmer))`,

    questions: [
      {
        text: "Which of the following is a valid Python variable name?",
        options: ["2name", "my-name", "my_name", "class"],
        correct: 2
      },
      {
        text: "What data type is the value 3.14 in Python?",
        options: ["int", "str", "float", "double"],
        correct: 2
      },
      {
        text: 'What is the data type of: x = "42"',
        options: ["int", "float", "str", "bool"],
        correct: 2
      },
      {
        text: "Which function checks the data type of a variable?",
        options: ["datatype()", "typeof()", "type()", "check()"],
        correct: 2
      },
      {
        text: "What will print(type(True)) output?",
        options: ["<class 'string'>", "<class 'bool'>", "<class 'boolean'>", "True"],
        correct: 1
      }
    ],
    required_score: 4
  },

  {
    id: 3,
    track: "basics",
    title: "Operators & Expressions",
    subtitle: "Doing math and comparisons",
    difficulty: "Beginner",
    xp: 130,

    explanation: `
      <h3>➕ Arithmetic Operators</h3>
      <p>Python can perform all standard math operations. Here's the complete list:</p>

      <div class="highlight-box" style="font-size:0.82rem; line-height:2;">
        <strong>+</strong>  Addition:        5 + 3 = 8<br>
        <strong>-</strong>  Subtraction:     10 - 4 = 6<br>
        <strong>*</strong>  Multiplication:  3 * 4 = 12<br>
        <strong>/</strong>  Division:        10 / 4 = 2.5  (always returns float)<br>
        <strong>//</strong> Floor Division:  10 // 3 = 3   (drops the decimal)<br>
        <strong>%</strong>  Modulus:         10 % 3 = 1    (remainder after division)<br>
        <strong>**</strong> Exponentiation:  2 ** 8 = 256  (power)
      </div>

      <h3>🔍 Comparison Operators</h3>
      <p>These operators compare two values and always return <code>True</code> or <code>False</code>:</p>

      <div class="highlight-box" style="font-size:0.82rem; line-height:2;">
        <strong>==</strong>  Equal to:             5 == 5 → True<br>
        <strong>!=</strong>  Not equal to:         5 != 3 → True<br>
        <strong>&gt;</strong>   Greater than:         7 &gt; 3  → True<br>
        <strong>&lt;</strong>   Less than:            3 &lt; 7  → True<br>
        <strong>&gt;=</strong>  Greater or equal:     5 &gt;= 5 → True<br>
        <strong>&lt;=</strong>  Less or equal:        4 &lt;= 5 → True
      </div>

      <h3>🔗 Logical Operators</h3>
      <p>Combine multiple conditions:</p>
      <div class="highlight-box" style="font-size:0.82rem; line-height:2;">
        <strong>and</strong>  Both must be True:   True and True → True<br>
        <strong>or</strong>   At least one True:   True or False → True<br>
        <strong>not</strong>  Flips the value:     not True → False
      </div>

      <h3>📝 Assignment Operators</h3>
      <p>Shortcut ways to update a variable:</p>
      <div class="highlight-box" style="font-size:0.82rem; line-height:2;">
        x += 5   means   x = x + 5<br>
        x -= 3   means   x = x - 3<br>
        x *= 2   means   x = x * 2<br>
        x /= 4   means   x = x / 4
      </div>

      <h3>⚡ Operator Precedence (Order of Operations)</h3>
      <p>Python follows mathematical order: Parentheses → Exponents → Multiply/Divide → Add/Subtract (PEMDAS). Always use parentheses to make complex expressions clear!</p>
    `,

    example: `# Arithmetic Operators
a = 15
b = 4

print(a + b)    # 19
print(a - b)    # 11
print(a * b)    # 60
print(a / b)    # 3.75
print(a // b)   # 3   (floor division)
print(a % b)    # 3   (remainder: 15 = 4*3 + 3)
print(a ** b)   # 50625 (15 to the power 4)

# Comparison Operators
print(10 > 5)    # True
print(10 == 5)   # False
print(10 != 5)   # True

# Logical Operators
age = 20
has_id = True
print(age >= 18 and has_id)   # True
print(age < 18 or has_id)     # True

# Assignment shortcuts
score = 10
score += 5   # score is now 15
score *= 2   # score is now 30
print(score) # 30`,

    final_code: `# Python Operators Demo

# Calculate a student's final grade
exam_score = 85
assignment_score = 92
attendance_bonus = 3

# Calculate average with bonus
total = (exam_score + assignment_score) / 2 + attendance_bonus
print("Final Grade:", total)

# Check divisibility using modulus
number = 17
print("Is 17 even?", number % 2 == 0)   # False
print("Is 17 odd?",  number % 2 != 0)   # True

# Power calculations
print("2^10 =", 2 ** 10)

# Logical combinations
score = 78
passed_exam = score >= 60
attended_enough = True
eligible_for_certificate = passed_exam and attended_enough
print("Eligible for certificate:", eligible_for_certificate)

# Floor division — useful for splitting things equally
total_items = 50
groups = 7
items_per_group = total_items // groups
remaining = total_items % groups
print("Items per group:", items_per_group)
print("Leftover items:", remaining)`,

    questions: [
      {
        text: "What does the // operator do in Python?",
        options: [
          "Regular division",
          "Floor division (drops decimal)",
          "Power/exponent",
          "Modulus/remainder"
        ],
        correct: 1
      },
      {
        text: "What is the result of: 17 % 5",
        options: ["3", "2", "4", "3.4"],
        correct: 1
      },
      {
        text: "Which expression evaluates to True?",
        options: [
          "5 > 10 and 3 < 7",
          "5 > 10 or 3 < 7",
          "not (5 < 10)",
          "5 == 10"
        ],
        correct: 1
      },
      {
        text: "What does x += 5 mean?",
        options: ["x = 5", "x = x + 5", "x + 5", "x == x + 5"],
        correct: 1
      }
    ],
    required_score: 3
  },

  {
    id: 4,
    track: "basics",
    title: "Strings — Text Mastery",
    subtitle: "Working with text data deeply",
    difficulty: "Beginner",
    xp: 140,

    explanation: `
      <h3>🔤 Strings in Depth</h3>
      <p>Strings are sequences of characters. In Python, strings are <strong>immutable</strong> — once created, their content cannot be changed (though you can create new strings from them).</p>

      <h3>🏗️ Creating Strings</h3>
      <p>Single quotes, double quotes, or triple quotes all work. Triple quotes allow multi-line strings:</p>

      <div class="highlight-box">
        msg = """This is<br>
        a multi-line<br>
        string"""
      </div>

      <h3>⚡ String Operations</h3>
      <p><strong>Concatenation (+):</strong> Join strings together</p>
      <p><strong>Repetition (*):</strong> Repeat a string multiple times</p>
      <p><strong>len():</strong> Get the number of characters</p>
      <p><strong>Indexing []:</strong> Access individual characters — Python counts from 0!</p>
      <p><strong>Slicing [start:end]:</strong> Extract a portion of the string</p>

      <h3>🛠️ Essential String Methods</h3>
      <div class="highlight-box" style="line-height: 2; font-size: 0.82rem;">
        .upper()          → Convert to UPPERCASE<br>
        .lower()          → convert to lowercase<br>
        .strip()          → Remove whitespace from both ends<br>
        .replace(a, b)    → Replace all 'a' with 'b'<br>
        .split(sep)       → Split into a list<br>
        .join(list)       → Join list into string<br>
        .find(sub)        → Find position of substring<br>
        .startswith(s)    → Check if starts with s<br>
        .endswith(s)      → Check if ends with s<br>
        .count(sub)       → Count occurrences<br>
        .isdigit()        → Check if all digits<br>
        .isalpha()        → Check if all letters
      </div>

      <h3>🎯 F-Strings (The Modern Way)</h3>
      <p>F-strings (formatted strings) let you embed variables directly into text. Add <code>f</code> before the quotes and use <code>{}</code> to insert values:</p>

      <div class="highlight-box">name = "Ali"<br>age = 25<br>print(f"My name is {name} and I am {age} years old.")</div>

      <h3>🔡 Escape Characters</h3>
      <div class="highlight-box" style="line-height: 2; font-size: 0.82rem;">
        \\n  → New line<br>
        \\t  → Tab space<br>
        \\\\ → Literal backslash<br>
        \\"  → Literal quote inside string
      </div>
    `,

    example: `name = "Python Programming"

# Length
print(len(name))          # 18

# Indexing (starts at 0)
print(name[0])            # 'P'
print(name[-1])           # 'g' (last character)

# Slicing [start:end] — end is exclusive
print(name[0:6])          # 'Python'
print(name[7:])           # 'Programming'

# String methods
print(name.upper())       # PYTHON PROGRAMMING
print(name.lower())       # python programming
print(name.replace("Python", "Java"))  # Java Programming

# Split creates a list
words = name.split(" ")
print(words)              # ['Python', 'Programming']

# F-strings (best way to format)
language = "Python"
version = 3.12
print(f"I use {language} version {version}")

# Check methods
print("12345".isdigit())  # True
print("hello".isalpha())  # True`,

    final_code: `# String Mastery Demo

# User info
first_name = "  mahmoud  "
last_name = "gamal"

# Clean up the name
first_name = first_name.strip()         # remove spaces
first_name = first_name.capitalize()    # Capitalize
last_name = last_name.title()           # Title Case

full_name = first_name + " " + last_name
print("Full name:", full_name)

# F-string formatting
age = 25
city = "Cairo"
print(f"Hello! My name is {full_name}. I am {age} years old and I live in {city}.")

# String analysis
sentence = "Python is the best programming language in the world"
print(f"Characters: {len(sentence)}")
print(f"Word count: {len(sentence.split())}")
print(f"Contains 'Python': {'Python' in sentence}")
print(f"Starts with 'Python': {sentence.startswith('Python')}")
print(f"Occurrences of 'in': {sentence.count('in')}")

# Useful operations
email = "  USER@EXAMPLE.COM  "
clean_email = email.strip().lower()
print(f"Cleaned email: {clean_email}")`,

    questions: [
      {
        text: 'What does "Hello"[1] return?',
        options: ["H", "e", "He", "ello"],
        correct: 1
      },
      {
        text: 'What does "Hello World".split() return?',
        options: [
          '"Hello", "World"',
          "['Hello', 'World']",
          "('Hello', 'World')",
          'Hello World'
        ],
        correct: 1
      },
      {
        text: "Which method removes whitespace from both ends of a string?",
        options: [".trim()", ".strip()", ".clean()", ".remove()"],
        correct: 1
      },
      {
        text: 'What does f"Hello {name}" do?',
        options: [
          "Creates a fixed string",
          "Inserts the value of name into the string",
          "Searches for name in the string",
          "Converts name to float"
        ],
        correct: 1
      }
    ],
    required_score: 3
  },

  {
    id: 5,
    track: "basics",
    title: "User Input & Type Conversion",
    subtitle: "Making interactive programs",
    difficulty: "Beginner",
    xp: 130,

    explanation: `
      <h3>🎤 Getting Input from Users</h3>
      <p>The <code>input()</code> function pauses your program and waits for the user to type something and press Enter. Whatever the user types is returned as a <strong>string</strong> — always, no matter what they type.</p>

      <div class="highlight-box">user_input = input("Enter something: ")</div>

      <p>The text inside the parentheses is the <strong>prompt</strong> — what the user sees before they type. Use clear, friendly prompts!</p>

      <h3>⚠️ CRITICAL: input() Always Returns a String!</h3>
      <p>This is the #1 mistake beginners make. If the user types <code>25</code>, Python sees it as the string <code>"25"</code>, not the number 25. You CANNOT do math on it directly.</p>

      <h3>🔄 Type Conversion (Casting)</h3>
      <p>Converting one data type to another is called <strong>type casting</strong>. Python provides built-in functions for this:</p>

      <div class="highlight-box" style="line-height: 2; font-size: 0.82rem;">
        int("42")      → 42           (string to integer)<br>
        float("3.14")  → 3.14         (string to float)<br>
        str(42)        → "42"         (number to string)<br>
        bool(1)        → True         (number to boolean)<br>
        int(3.9)       → 3            (truncates, does NOT round!)
      </div>

      <h3>❌ When Conversion Fails</h3>
      <p>If you try <code>int("hello")</code>, Python raises a <code>ValueError</code>. The string must actually contain a valid number. We'll learn how to handle these errors in a later lesson on Exception Handling.</p>

      <h3>📐 Numeric Formatting</h3>
      <p>Use <code>round(number, decimals)</code> to round floats. Use f-strings with format specs for clean output:</p>
      <div class="highlight-box">price = 9.99<br>print(f"Price: ${'{'}price:.2f{'}'}")  # Price: $9.99</div>
    `,

    example: `# Getting user input
name = input("What is your name? ")
print(f"Hello, {name}!")

# The WRONG way (this will crash if you try math)
age_string = input("Enter your age: ")
# print(age_string + 10)  # ERROR: can't add str and int

# The RIGHT way — convert first
age = int(input("Enter your age: "))
print(f"Next year you'll be {age + 1}")

# Type conversion examples
number_str = "42"
number_int = int(number_str)
number_float = float(number_str)

print(type(number_str))    # <class 'str'>
print(type(number_int))    # <class 'int'>
print(type(number_float))  # <class 'float'>

# Converting numbers to strings
pi = 3.14159
message = "Pi is approximately " + str(round(pi, 2))
print(message)`,

    final_code: `# Interactive Calculator

print("=== Simple Calculator ===")

# Get input and convert to numbers
num1 = float(input("Enter first number: "))
num2 = float(input("Enter second number: "))

# Perform calculations
addition       = num1 + num2
subtraction    = num1 - num2
multiplication = num1 * num2

# Avoid division by zero
if num2 != 0:
    division = num1 / num2
    print(f"{num1} / {num2} = {division:.4f}")
else:
    print("Cannot divide by zero!")

# Display results
print(f"\\nResults for {num1} and {num2}:")
print(f"Addition:       {addition}")
print(f"Subtraction:    {subtraction}")
print(f"Multiplication: {multiplication}")

# Bonus: Area calculator
print("\\n=== Area Calculator ===")
length = float(input("Enter rectangle length: "))
width  = float(input("Enter rectangle width: "))
area   = length * width
perimeter = 2 * (length + width)
print(f"Area: {area} sq units")
print(f"Perimeter: {perimeter} units")`,

    questions: [
      {
        text: "What data type does input() ALWAYS return?",
        options: ["int", "float", "str", "The type depends on what the user types"],
        correct: 2
      },
      {
        text: 'What does int("3.7") return?',
        options: ["3.7", "4", "Error", "3"],
        correct: 2
      },
      {
        text: "How do you correctly get a number from the user?",
        options: [
          "x = input()",
          "x = int(input('Enter: '))",
          "x = number(input())",
          "x = convert(input())"
        ],
        correct: 1
      },
      {
        text: "What does round(3.756, 2) return?",
        options: ["3.7", "3.75", "3.76", "4.0"],
        correct: 2
      }
    ],
    required_score: 3
  },

  // ═══════════════════════════════════════
  // TRACK 2: LOGIC & CONTROL FLOW
  // ═══════════════════════════════════════

  {
    id: 6,
    track: "logic",
    title: "Conditional Statements (if/elif/else)",
    subtitle: "Making decisions in code",
    difficulty: "Beginner",
    xp: 150,

    explanation: `
      <h3>🤔 Making Decisions</h3>
      <p>Programs need to make decisions based on conditions. This is the foundation of logic in programming. Python uses <code>if</code>, <code>elif</code>, and <code>else</code> statements for this.</p>

      <h3>📐 Syntax and Indentation</h3>
      <p>Python uses <strong>indentation</strong> (spaces/tabs) to define blocks of code. This is unique to Python — most languages use curly braces {}. The standard is 4 spaces per indentation level.</p>

      <div class="highlight-box" style="line-height:2; font-size:0.85rem;">
        if condition:<br>
        &nbsp;&nbsp;&nbsp;&nbsp;# runs if condition is True<br>
        elif another_condition:<br>
        &nbsp;&nbsp;&nbsp;&nbsp;# runs if first is False, this is True<br>
        else:<br>
        &nbsp;&nbsp;&nbsp;&nbsp;# runs if ALL above conditions are False
      </div>

      <h3>✅ Truthy and Falsy Values</h3>
      <p>In Python, any value can be used as a condition. Some values are considered <strong>False</strong>:</p>
      <div class="highlight-box">False, 0, 0.0, "", [], {}, None — these are all FALSY<br>Everything else is TRUTHY</div>

      <h3>🎯 Nested Conditions</h3>
      <p>You can put <code>if</code> statements inside other <code>if</code> statements. This is called nesting. Be careful not to over-nest — it makes code hard to read.</p>

      <h3>⚡ Ternary Expression (One-liner)</h3>
      <p>For simple conditions, Python has a compact syntax:</p>
      <div class="highlight-box">result = "Pass" if score >= 60 else "Fail"</div>
    `,

    example: `# Basic if/elif/else
score = 82

if score >= 90:
    grade = "A"
elif score >= 80:
    grade = "B"
elif score >= 70:
    grade = "C"
elif score >= 60:
    grade = "D"
else:
    grade = "F"

print(f"Score: {score} → Grade: {grade}")

# Nested conditions
age = 20
has_license = True

if age >= 18:
    if has_license:
        print("You can drive!")
    else:
        print("You need a license first.")
else:
    print("You're too young to drive.")

# Ternary expression (one-liner)
temperature = 28
weather = "hot" if temperature > 25 else "cool"
print(f"The weather is {weather}")

# Truthy/Falsy
name = ""
if name:
    print(f"Hello, {name}!")
else:
    print("Name is empty!")`,

    final_code: `# Smart Grade Calculator

score = float(input("Enter your exam score (0-100): "))

# Validate input
if score < 0 or score > 100:
    print("Invalid score! Must be between 0 and 100.")
else:
    # Determine grade
    if score >= 95:
        grade = "A+"
        msg = "Outstanding! 🏆"
    elif score >= 90:
        grade = "A"
        msg = "Excellent! 🌟"
    elif score >= 85:
        grade = "B+"
        msg = "Great job! 👍"
    elif score >= 80:
        grade = "B"
        msg = "Good work! 😊"
    elif score >= 75:
        grade = "C+"
        msg = "Above average."
    elif score >= 70:
        grade = "C"
        msg = "Average. Study more."
    elif score >= 60:
        grade = "D"
        msg = "Below average. Work harder."
    else:
        grade = "F"
        msg = "Failed. Please retake."

    passed = score >= 60
    print(f"\\nScore:  {score}")
    print(f"Grade:  {grade}")
    print(f"Status: {'PASS ✅' if passed else 'FAIL ❌'}")
    print(f"Note:   {msg}")`,

    questions: [
      {
        text: "What happens if none of the 'if' and 'elif' conditions are True?",
        options: [
          "The program crashes",
          "The 'else' block runs",
          "The first condition runs again",
          "Nothing happens"
        ],
        correct: 1
      },
      {
        text: "In Python, what does indentation represent?",
        options: [
          "Just style preference",
          "A block of code belonging to a statement",
          "Comments",
          "Function definitions only"
        ],
        correct: 1
      },
      {
        text: "Which of these values is FALSY in Python?",
        options: ["1", '"False"', "[]", "True"],
        correct: 2
      },
      {
        text: 'What does x = "Yes" if 5 > 3 else "No" result in?',
        options: ["No", "Yes", "True", "Error"],
        correct: 1
      }
    ],
    required_score: 3
  },

  {
    id: 7,
    track: "logic",
    title: "Loops — for & while",
    subtitle: "Repeating actions efficiently",
    difficulty: "Beginner",
    xp: 160,

    explanation: `
      <h3>🔄 Why Loops?</h3>
      <p>Loops let you repeat code without copy-pasting it. If you need to do something 1000 times, you write it once in a loop. There are two types of loops in Python: <code>for</code> and <code>while</code>.</p>

      <h3>🗂️ The for Loop</h3>
      <p>A <code>for</code> loop iterates over a <strong>sequence</strong> — a list, string, range, or any iterable object. Use it when you know how many iterations you need.</p>

      <h3>📊 range() Function</h3>
      <p>The <code>range()</code> function generates a sequence of numbers. It's the most common way to control a <code>for</code> loop:</p>
      <div class="highlight-box" style="line-height:2; font-size:0.82rem;">
        range(5)        → 0, 1, 2, 3, 4<br>
        range(1, 6)     → 1, 2, 3, 4, 5<br>
        range(0, 10, 2) → 0, 2, 4, 6, 8  (step of 2)<br>
        range(10, 0, -1)→ 10, 9, 8, 7, 6, 5, 4, 3, 2, 1
      </div>

      <h3>⏳ The while Loop</h3>
      <p>A <code>while</code> loop keeps running as long as its condition is <code>True</code>. Use it when you don't know in advance how many iterations you need (like waiting for valid user input).</p>

      <h3>⚠️ Infinite Loops</h3>
      <p>If a while condition never becomes False, the loop runs forever! Always make sure your loop has a way to exit. Use Ctrl+C to stop a running program.</p>

      <h3>🎛️ Loop Control: break & continue</h3>
      <p><code>break</code> — immediately exit the loop entirely<br>
      <code>continue</code> — skip the rest of this iteration, go to next<br>
      <code>else</code> on loop — runs after loop finishes normally (not via break)</p>

      <h3>🔧 enumerate() & zip()</h3>
      <p><code>enumerate()</code> gives you both index and value while iterating.<br>
      <code>zip()</code> combines two lists together for parallel iteration.</p>
    `,

    example: `# for loop with range
for i in range(5):
    print(f"Count: {i}")

# Iterating over a string
for char in "Python":
    print(char)

# while loop
count = 0
while count < 5:
    print(f"While count: {count}")
    count += 1

# break and continue
for num in range(10):
    if num == 3:
        continue    # Skip 3
    if num == 7:
        break       # Stop at 7
    print(num)

# enumerate - get index and value
fruits = ["apple", "banana", "cherry"]
for index, fruit in enumerate(fruits):
    print(f"{index}: {fruit}")

# while with user input validation
while True:
    answer = input("Type 'quit' to exit: ")
    if answer.lower() == "quit":
        print("Goodbye!")
        break`,

    final_code: `# Number Pattern Generator & Stats

# Print multiplication table
n = int(input("Enter a number for multiplication table: "))
print(f"\\n--- Multiplication Table of {n} ---")
for i in range(1, 11):
    print(f"{n} × {i:2d} = {n*i:3d}")

# Find all prime numbers up to N
limit = 50
print(f"\\n--- Prime Numbers up to {limit} ---")
primes = []
for num in range(2, limit + 1):
    is_prime = True
    for divisor in range(2, int(num**0.5) + 1):
        if num % divisor == 0:
            is_prime = False
            break
    if is_prime:
        primes.append(num)

print(primes)
print(f"Count: {len(primes)} prime numbers")

# FizzBuzz (classic programming challenge)
print("\\n--- FizzBuzz (1 to 30) ---")
for i in range(1, 31):
    if i % 15 == 0:
        print("FizzBuzz", end=" ")
    elif i % 3 == 0:
        print("Fizz", end=" ")
    elif i % 5 == 0:
        print("Buzz", end=" ")
    else:
        print(i, end=" ")
print()`,

    questions: [
      {
        text: "What does range(2, 10, 3) generate?",
        options: ["2, 3, 4, 5, 6, 7, 8, 9", "2, 5, 8", "3, 6, 9", "2, 4, 6, 8"],
        correct: 1
      },
      {
        text: "What does the 'break' statement do?",
        options: [
          "Pauses the loop temporarily",
          "Skips to the next iteration",
          "Exits the loop entirely",
          "Restarts the loop from the beginning"
        ],
        correct: 2
      },
      {
        text: "When should you use a 'while' loop instead of 'for'?",
        options: [
          "When iterating over a list",
          "When you don't know how many iterations needed",
          "When you need enumerate()",
          "Always, it's faster than for loops"
        ],
        correct: 1
      },
      {
        text: "What does enumerate(['a','b','c']) yield first?",
        options: ["'a'", "(0, 'a')", "(1, 'a')", "0"],
        correct: 1
      }
    ],
    required_score: 3
  },

  {
    id: 8,
    track: "logic",
    title: "Lists & List Operations",
    subtitle: "Ordered collections of data",
    difficulty: "Intermediate",
    xp: 170,

    explanation: `
      <h3>📋 What is a List?</h3>
      <p>A list is an <strong>ordered, mutable</strong> collection that can store multiple values of ANY type — including other lists! Lists are one of Python's most powerful and commonly used data structures.</p>

      <p>Create a list with square brackets <code>[]</code>:</p>
      <div class="highlight-box">numbers = [1, 2, 3, 4, 5]<br>mixed = [1, "hello", 3.14, True, [1, 2]]</div>

      <h3>🎯 Accessing Elements</h3>
      <p>Lists use zero-based indexing, just like strings. Negative indices count from the end:</p>
      <div class="highlight-box" style="line-height:2; font-size:0.82rem;">
        list[0]    → first element<br>
        list[-1]   → last element<br>
        list[1:4]  → slice from index 1 to 3<br>
        list[:3]   → first 3 elements<br>
        list[::2]  → every other element
      </div>

      <h3>🛠️ List Methods</h3>
      <div class="highlight-box" style="line-height:2; font-size:0.82rem;">
        .append(x)       → Add x to the end<br>
        .insert(i, x)    → Insert x at position i<br>
        .extend([a,b])   → Add multiple items<br>
        .remove(x)       → Remove first occurrence of x<br>
        .pop(i)          → Remove and return item at index i<br>
        .sort()          → Sort in place<br>
        .reverse()       → Reverse in place<br>
        .index(x)        → Find index of x<br>
        .count(x)        → Count occurrences of x<br>
        .clear()         → Remove all items<br>
        .copy()          → Create a shallow copy
      </div>

      <h3>⚡ List Comprehensions</h3>
      <p>A powerful Python feature for creating lists in one line:</p>
      <div class="highlight-box">squares = [x**2 for x in range(10)]<br>evens = [x for x in range(20) if x % 2 == 0]</div>

      <h3>📊 Useful Built-in Functions</h3>
      <div class="highlight-box" style="line-height:2; font-size:0.82rem;">
        len(lst)    → Number of elements<br>
        sum(lst)    → Sum of all numbers<br>
        min(lst)    → Smallest value<br>
        max(lst)    → Largest value<br>
        sorted(lst) → Returns new sorted list (doesn't modify original)
      </div>
    `,

    example: `# Create a list
students = ["Ali", "Sara", "Omar", "Fatima", "Karim"]

# Access elements
print(students[0])     # Ali
print(students[-1])    # Karim
print(students[1:3])   # ['Sara', 'Omar']

# Modify the list
students.append("Nour")          # Add to end
students.insert(2, "Layla")     # Add at index 2
students.remove("Omar")          # Remove by value

print(students)
print(f"Total students: {len(students)}")

# Sorting
numbers = [64, 25, 12, 22, 11]
numbers.sort()
print("Sorted:", numbers)

# List comprehension
squares = [x**2 for x in range(1, 6)]
print("Squares:", squares)   # [1, 4, 9, 16, 25]

# Filter with comprehension
grades = [55, 78, 92, 45, 88, 61, 73]
passed = [g for g in grades if g >= 60]
print("Passed grades:", passed)`,

    final_code: `# Student Grade Management System

students = []
grades = []

# Add some students
data = [
    ("Ahmed", 85), ("Sara", 92), ("Omar", 67),
    ("Fatima", 78), ("Ali", 45), ("Nour", 88),
    ("Layla", 73), ("Karim", 55)
]

for name, grade in data:
    students.append(name)
    grades.append(grade)

# Statistics
average = sum(grades) / len(grades)
highest = max(grades)
lowest = min(grades)
top_student = students[grades.index(highest)]

print("=== CLASS REPORT ===")
print(f"Total Students: {len(students)}")
print(f"Class Average:  {average:.1f}")
print(f"Highest Grade:  {highest} ({top_student})")
print(f"Lowest Grade:   {lowest}")

# Separate passed and failed
passed = [(students[i], grades[i]) for i in range(len(grades)) if grades[i] >= 60]
failed = [(students[i], grades[i]) for i in range(len(grades)) if grades[i] < 60]

print(f"\\nPassed ({len(passed)}): {[s[0] for s in passed]}")
print(f"Failed ({len(failed)}): {[s[0] for s in failed]}")

# Sort students by grade
combined = list(zip(grades, students))
combined.sort(reverse=True)
print("\\n=== RANKING ===")
for rank, (grade, name) in enumerate(combined, 1):
    status = "✅" if grade >= 60 else "❌"
    print(f"#{rank} {name:10s} {grade} {status}")`,

    questions: [
      {
        text: "Which method adds an element to the END of a list?",
        options: [".add()", ".insert()", ".append()", ".push()"],
        correct: 2
      },
      {
        text: "What does list[-1] return?",
        options: [
          "An error",
          "The first element",
          "The last element",
          "None"
        ],
        correct: 2
      },
      {
        text: "What does [x**2 for x in range(3)] produce?",
        options: [
          "[1, 4, 9]",
          "[0, 1, 4]",
          "[0, 1, 2]",
          "[1, 2, 3]"
        ],
        correct: 1
      },
      {
        text: "What is the difference between .sort() and sorted()?",
        options: [
          "No difference",
          ".sort() modifies original, sorted() returns new list",
          "sorted() is faster",
          ".sort() works only on numbers"
        ],
        correct: 1
      }
    ],
    required_score: 3
  },

  {
    id: 9,
    track: "logic",
    title: "Dictionaries & Sets",
    subtitle: "Key-value pairs and unique collections",
    difficulty: "Intermediate",
    xp: 180,

    explanation: `
      <h3>📚 Dictionaries</h3>
      <p>A dictionary stores data as <strong>key-value pairs</strong>. Think of a real dictionary: you look up a word (key) to find its definition (value). Dictionaries are incredibly useful for structured data.</p>

      <div class="highlight-box">person = {"name": "Ahmed", "age": 25, "city": "Cairo"}</div>

      <p>Keys must be <strong>immutable</strong> (strings, numbers, tuples). Values can be anything. Dictionaries are <strong>ordered</strong> (Python 3.7+) and <strong>mutable</strong>.</p>

      <h3>🛠️ Dictionary Operations</h3>
      <div class="highlight-box" style="line-height:2; font-size:0.82rem;">
        d[key]           → Get value (raises KeyError if missing)<br>
        d.get(key, def)  → Get value (returns default if missing)<br>
        d[key] = val     → Set/update value<br>
        del d[key]       → Delete a key<br>
        key in d         → Check if key exists<br>
        d.keys()         → All keys<br>
        d.values()       → All values<br>
        d.items()        → All key-value pairs<br>
        d.update({...})  → Merge another dict<br>
        d.pop(key)       → Remove and return value
      </div>

      <h3>🔢 Sets</h3>
      <p>A set is an <strong>unordered collection of unique elements</strong>. Duplicates are automatically removed. Sets are incredibly fast for membership testing.</p>

      <div class="highlight-box" style="line-height:2; font-size:0.82rem;">
        s = {1, 2, 3, 4}  or  s = set([1,2,2,3])  → {1, 2, 3}<br>
        s.add(5)           → Add element<br>
        s.remove(3)        → Remove element<br>
        s.union(s2)        → Elements in either set (|)<br>
        s.intersection(s2) → Elements in BOTH sets (&)<br>
        s.difference(s2)   → Elements in s but not s2 (-)
      </div>

      <h3>📦 Tuples</h3>
      <p>Tuples are like lists but <strong>immutable</strong> (cannot be changed). Use them for fixed collections that shouldn't change, like coordinates or RGB colors.</p>
      <div class="highlight-box">coords = (10.5, 25.3)  # latitude, longitude</div>
    `,

    example: `# Creating a dictionary
student = {
    "name": "Mahmoud",
    "age": 22,
    "grades": [85, 92, 78, 96],
    "active": True
}

# Accessing values
print(student["name"])          # Mahmoud
print(student.get("phone", "Not found"))  # Not found

# Modifying
student["age"] = 23
student["email"] = "mahmoud@example.com"

# Iterating
for key, value in student.items():
    print(f"{key}: {value}")

# Dictionary comprehension
squares = {x: x**2 for x in range(1, 6)}
print(squares)  # {1:1, 2:4, 3:9, 4:16, 5:25}

# Sets - unique values
numbers = {1, 2, 2, 3, 3, 3, 4}
print(numbers)  # {1, 2, 3, 4}

a = {1, 2, 3, 4, 5}
b = {4, 5, 6, 7, 8}
print(a & b)  # {4, 5} - intersection
print(a | b)  # {1,2,3,4,5,6,7,8} - union
print(a - b)  # {1, 2, 3} - difference`,

    final_code: `# Phone Book Application

phonebook = {}

# Add contacts
contacts = [
    ("Ahmed Ali", "010-1234-5678", "ahmed@email.com"),
    ("Sara Omar", "011-9876-5432", "sara@email.com"),
    ("Mahmoud G.", "012-5555-7777", "mahmoud@email.com"),
]

for name, phone, email in contacts:
    phonebook[name] = {"phone": phone, "email": email, "calls": 0}

# Display all contacts
print("=== PHONE BOOK ===")
for name, info in phonebook.items():
    print(f"\\n👤 {name}")
    print(f"   📱 {info['phone']}")
    print(f"   📧 {info['email']}")

# Search for a contact
search = "Ahmed Ali"
if search in phonebook:
    print(f"\\nFound: {phonebook[search]}")
else:
    print("Contact not found")

# Count unique phone carriers
phones = [info["phone"][:3] for info in phonebook.values()]
carriers = set(phones)
print(f"\\nUnique prefixes: {carriers}")

# Find contacts with gmail
gmail_users = {name for name, info in phonebook.items()
               if info["email"].endswith("@email.com")}
print(f"Email users: {gmail_users}")`,

    questions: [
      {
        text: "What is the correct way to safely access a dict value that might not exist?",
        options: [
          "dict[key]",
          "dict.get(key, default)",
          "dict.find(key)",
          "dict.fetch(key)"
        ],
        correct: 1
      },
      {
        text: "What unique property do sets have?",
        options: [
          "They are ordered",
          "They allow duplicate values",
          "They store only unique values",
          "They use key-value pairs"
        ],
        correct: 2
      },
      {
        text: "What does {1,2,3} & {2,3,4} return?",
        options: ["{1,2,3,4}", "{2,3}", "{1,4}", "{1,2,3,2,3,4}"],
        correct: 1
      },
      {
        text: "What is a key difference between a list and a tuple?",
        options: [
          "Lists can store strings, tuples cannot",
          "Tuples are immutable, lists are mutable",
          "Tuples use {} while lists use []",
          "Lists are ordered, tuples are not"
        ],
        correct: 1
      }
    ],
    required_score: 3
  },

  {
    id: 10,
    track: "logic",
    title: "Functions — Writing Reusable Code",
    subtitle: "Organize, reuse, and conquer complexity",
    difficulty: "Intermediate",
    xp: 200,

    explanation: `
      <h3>⚙️ What are Functions?</h3>
      <p>A function is a named block of reusable code that performs a specific task. Functions are the fundamental building blocks of well-organized programs. They eliminate repetition, make code readable, and allow you to test and debug specific pieces in isolation.</p>

      <div class="highlight-box" style="line-height:2; font-size:0.85rem;">
        def function_name(parameter1, parameter2):<br>
        &nbsp;&nbsp;&nbsp;&nbsp;"""Docstring: describes what the function does"""<br>
        &nbsp;&nbsp;&nbsp;&nbsp;# function body<br>
        &nbsp;&nbsp;&nbsp;&nbsp;return result
      </div>

      <h3>📋 Parameters vs Arguments</h3>
      <p><strong>Parameters</strong> are the variable names in the function definition.<br>
      <strong>Arguments</strong> are the actual values you pass when calling the function.</p>

      <h3>🎯 Default Parameters</h3>
      <p>You can give parameters default values. If the caller doesn't provide that argument, the default is used:</p>
      <div class="highlight-box">def greet(name, greeting="Hello"):</div>

      <h3>🔑 Keyword Arguments</h3>
      <p>You can pass arguments by name, in any order:</p>
      <div class="highlight-box">result = calculate(base=10, height=5, shape="triangle")</div>

      <h3>📦 *args and **kwargs</h3>
      <p><code>*args</code> accepts any number of positional arguments as a tuple.<br>
      <code>**kwargs</code> accepts any number of keyword arguments as a dictionary.</p>

      <h3>🌍 Scope: Local vs Global</h3>
      <p>Variables created inside a function are <strong>local</strong> — they only exist inside that function. Variables created outside are <strong>global</strong>. Use the <code>global</code> keyword to modify a global variable inside a function (use sparingly).</p>

      <h3>🔁 Recursion</h3>
      <p>A function can call itself! This is called recursion. Always have a <strong>base case</strong> that stops the recursion, or you'll get infinite recursion (stack overflow).</p>
    `,

    example: `# Basic function
def greet(name):
    """Returns a greeting message."""
    return f"Hello, {name}!"

print(greet("Mahmoud"))

# Default parameters
def power(base, exponent=2):
    return base ** exponent

print(power(3))      # 9  (uses default exponent=2)
print(power(2, 10))  # 1024

# Multiple return values
def min_max(numbers):
    return min(numbers), max(numbers)

low, high = min_max([3, 1, 4, 1, 5, 9, 2, 6])
print(f"Min: {low}, Max: {high}")

# *args - variable arguments
def sum_all(*numbers):
    return sum(numbers)

print(sum_all(1, 2, 3))        # 6
print(sum_all(1, 2, 3, 4, 5))  # 15

# Recursion - Factorial
def factorial(n):
    if n <= 1:     # Base case
        return 1
    return n * factorial(n - 1)  # Recursive case

print(factorial(5))   # 120 (5*4*3*2*1)`,

    final_code: `# Math Utility Library

def is_prime(n):
    """Check if a number is prime."""
    if n < 2:
        return False
    for i in range(2, int(n**0.5) + 1):
        if n % i == 0:
            return False
    return True

def fibonacci(n):
    """Return the nth Fibonacci number."""
    if n <= 0:
        return 0
    elif n == 1:
        return 1
    return fibonacci(n - 1) + fibonacci(n - 2)

def gcd(a, b):
    """Find Greatest Common Divisor using Euclidean algorithm."""
    while b:
        a, b = b, a % b
    return a

def statistics(numbers):
    """Calculate mean, median, and mode of a list."""
    n = len(numbers)
    mean = sum(numbers) / n

    sorted_nums = sorted(numbers)
    mid = n // 2
    median = sorted_nums[mid] if n % 2 else (sorted_nums[mid-1] + sorted_nums[mid]) / 2

    freq = {}
    for num in numbers:
        freq[num] = freq.get(num, 0) + 1
    mode = max(freq, key=freq.get)

    return {"mean": mean, "median": median, "mode": mode}

# Test all functions
print("Prime numbers up to 30:")
primes = [n for n in range(2, 31) if is_prime(n)]
print(primes)

print("\\nFirst 10 Fibonacci:")
fibs = [fibonacci(i) for i in range(10)]
print(fibs)

print(f"\\nGCD(48, 18) = {gcd(48, 18)}")

data = [4, 7, 2, 7, 1, 9, 7, 3, 8, 4]
stats = statistics(data)
print(f"\\nStats for {data}:")
for key, val in stats.items():
    print(f"  {key}: {val}")`,

    questions: [
      {
        text: "What keyword is used to send back a value from a function?",
        options: ["yield", "send", "return", "output"],
        correct: 2
      },
      {
        text: "What does *args allow in a function?",
        options: [
          "Only one argument",
          "Keyword arguments as a dict",
          "Any number of positional arguments",
          "Mandatory arguments"
        ],
        correct: 2
      },
      {
        text: "What is the base case in recursion used for?",
        options: [
          "To make the function faster",
          "To stop the recursion",
          "To handle errors",
          "To define default values"
        ],
        correct: 1
      },
      {
        text: "A variable created inside a function is:",
        options: [
          "Global by default",
          "Accessible everywhere",
          "Local to that function",
          "Permanent in memory"
        ],
        correct: 2
      }
    ],
    required_score: 3
  },

  // ═══════════════════════════════════════
  // TRACK 3: OBJECT-ORIENTED PROGRAMMING
  // ═══════════════════════════════════════

  {
    id: 11,
    track: "oop",
    title: "OOP — Classes & Objects",
    subtitle: "Modeling the real world in code",
    difficulty: "Intermediate",
    xp: 220,

    explanation: `
      <h3>🧱 What is Object-Oriented Programming?</h3>
      <p>OOP is a programming paradigm where you organize code around <strong>objects</strong> that combine data (attributes) and behavior (methods). Everything in Python is an object — numbers, strings, lists — they all have attributes and methods.</p>

      <h3>🏗️ Classes — The Blueprint</h3>
      <p>A <strong>class</strong> is a blueprint/template for creating objects. A <strong>object (instance)</strong> is a specific creation from that blueprint.</p>

      <p>Think: <code>Car</code> is the class (blueprint). <code>my_toyota</code> is an object (a specific car).</p>

      <h3>🔧 The __init__ Method</h3>
      <p>The <code>__init__</code> method is the <strong>constructor</strong> — it runs automatically when you create a new object. Use it to initialize the object's attributes.</p>

      <p><code>self</code> refers to the specific instance being created/used. It must be the first parameter of every instance method.</p>

      <h3>📦 Instance vs Class Attributes</h3>
      <p><strong>Instance attributes</strong> — unique to each object (defined with self in __init__)<br>
      <strong>Class attributes</strong> — shared by ALL instances (defined at class level)</p>

      <h3>🔒 Encapsulation</h3>
      <p>Hide internal details with naming conventions:<br>
      <code>_attribute</code> → "protected" (convention, still accessible)<br>
      <code>__attribute</code> → "private" (name-mangled, harder to access)</p>

      <h3>✨ Magic/Dunder Methods</h3>
      <p>Special methods with double underscores that Python calls automatically:</p>
      <div class="highlight-box" style="line-height:2; font-size:0.82rem;">
        __init__   → Constructor<br>
        __str__    → String representation (print())<br>
        __repr__   → Official representation<br>
        __len__    → Called by len()<br>
        __eq__     → Called by ==<br>
        __add__    → Called by +
      </div>
    `,

    example: `# Defining a class
class Student:
    school = "Python Academy"   # Class attribute
    
    def __init__(self, name, age, grade):
        self.name = name        # Instance attributes
        self.age = age
        self.grade = grade
        self.courses = []
    
    def enroll(self, course):
        self.courses.append(course)
        print(f"{self.name} enrolled in {course}")
    
    def get_info(self):
        return f"{self.name} (Age: {self.age}, Grade: {self.grade})"
    
    def __str__(self):
        return self.get_info()
    
    def __repr__(self):
        return f"Student('{self.name}', {self.age}, '{self.grade}')"

# Creating objects (instances)
student1 = Student("Ahmed", 20, "A")
student2 = Student("Sara", 22, "B+")

# Using the objects
print(student1)          # calls __str__
student1.enroll("Python")
student1.enroll("Math")
print(f"Courses: {student1.courses}")

# Class attribute is shared
print(Student.school)          # Python Academy
print(student1.school)         # Python Academy`,

    final_code: `# Bank Account System with OOP

class BankAccount:
    bank_name = "PyBank"
    total_accounts = 0
    
    def __init__(self, owner, account_number, initial_balance=0):
        self.owner = owner
        self.account_number = account_number
        self.__balance = initial_balance   # private attribute
        self.transactions = []
        BankAccount.total_accounts += 1
    
    def deposit(self, amount):
        if amount <= 0:
            raise ValueError("Deposit amount must be positive")
        self.__balance += amount
        self.transactions.append(("DEPOSIT", amount))
        print(f"Deposited ${amount:.2f}. New balance: ${self.__balance:.2f}")
    
    def withdraw(self, amount):
        if amount <= 0:
            raise ValueError("Withdrawal amount must be positive")
        if amount > self.__balance:
            print(f"Insufficient funds! Balance: ${self.__balance:.2f}")
            return False
        self.__balance -= amount
        self.transactions.append(("WITHDRAW", amount))
        print(f"Withdrawn ${amount:.2f}. New balance: ${self.__balance:.2f}")
        return True
    
    def get_balance(self):
        return self.__balance
    
    def print_statement(self):
        print(f"\\n=== Statement for {self.owner} ===")
        print(f"Account: {self.account_number}")
        for t_type, amount in self.transactions:
            sign = "+" if t_type == "DEPOSIT" else "-"
            print(f"  {t_type:10s} {sign}${amount:.2f}")
        print(f"Current Balance: ${self.__balance:.2f}")
    
    def __str__(self):
        return f"[{BankAccount.bank_name}] {self.owner}'s Account #{self.account_number}"

# Using the bank account
acc1 = BankAccount("Mahmoud", "ACC-001", 1000)
acc2 = BankAccount("Sara", "ACC-002", 500)

acc1.deposit(500)
acc1.withdraw(200)
acc1.withdraw(2000)    # Should fail
acc1.deposit(100)

acc1.print_statement()
print(f"\\nTotal accounts: {BankAccount.total_accounts}")`,

    questions: [
      {
        text: "What is the purpose of the __init__ method in a class?",
        options: [
          "To destroy the object",
          "To initialize the object's attributes when created",
          "To define class-level variables",
          "To make the class private"
        ],
        correct: 1
      },
      {
        text: "What does 'self' refer to inside a class method?",
        options: [
          "The class itself",
          "The parent class",
          "The specific instance (object) calling the method",
          "A global variable"
        ],
        correct: 2
      },
      {
        text: "What is the difference between class and instance attributes?",
        options: [
          "No difference",
          "Class attributes are shared by all instances; instance attributes are unique per object",
          "Instance attributes are faster",
          "Class attributes can only be numbers"
        ],
        correct: 1
      },
      {
        text: "Which dunder method is called when you use print() on an object?",
        options: ["__repr__", "__init__", "__str__", "__print__"],
        correct: 2
      }
    ],
    required_score: 3
  },

  {
    id: 12,
    track: "oop",
    title: "Inheritance & Polymorphism",
    subtitle: "Extending and customizing classes",
    difficulty: "Advanced",
    xp: 250,

    explanation: `
      <h3>🧬 Inheritance — Building on Existing Classes</h3>
      <p>Inheritance allows a new class (child/subclass) to inherit all the attributes and methods of an existing class (parent/superclass). This promotes code reuse and establishes a hierarchy.</p>

      <div class="highlight-box">class Dog(Animal):   # Dog INHERITS from Animal</div>

      <p>The child class gets everything from the parent, and can:</p>
      <ul style="margin: 0.5rem 0 1rem 1.5rem; color: var(--text-secondary);">
        <li>Add new attributes and methods</li>
        <li>Override (replace) parent methods</li>
        <li>Call parent methods using <code>super()</code></li>
      </ul>

      <h3>🔗 super() Function</h3>
      <p><code>super()</code> gives access to the parent class. Use it in __init__ to call the parent's constructor, ensuring proper initialization of inherited attributes.</p>

      <h3>🎭 Polymorphism</h3>
      <p>Polymorphism means "many forms." In OOP, it means different classes can have methods with the same name but different behavior. Python achieves this through <strong>method overriding</strong>.</p>

      <p>A key example: all shapes can calculate area, but each shape does it differently. Write one function that accepts any shape object and calls <code>.area()</code> — it works for all!</p>

      <h3>🏗️ Abstract Classes</h3>
      <p>An abstract class cannot be instantiated directly. It serves as a blueprint that child classes must implement. Use the <code>abc</code> module:</p>
      <div class="highlight-box" style="font-size:0.82rem;">from abc import ABC, abstractmethod</div>

      <h3>📐 MRO — Method Resolution Order</h3>
      <p>Python follows the C3 linearization algorithm to determine which method to call in complex inheritance chains. Use <code>ClassName.__mro__</code> to see the order.</p>
    `,

    example: `class Animal:
    def __init__(self, name, sound):
        self.name = name
        self.sound = sound
    
    def speak(self):
        return f"{self.name} says {self.sound}"
    
    def breathe(self):
        return f"{self.name} breathes air"

class Dog(Animal):
    def __init__(self, name, breed):
        super().__init__(name, "Woof")   # Call parent __init__
        self.breed = breed
    
    def fetch(self, item):
        return f"{self.name} fetches the {item}!"
    
    def speak(self):      # Override parent method
        return f"{self.name} barks loudly: WOOF WOOF!"

class Cat(Animal):
    def __init__(self, name, indoor):
        super().__init__(name, "Meow")
        self.indoor = indoor
    
    def speak(self):
        return f"{self.name} says softly: meow..."

# Polymorphism
animals = [Dog("Rex", "German Shepherd"), Cat("Luna", True)]

for animal in animals:
    print(animal.speak())   # Each calls its OWN speak()

dog = Dog("Rex", "German Shepherd")
print(isinstance(dog, Dog))     # True
print(isinstance(dog, Animal))  # True (because Dog IS-A Animal)`,

    final_code: `# Shape Hierarchy with Abstract Classes
from abc import ABC, abstractmethod
import math

class Shape(ABC):
    """Abstract base class for all shapes."""
    
    def __init__(self, color="white"):
        self.color = color
    
    @abstractmethod
    def area(self):
        """Every shape MUST implement this."""
        pass
    
    @abstractmethod
    def perimeter(self):
        pass
    
    def describe(self):
        return (f"{self.__class__.__name__} [{self.color}]\\n"
                f"  Area:      {self.area():.2f}\\n"
                f"  Perimeter: {self.perimeter():.2f}")

class Circle(Shape):
    def __init__(self, radius, color="blue"):
        super().__init__(color)
        self.radius = radius
    
    def area(self):
        return math.pi * self.radius ** 2
    
    def perimeter(self):
        return 2 * math.pi * self.radius

class Rectangle(Shape):
    def __init__(self, width, height, color="green"):
        super().__init__(color)
        self.width = width
        self.height = height
    
    def area(self):
        return self.width * self.height
    
    def perimeter(self):
        return 2 * (self.width + self.height)

class Triangle(Shape):
    def __init__(self, a, b, c, color="red"):
        super().__init__(color)
        self.a, self.b, self.c = a, b, c
    
    def area(self):
        s = self.perimeter() / 2
        return math.sqrt(s * (s-self.a) * (s-self.b) * (s-self.c))
    
    def perimeter(self):
        return self.a + self.b + self.c

# Polymorphism in action
shapes = [Circle(5), Rectangle(4, 6), Triangle(3, 4, 5)]

total_area = 0
for shape in shapes:
    print(shape.describe())
    print()
    total_area += shape.area()

print(f"Total area of all shapes: {total_area:.2f}")`,

    questions: [
      {
        text: "What does super() do in a child class?",
        options: [
          "Creates a copy of the parent class",
          "Gives access to parent class methods and attributes",
          "Makes the class abstract",
          "Checks the type of the object"
        ],
        correct: 1
      },
      {
        text: "What is method overriding?",
        options: [
          "Adding new methods to a parent class",
          "A child class providing its own implementation of a parent's method",
          "Calling two methods at the same time",
          "Deleting an inherited method"
        ],
        correct: 1
      },
      {
        text: "If class B inherits from A, isinstance(b_object, A) returns:",
        options: ["False", "Error", "True", "Depends on the methods"],
        correct: 2
      },
      {
        text: "What does @abstractmethod enforce?",
        options: [
          "The method runs faster",
          "Child classes must implement the method",
          "The method cannot be called",
          "The method is private"
        ],
        correct: 1
      }
    ],
    required_score: 3
  },

  // ═══════════════════════════════════════
  // TRACK 4: FILES, APIs & ERROR HANDLING
  // ═══════════════════════════════════════

  {
    id: 13,
    track: "files",
    title: "File Handling",
    subtitle: "Reading and writing files",
    difficulty: "Intermediate",
    xp: 190,

    explanation: `
      <h3>📂 Working with Files</h3>
      <p>Real programs need to store and retrieve data permanently. Python provides powerful built-in tools for reading and writing files.</p>

      <h3>🔑 Opening Files — open()</h3>
      <p>The <code>open()</code> function creates a file object. Always specify the mode:</p>
      <div class="highlight-box" style="line-height:2; font-size:0.82rem;">
        "r"  → Read (default). File must exist.<br>
        "w"  → Write. Creates file, ERASES if exists.<br>
        "a"  → Append. Creates if needed, adds to end.<br>
        "x"  → Exclusive create. Fails if file exists.<br>
        "rb" → Read binary (images, PDFs, etc.)<br>
        "r+" → Read and write
      </div>

      <h3>🔒 The with Statement (Context Manager)</h3>
      <p>ALWAYS use <code>with</code> to open files. It automatically closes the file when done, even if an error occurs. Never use bare <code>open()</code> without <code>with</code> in real code.</p>

      <div class="highlight-box" style="font-size:0.85rem;">
        with open("file.txt", "r") as f:<br>
        &nbsp;&nbsp;&nbsp;&nbsp;content = f.read()
      </div>

      <h3>📖 Reading Methods</h3>
      <div class="highlight-box" style="line-height:2; font-size:0.82rem;">
        f.read()          → Read entire file as string<br>
        f.read(n)         → Read n characters<br>
        f.readline()      → Read one line<br>
        f.readlines()     → Read all lines as list<br>
        for line in f:   → Iterate line by line (memory efficient)
      </div>

      <h3>📝 Writing Methods</h3>
      <div class="highlight-box" style="line-height:2; font-size:0.82rem;">
        f.write("text")   → Write string (no newline added)<br>
        f.writelines(lst) → Write list of strings
      </div>

      <h3>🗂️ The os and pathlib Modules</h3>
      <p>Use <code>os.path</code> or modern <code>pathlib.Path</code> to work with file paths, check if files exist, list directories, etc.</p>
    `,

    example: `# Writing to a file
with open("students.txt", "w") as f:
    f.write("Ahmed,85\\n")
    f.write("Sara,92\\n")
    f.write("Omar,78\\n")

# Reading entire file
with open("students.txt", "r") as f:
    content = f.read()
    print(content)

# Reading line by line (memory efficient)
with open("students.txt", "r") as f:
    for line in f:
        line = line.strip()   # Remove newline
        name, grade = line.split(",")
        print(f"Student: {name}, Grade: {grade}")

# Appending to file
with open("students.txt", "a") as f:
    f.write("Nour,95\\n")

# Working with JSON files
import json

data = {"students": [
    {"name": "Ahmed", "grade": 85},
    {"name": "Sara", "grade": 92}
]}

with open("data.json", "w") as f:
    json.dump(data, f, indent=2)

with open("data.json", "r") as f:
    loaded = json.load(f)
    print(loaded["students"][0]["name"])`,

    final_code: `# Student Records Manager with File I/O
import json
import os
from datetime import datetime

FILENAME = "student_records.json"

def load_records():
    if not os.path.exists(FILENAME):
        return {"students": [], "last_updated": None}
    with open(FILENAME, "r") as f:
        return json.load(f)

def save_records(data):
    data["last_updated"] = datetime.now().isoformat()
    with open(FILENAME, "w") as f:
        json.dump(data, f, indent=2)
    print(f"Records saved to {FILENAME}")

def add_student(data, name, grades):
    student = {
        "id": len(data["students"]) + 1,
        "name": name,
        "grades": grades,
        "average": sum(grades) / len(grades),
        "enrolled": datetime.now().strftime("%Y-%m-%d")
    }
    data["students"].append(student)
    return student

def generate_report(data):
    students = data["students"]
    if not students:
        print("No students found.")
        return
    
    print("\\n=== STUDENT REPORT ===")
    print(f"{'ID':4} {'Name':15} {'Average':10} {'Grade':6}")
    print("-" * 40)
    for s in sorted(students, key=lambda x: x["average"], reverse=True):
        avg = s["average"]
        grade = "A" if avg >= 90 else "B" if avg >= 80 else "C" if avg >= 70 else "D" if avg >= 60 else "F"
        print(f"{s['id']:4} {s['name']:15} {avg:10.1f} {grade:6}")

# Main program
records = load_records()
add_student(records, "Mahmoud", [88, 92, 85, 90])
add_student(records, "Sara",    [76, 82, 79, 88])
add_student(records, "Ali",     [95, 98, 92, 97])
save_records(records)
generate_report(records)`,

    questions: [
      {
        text: "What file mode creates a new file or ERASES existing content?",
        options: ['"a"', '"r"', '"w"', '"x"'],
        correct: 2
      },
      {
        text: "Why should you use 'with open()' instead of just 'open()'?",
        options: [
          "It's faster",
          "It automatically closes the file when done",
          "It prevents creating new files",
          "It only works for reading"
        ],
        correct: 1
      },
      {
        text: "What does f.readlines() return?",
        options: [
          "The first line of the file",
          "The entire file as one string",
          "A list of all lines",
          "The number of lines"
        ],
        correct: 2
      },
      {
        text: "What format is best for saving structured data like dictionaries and lists to a file?",
        options: ["txt", "json", "py", "dat"],
        correct: 1
      }
    ],
    required_score: 3
  },

  {
    id: 14,
    track: "files",
    title: "Exception Handling",
    subtitle: "Writing crash-proof programs",
    difficulty: "Intermediate",
    xp: 200,

    explanation: `
      <h3>💥 What are Exceptions?</h3>
      <p>An exception is an error that occurs during program execution. Without handling, exceptions crash your program. <strong>Exception handling</strong> lets you gracefully deal with errors and keep your program running.</p>

      <h3>🎯 Common Python Exceptions</h3>
      <div class="highlight-box" style="line-height:2; font-size:0.82rem;">
        ValueError     → Wrong value type (int("abc"))<br>
        TypeError      → Wrong type operation ("x" + 5)<br>
        ZeroDivisionError → Division by zero<br>
        FileNotFoundError → File doesn't exist<br>
        IndexError     → Index out of range<br>
        KeyError       → Dict key doesn't exist<br>
        AttributeError → Object doesn't have attribute<br>
        NameError      → Variable not defined<br>
        ImportError    → Module not found
      </div>

      <h3>🛡️ try/except/else/finally</h3>
      <div class="highlight-box" style="line-height:2; font-size:0.85rem;">
        try:<br>
        &nbsp;&nbsp;&nbsp;&nbsp;# risky code that might fail<br>
        except SpecificError:<br>
        &nbsp;&nbsp;&nbsp;&nbsp;# handle this specific error<br>
        except (TypeError, ValueError) as e:<br>
        &nbsp;&nbsp;&nbsp;&nbsp;# handle multiple errors, e is the exception object<br>
        else:<br>
        &nbsp;&nbsp;&nbsp;&nbsp;# runs ONLY if NO exception occurred<br>
        finally:<br>
        &nbsp;&nbsp;&nbsp;&nbsp;# ALWAYS runs, whether or not there was an error
      </div>

      <h3>🎨 Custom Exceptions</h3>
      <p>Create your own exception classes by inheriting from <code>Exception</code>. This makes your code more readable and allows callers to handle specific errors.</p>

      <h3>📡 Raising Exceptions</h3>
      <p>Use <code>raise</code> to deliberately throw an exception when something goes wrong. This communicates errors clearly to the code that calls your function.</p>
    `,

    example: `# Basic try/except
try:
    number = int(input("Enter a number: "))
    result = 10 / number
    print(f"Result: {result}")
except ValueError:
    print("Please enter a valid number!")
except ZeroDivisionError:
    print("Cannot divide by zero!")

# Catching the exception object
try:
    my_list = [1, 2, 3]
    print(my_list[10])
except IndexError as e:
    print(f"Error: {e}")

# else and finally
try:
    file = open("data.txt", "r")
    content = file.read()
except FileNotFoundError:
    print("File not found!")
else:
    print(f"Read {len(content)} characters")
finally:
    print("File operation complete")  # Always runs

# Custom exception
class InsufficientFundsError(Exception):
    def __init__(self, amount, balance):
        self.amount = amount
        self.balance = balance
        super().__init__(f"Cannot withdraw ${amount}. Balance: ${balance}")

def withdraw(balance, amount):
    if amount > balance:
        raise InsufficientFundsError(amount, balance)
    return balance - amount`,

    final_code: `# Robust Input Validator with Custom Exceptions

class ValidationError(Exception):
    pass

class AgeError(ValidationError):
    pass

class EmailError(ValidationError):
    pass

def validate_age(age_str):
    """Validate and return age from string."""
    try:
        age = int(age_str)
    except ValueError:
        raise AgeError(f"'{age_str}' is not a valid number")
    
    if age < 0 or age > 150:
        raise AgeError(f"Age {age} is out of realistic range")
    return age

def validate_email(email):
    """Basic email validation."""
    if "@" not in email:
        raise EmailError(f"'{email}' missing @ symbol")
    parts = email.split("@")
    if len(parts) != 2 or "." not in parts[1]:
        raise EmailError(f"'{email}' has invalid domain")
    return email.lower().strip()

def process_user(name, age_str, email):
    """Process user with full error handling."""
    errors = []
    
    try:
        age = validate_age(age_str)
    except AgeError as e:
        errors.append(f"Age error: {e}")
        age = None
    
    try:
        clean_email = validate_email(email)
    except EmailError as e:
        errors.append(f"Email error: {e}")
        clean_email = None
    
    if errors:
        print(f"\\n❌ Validation failed for '{name}':")
        for err in errors:
            print(f"   • {err}")
        return None
    
    return {"name": name, "age": age, "email": clean_email}

# Test cases
test_users = [
    ("Ahmed",    "25",  "ahmed@example.com"),
    ("Sara",     "abc", "sara@example.com"),
    ("Omar",     "30",  "invalid-email"),
    ("Mahmoud",  "200", "bad@email"),
]

for name, age, email in test_users:
    result = process_user(name, age, email)
    if result:
        print(f"\\n✅ Valid user: {result}")`,

    questions: [
      {
        text: "Which block ALWAYS runs in a try/except/finally, regardless of exceptions?",
        options: ["try", "except", "else", "finally"],
        correct: 3
      },
      {
        text: "What happens if you don't catch an exception?",
        options: [
          "Python ignores it",
          "The program continues normally",
          "The program crashes with a traceback",
          "Python automatically fixes it"
        ],
        correct: 2
      },
      {
        text: "Which exception is raised when you try to access dict['key'] that doesn't exist?",
        options: ["ValueError", "IndexError", "KeyError", "AttributeError"],
        correct: 2
      },
      {
        text: "How do you create a custom exception in Python?",
        options: [
          "class MyError(BaseException):",
          "class MyError(Exception):",
          "def MyError(Exception):",
          "exception MyError:"
        ],
        correct: 1
      }
    ],
    required_score: 3
  },

  {
    id: 15,
    track: "files",
    title: "APIs & HTTP Requests",
    subtitle: "Connecting to the internet world",
    difficulty: "Advanced",
    xp: 250,

    explanation: `
      <h3>🌐 What is an API?</h3>
      <p>An API (Application Programming Interface) is a way for programs to communicate with each other over the internet. Web APIs follow the HTTP protocol, where you send a <strong>request</strong> to a server and receive a <strong>response</strong> (usually JSON data).</p>

      <h3>📡 HTTP Methods</h3>
      <div class="highlight-box" style="line-height:2; font-size:0.82rem;">
        GET    → Retrieve data (no side effects)<br>
        POST   → Create/submit new data<br>
        PUT    → Replace existing data completely<br>
        PATCH  → Update part of existing data<br>
        DELETE → Remove data
      </div>

      <h3>📊 HTTP Status Codes</h3>
      <div class="highlight-box" style="line-height:2; font-size:0.82rem;">
        200 OK            → Success<br>
        201 Created       → Resource created<br>
        400 Bad Request   → Invalid request<br>
        401 Unauthorized  → Not logged in<br>
        403 Forbidden     → No permission<br>
        404 Not Found     → Resource doesn't exist<br>
        500 Server Error  → Something broke on server
      </div>

      <h3>🐍 The requests Library</h3>
      <p>Python's <code>requests</code> library makes HTTP calls simple. Install: <code>pip install requests</code></p>

      <div class="highlight-box" style="font-size:0.82rem;">
        import requests<br><br>
        response = requests.get(url, params={...}, headers={...})<br>
        response.status_code    # 200, 404, etc.<br>
        response.json()          # Parse JSON response<br>
        response.text            # Raw text response<br>
        response.raise_for_status()  # Raise exception if error
      </div>

      <h3>🔑 Authentication</h3>
      <p>Many APIs require authentication. Common methods:</p>
      <ul style="margin: 0.5rem 0 1rem 1.5rem; color: var(--text-secondary);">
        <li>API Key in headers: <code>headers={"Authorization": "Bearer YOUR_KEY"}</code></li>
        <li>Basic Auth: <code>requests.get(url, auth=("user", "pass"))</code></li>
        <li>OAuth2 tokens</li>
      </ul>
    `,

    example: `import requests
import json

# Simple GET request
url = "https://api.coindesk.com/v1/bpi/currentprice.json"
try:
    response = requests.get(url, timeout=10)
    response.raise_for_status()   # Raises error if not 200
    
    data = response.json()
    btc_usd = data["bpi"]["USD"]["rate"]
    print(f"Bitcoin price: ${btc_usd}")
    
except requests.exceptions.ConnectionError:
    print("No internet connection")
except requests.exceptions.Timeout:
    print("Request timed out")
except requests.exceptions.HTTPError as e:
    print(f"HTTP Error: {e}")

# GET with parameters
params = {"q": "python programming", "lang": "en", "max": 5}
response = requests.get("https://newsapi.example.com/v2/search",
                         params=params,
                         headers={"X-API-Key": "your_api_key"})

# POST request
payload = {"username": "testuser", "score": 95}
response = requests.post("https://api.example.com/scores",
                          json=payload,    # Automatically sets Content-Type header
                          headers={"Authorization": "Bearer TOKEN"})

if response.status_code == 201:
    print("Score submitted:", response.json())`,

    final_code: `# Weather & Joke App using Free APIs
import requests

def get_joke():
    """Fetch a random programming joke."""
    url = "https://official-joke-api.appspot.com/jokes/programming/random"
    try:
        response = requests.get(url, timeout=8)
        response.raise_for_status()
        joke_data = response.json()
        if isinstance(joke_data, list):
            joke = joke_data[0]
        else:
            joke = joke_data
        return f"Setup: {joke['setup']}\\nPunchline: {joke['punchline']}"
    except Exception as e:
        return f"Could not fetch joke: {e}"

def get_ip_info():
    """Get information about current IP location."""
    try:
        response = requests.get("https://ipapi.co/json/", timeout=8)
        response.raise_for_status()
        data = response.json()
        return {
            "ip": data.get("ip", "unknown"),
            "city": data.get("city", "unknown"),
            "country": data.get("country_name", "unknown"),
            "timezone": data.get("timezone", "unknown")
        }
    except Exception as e:
        return {"error": str(e)}

def get_activity():
    """Get a random boredom-busting activity."""
    try:
        response = requests.get("https://www.boredapi.com/api/activity", timeout=8)
        response.raise_for_status()
        data = response.json()
        return data.get("activity", "Go learn Python!")
    except Exception as e:
        return "Learn Python deeply!"

# Run the app
print("=== DAILY DASHBOARD ===\\n")

print("📍 YOUR LOCATION INFO:")
ip_info = get_ip_info()
for key, value in ip_info.items():
    print(f"  {key.capitalize()}: {value}")

print("\\n😄 PROGRAMMING JOKE:")
print(get_joke())

print("\\n🎯 ACTIVITY SUGGESTION:")
print(get_activity())`,

    questions: [
      {
        text: "What HTTP method is used to RETRIEVE data from an API?",
        options: ["POST", "PUT", "GET", "FETCH"],
        correct: 2
      },
      {
        text: "What status code means the request succeeded?",
        options: ["404", "500", "200", "301"],
        correct: 2
      },
      {
        text: "How do you parse the JSON response from a requests call?",
        options: [
          "response.text()",
          "json.loads(response)",
          "response.json()",
          "parse(response)"
        ],
        correct: 2
      },
      {
        text: "What does raise_for_status() do?",
        options: [
          "Always raises an exception",
          "Raises exception only if status code indicates an error",
          "Returns the status code",
          "Retries the request"
        ],
        correct: 1
      }
    ],
    required_score: 3
  },

  // ═══════════════════════════════════════
  // TRACK 5: PROJECTS
  // ═══════════════════════════════════════

  {
    id: 16,
    track: "projects",
    title: "Project: To-Do List App",
    subtitle: "Build a real command-line application",
    difficulty: "Intermediate",
    xp: 300,

    explanation: `
      <h3>🏗️ Building a Real Application</h3>
      <p>Now we combine everything we've learned to build a complete, functional To-Do List application. This project uses: classes, file I/O, exception handling, and a command-line interface.</p>

      <h3>📐 Architecture</h3>
      <p>We'll use a clean architecture with clear separation of concerns:</p>
      <ul style="margin: 0.5rem 0 1rem 1.5rem; color: var(--text-secondary);">
        <li><strong>Task class</strong> — represents a single task</li>
        <li><strong>TodoManager class</strong> — manages all tasks, handles storage</li>
        <li><strong>main() function</strong> — the user interface loop</li>
      </ul>

      <h3>🔑 Key Features to Implement</h3>
      <ul style="margin: 0.5rem 0 1rem 1.5rem; color: var(--text-secondary);">
        <li>Add tasks with title, priority, and due date</li>
        <li>Mark tasks as complete</li>
        <li>Delete tasks by ID</li>
        <li>Filter by status (pending/done) or priority</li>
        <li>Persist all data in JSON format</li>
        <li>Clean CLI menu interface</li>
      </ul>

      <h3>📊 Data Structure</h3>
      <p>Each task will be stored as a dictionary with:</p>
      <div class="highlight-box" style="font-size:0.82rem;">
        id, title, description, priority (1-3), due_date, completed, created_at
      </div>

      <h3>🧪 Good Programming Habits</h3>
      <ul style="margin: 0.5rem 0 1rem 1.5rem; color: var(--text-secondary);">
        <li>Write docstrings for all functions/methods</li>
        <li>Handle all edge cases (empty list, invalid input)</li>
        <li>Use meaningful variable names</li>
        <li>Keep functions small and focused (single responsibility)</li>
      </ul>
    `,

    example: `# Core Task class structure
from datetime import datetime
import json, os

class Task:
    def __init__(self, title, priority=2, description=""):
        self.id = None        # Set by TodoManager
        self.title = title
        self.description = description
        self.priority = priority  # 1=High, 2=Medium, 3=Low
        self.completed = False
        self.created_at = datetime.now().isoformat()
        self.completed_at = None
    
    def complete(self):
        self.completed = True
        self.completed_at = datetime.now().isoformat()
    
    def to_dict(self):
        return self.__dict__
    
    @classmethod
    def from_dict(cls, data):
        task = cls(data["title"])
        task.__dict__.update(data)
        return task
    
    def __str__(self):
        status = "✅" if self.completed else "⏳"
        priority_map = {1: "🔴 High", 2: "🟡 Medium", 3: "🟢 Low"}
        return (f"[{self.id}] {status} {self.title}\\n"
                f"     Priority: {priority_map[self.priority]}")`,

    final_code: `# Complete To-Do List Application
from datetime import datetime
import json, os, sys

class Task:
    def __init__(self, title, priority=2, description=""):
        self.id = None
        self.title = title
        self.description = description
        self.priority = priority
        self.completed = False
        self.created_at = datetime.now().isoformat()
        self.completed_at = None
    
    def complete(self):
        self.completed = True
        self.completed_at = datetime.now().isoformat()
    
    def to_dict(self): return self.__dict__
    
    @classmethod
    def from_dict(cls, data):
        task = cls.__new__(cls)
        task.__dict__.update(data)
        return task

class TodoManager:
    def __init__(self, filepath="todos.json"):
        self.filepath = filepath
        self.tasks = []
        self.next_id = 1
        self.load()
    
    def load(self):
        if os.path.exists(self.filepath):
            with open(self.filepath) as f:
                data = json.load(f)
                self.tasks = [Task.from_dict(t) for t in data.get("tasks", [])]
                self.next_id = data.get("next_id", 1)
    
    def save(self):
        with open(self.filepath, "w") as f:
            json.dump({"tasks": [t.to_dict() for t in self.tasks],
                       "next_id": self.next_id}, f, indent=2)
    
    def add(self, title, priority=2, description=""):
        task = Task(title, priority, description)
        task.id = self.next_id
        self.next_id += 1
        self.tasks.append(task)
        self.save()
        return task
    
    def complete(self, task_id):
        task = next((t for t in self.tasks if t.id == task_id), None)
        if task:
            task.complete(); self.save(); return True
        return False
    
    def delete(self, task_id):
        before = len(self.tasks)
        self.tasks = [t for t in self.tasks if t.id != task_id]
        if len(self.tasks) < before:
            self.save(); return True
        return False
    
    def get_pending(self):
        return sorted([t for t in self.tasks if not t.completed],
                       key=lambda t: t.priority)
    
    def get_completed(self): return [t for t in self.tasks if t.completed]

def display_tasks(tasks):
    if not tasks:
        print("  No tasks found."); return
    p = {1: "🔴", 2: "🟡", 3: "🟢"}
    for t in tasks:
        status = "✅" if t.completed else "⏳"
        print(f"  [{t.id:2d}] {status} {p[t.priority]} {t.title}")

def main():
    manager = TodoManager()
    while True:
        print("\\n╔══════════════════════╗")
        print("║  📝  TO-DO  MANAGER  ║")
        print("╚══════════════════════╝")
        print("1. Add task   2. Complete   3. Delete")
        print("4. Pending    5. Done       6. Exit")
        choice = input("Choice: ").strip()
        if choice == "1":
            title = input("Task title: ")
            pri = int(input("Priority (1=High, 2=Med, 3=Low): ") or "2")
            manager.add(title, pri)
            print("✅ Task added!")
        elif choice == "2":
            display_tasks(manager.get_pending())
            tid = int(input("Task ID to complete: "))
            print("✅ Done!" if manager.complete(tid) else "❌ Not found")
        elif choice == "3":
            display_tasks(manager.tasks)
            tid = int(input("Task ID to delete: "))
            print("🗑️  Deleted!" if manager.delete(tid) else "❌ Not found")
        elif choice == "4":
            print("\\n⏳ PENDING:"); display_tasks(manager.get_pending())
        elif choice == "5":
            print("\\n✅ DONE:"); display_tasks(manager.get_completed())
        elif choice == "6":
            print("Goodbye!"); break

if __name__ == "__main__":
    main()`,

    questions: [
      {
        text: "What is the main benefit of separating logic into classes (Task, TodoManager)?",
        options: [
          "It makes the code run faster",
          "Separation of concerns: each class has a clear, single responsibility",
          "It reduces the number of files",
          "Classes are required for file I/O"
        ],
        correct: 1
      },
      {
        text: "What does @classmethod and cls mean in from_dict(cls, data)?",
        options: [
          "A static method that takes the class itself as the first argument",
          "A method that takes an instance",
          "A method that takes a module",
          "A method that is automatically called"
        ],
        correct: 0
      },
      {
        text: "Why use JSON format to save the task data?",
        options: [
          "It's the fastest format",
          "It's human-readable and Python has built-in json module for it",
          "It compresses data efficiently",
          "It's required for file I/O"
        ],
        correct: 1
      },
      {
        text: "What does if __name__ == '__main__': do?",
        options: [
          "Runs the code only when the file is executed directly (not imported)",
          "Checks if the file has a main() function",
          "Prevents the program from running",
          "Required for all Python scripts"
        ],
        correct: 0
      }
    ],
    required_score: 3
  },

  {
    id: 17,
    track: "projects",
    title: "Project: Web Scraper",
    subtitle: "Extract data from websites",
    difficulty: "Advanced",
    xp: 350,

    explanation: `
      <h3>🕷️ What is Web Scraping?</h3>
      <p>Web scraping is the automated process of extracting data from websites. You download a web page's HTML and parse it to find the specific data you need.</p>

      <h3>📚 Libraries You'll Use</h3>
      <ul style="margin: 0.5rem 0 1rem 1.5rem; color: var(--text-secondary);">
        <li><strong>requests</strong> — Download web pages</li>
        <li><strong>BeautifulSoup4</strong> — Parse HTML (pip install beautifulsoup4)</li>
        <li><strong>lxml</strong> — Fast HTML/XML parser (optional, used by BS4)</li>
        <li><strong>pandas</strong> — Organize and save scraped data</li>
      </ul>

      <h3>🔍 BeautifulSoup Selectors</h3>
      <div class="highlight-box" style="line-height:2; font-size:0.82rem;">
        soup.find("div")              → First div<br>
        soup.find("div", class_="x") → First div with class x<br>
        soup.find_all("a")            → All anchor tags<br>
        soup.select("div.content p")  → CSS selector: all p inside div.content<br>
        element.text                  → Text content<br>
        element["href"]               → Get attribute value<br>
        element.get("href", "")       → Safe attribute access
      </div>

      <h3>⚠️ Ethics & Legality</h3>
      <p>ALWAYS check a website's <code>robots.txt</code> and Terms of Service before scraping. Respect rate limits (add delays between requests). Never scrape personal data or bypass authentication. Use official APIs when available.</p>

      <h3>🎯 Handling Dynamic Content</h3>
      <p>Some websites load content via JavaScript (like React/Vue apps). For these, BeautifulSoup won't work — you need <strong>Selenium</strong> or <strong>Playwright</strong> which control a real browser.</p>
    `,

    example: `import requests
from bs4 import BeautifulSoup
import time

def scrape_page(url, headers=None):
    """Download and parse a web page."""
    default_headers = {
        "User-Agent": "Mozilla/5.0 (Educational Scraper)"
    }
    if headers:
        default_headers.update(headers)
    
    try:
        response = requests.get(url, headers=default_headers, timeout=10)
        response.raise_for_status()
        return BeautifulSoup(response.text, "html.parser")
    except Exception as e:
        print(f"Error fetching {url}: {e}")
        return None

def scrape_quotes():
    """Scrape quotes from quotes.toscrape.com (a practice site)."""
    quotes = []
    page = 1
    
    while page <= 3:   # Limit to 3 pages
        url = f"http://quotes.toscrape.com/page/{page}/"
        soup = scrape_page(url)
        if not soup: break
        
        for quote_div in soup.select("div.quote"):
            text = quote_div.select_one("span.text").text
            author = quote_div.select_one("small.author").text
            tags = [t.text for t in quote_div.select("a.tag")]
            quotes.append({"text": text, "author": author, "tags": tags})
        
        page += 1
        time.sleep(1)   # Be polite!
    
    return quotes

quotes = scrape_quotes()
for q in quotes[:3]:
    print(f"\\n{q['text'][:80]}...")
    print(f"  — {q['author']}")
    print(f"  Tags: {', '.join(q['tags'][:3])}")`,

    final_code: `# Book Scraper — quotes.toscrape.com/books equivalent
import requests
from bs4 import BeautifulSoup
import json, time, csv

BASE_URL = "http://books.toscrape.com"

RATING_MAP = {"One": 1, "Two": 2, "Three": 3, "Four": 4, "Five": 5}

def get_soup(url):
    headers = {"User-Agent": "Mozilla/5.0 (Educational scraper)"}
    try:
        r = requests.get(url, headers=headers, timeout=10)
        r.raise_for_status()
        return BeautifulSoup(r.text, "html.parser")
    except Exception as e:
        print(f"Error: {e}")
        return None

def scrape_books(max_pages=3):
    books = []
    for page in range(1, max_pages + 1):
        url = f"{BASE_URL}/catalogue/page-{page}.html"
        print(f"Scraping page {page}...")
        soup = get_soup(url)
        if not soup: break
        
        for article in soup.select("article.product_pod"):
            title = article.h3.a["title"]
            price_str = article.select_one("p.price_color").text
            price = float(price_str.replace("Â£", "").replace("£","").strip())
            rating_class = article.select_one("p.star-rating")["class"][1]
            rating = RATING_MAP.get(rating_class, 0)
            availability = "In stock" in article.select_one("p.availability").text
            
            books.append({
                "title": title,
                "price": price,
                "rating": rating,
                "available": availability
            })
        
        time.sleep(0.5)  # Polite delay
    
    return books

def analyze_books(books):
    if not books: return
    
    prices = [b["price"] for b in books]
    ratings = [b["rating"] for b in books]
    
    print(f"\\n=== ANALYSIS ===")
    print(f"Total books:    {len(books)}")
    print(f"Average price:  £{sum(prices)/len(prices):.2f}")
    print(f"Price range:    £{min(prices)} - £{max(prices)}")
    print(f"Average rating: {sum(ratings)/len(ratings):.1f}/5")
    print(f"In stock:       {sum(1 for b in books if b['available'])}")
    
    print("\\nTop 5 highest rated:")
    top = sorted(books, key=lambda b: (-b["rating"], b["price"]))[:5]
    for b in top:
        stars = "★" * b["rating"] + "☆" * (5 - b["rating"])
        print(f"  {stars} £{b['price']:6.2f} - {b['title'][:50]}")

def save_to_csv(books, filename="books.csv"):
    if not books: return
    with open(filename, "w", newline="", encoding="utf-8") as f:
        writer = csv.DictWriter(f, fieldnames=books[0].keys())
        writer.writeheader()
        writer.writerows(books)
    print(f"\\nSaved {len(books)} books to {filename}")

books = scrape_books(max_pages=2)
analyze_books(books)
save_to_csv(books)`,

    questions: [
      {
        text: "What library is used to parse HTML in Python web scraping?",
        options: ["requests", "BeautifulSoup4", "selenium", "html5lib"],
        correct: 1
      },
      {
        text: "What does soup.select('div.header p') do?",
        options: [
          "Finds the first div",
          "Finds all p elements inside elements with class header",
          "Creates a new HTML element",
          "Modifies the HTML"
        ],
        correct: 1
      },
      {
        text: "Why should you add time.sleep() between scraping requests?",
        options: [
          "To make the code run faster",
          "To be respectful of the server and avoid being blocked",
          "Required by Python",
          "To save memory"
        ],
        correct: 1
      },
      {
        text: "When does BeautifulSoup NOT work for scraping?",
        options: [
          "On large websites",
          "When the site uses HTTPS",
          "When content is loaded dynamically via JavaScript",
          "When the HTML has errors"
        ],
        correct: 2
      }
    ],
    required_score: 3
  },

  {
    id: 18,
    track: "projects",
    title: "Project: Data Analysis with Pandas",
    subtitle: "Analyze real data professionally",
    difficulty: "Advanced",
    xp: 400,

    explanation: `
      <h3>📊 What is Pandas?</h3>
      <p>Pandas is the most important library for data analysis in Python. It provides two powerful data structures: <strong>Series</strong> (1D) and <strong>DataFrame</strong> (2D table), with hundreds of methods for reading, cleaning, analyzing, and transforming data.</p>

      <p>Install: <code>pip install pandas numpy matplotlib seaborn</code></p>

      <h3>🗂️ DataFrame Basics</h3>
      <p>A DataFrame is like a spreadsheet in code — rows and columns, where each column is a Series:</p>
      <div class="highlight-box" style="font-size:0.82rem;">
        df = pd.read_csv("data.csv")    # Load data<br>
        df.head(5)                      # First 5 rows<br>
        df.info()                       # Column types & nulls<br>
        df.describe()                   # Statistics<br>
        df.shape                        # (rows, columns)
      </div>

      <h3>🔍 Selecting Data</h3>
      <div class="highlight-box" style="line-height:2; font-size:0.82rem;">
        df["column"]           → Single column (Series)<br>
        df[["col1", "col2"]]   → Multiple columns<br>
        df[df["age"] > 18]     → Filter rows by condition<br>
        df.loc[row, col]       → Label-based selection<br>
        df.iloc[0, 1]          → Integer position selection
      </div>

      <h3>🧹 Data Cleaning</h3>
      <div class="highlight-box" style="line-height:2; font-size:0.82rem;">
        df.dropna()            → Remove rows with NaN<br>
        df.fillna(value)       → Replace NaN with value<br>
        df.drop_duplicates()   → Remove duplicate rows<br>
        df["col"].astype(int)  → Convert type<br>
        df["col"].str.strip()  → Clean string columns
      </div>

      <h3>📈 Aggregation & Grouping</h3>
      <div class="highlight-box" style="line-height:2; font-size:0.82rem;">
        df.groupby("category")["value"].mean()<br>
        df.pivot_table(values, index, columns, aggfunc)<br>
        df.agg({"col": ["mean", "min", "max"]})
      </div>
    `,

    example: `import pandas as pd
import numpy as np

# Create a DataFrame
data = {
    "name": ["Ahmed", "Sara", "Omar", "Fatima", "Ali"],
    "age": [25, 30, 22, 28, 35],
    "salary": [50000, 80000, 45000, 72000, 95000],
    "department": ["IT", "HR", "IT", "Finance", "IT"],
    "years": [3, 7, 1, 5, 10]
}
df = pd.DataFrame(data)

# Basic exploration
print(df.head())
print(df.describe())
print(df.info())

# Filtering
it_staff = df[df["department"] == "IT"]
high_earners = df[df["salary"] > 60000]
print(it_staff[["name", "salary"]])

# Aggregation by group
dept_stats = df.groupby("department").agg({
    "salary": ["mean", "max", "count"],
    "years": "mean"
})
print(dept_stats)

# Adding calculated columns
df["salary_per_year"] = df["salary"] / df["years"]
df["grade"] = pd.cut(df["salary"], 
                      bins=[0, 50000, 75000, 100000],
                      labels=["Junior", "Mid", "Senior"])
print(df[["name", "salary", "grade"]])`,

    final_code: `# Sales Data Analysis System
import pandas as pd
import numpy as np
from datetime import datetime, timedelta
import random

# Generate synthetic sales data
random.seed(42)
np.random.seed(42)

n_records = 200
regions = ["North", "South", "East", "West"]
products = ["Laptop", "Phone", "Tablet", "Monitor", "Keyboard"]
reps = [f"Rep_{i:02d}" for i in range(1, 11)]

start_date = datetime(2024, 1, 1)
dates = [start_date + timedelta(days=random.randint(0, 364)) for _ in range(n_records)]

sales_data = {
    "date": dates,
    "region": np.random.choice(regions, n_records),
    "product": np.random.choice(products, n_records),
    "sales_rep": np.random.choice(reps, n_records),
    "units": np.random.randint(1, 20, n_records),
    "unit_price": np.random.choice([999, 699, 449, 299, 79], n_records),
    "discount": np.random.uniform(0, 0.3, n_records).round(2),
}

df = pd.DataFrame(sales_data)
df["date"] = pd.to_datetime(df["date"])
df["month"] = df["date"].dt.strftime("%Y-%m")
df["revenue"] = df["units"] * df["unit_price"] * (1 - df["discount"])
df["revenue"] = df["revenue"].round(2)

# ANALYSIS
print("=" * 50)
print("          SALES ANALYSIS REPORT")
print("=" * 50)

print(f"\\nTotal Records: {len(df):,}")
print(f"Total Revenue: ${df['revenue'].sum():,.2f}")
print(f"Avg Deal Size: ${df['revenue'].mean():,.2f}")
print(f"Date Range:    {df['date'].min().date()} to {df['date'].max().date()}")

print("\\n--- Revenue by Region ---")
region_rev = df.groupby("region")["revenue"].agg(["sum", "mean", "count"])
region_rev.columns = ["Total", "Average", "Deals"]
region_rev["Total"] = region_rev["Total"].map("${:,.0f}".format)
print(region_rev.to_string())

print("\\n--- Top 3 Products by Revenue ---")
product_rev = df.groupby("product")["revenue"].sum().sort_values(ascending=False)
for product, rev in product_rev.head(3).items():
    pct = rev / df["revenue"].sum() * 100
    print(f"  {product:12s} ${rev:>10,.2f}  ({pct:.1f}%)")

print("\\n--- Top Sales Reps ---")
rep_perf = df.groupby("sales_rep").agg(
    total_revenue=("revenue", "sum"),
    deals=("revenue", "count"),
    avg_deal=("revenue", "mean")
).sort_values("total_revenue", ascending=False).head(5)
print(rep_perf.to_string(float_format=lambda x: f"${x:,.0f}"))

print("\\n--- Monthly Revenue Trend ---")
monthly = df.groupby("month")["revenue"].sum()
for month, rev in monthly.items():
    bar = "█" * int(rev / monthly.max() * 20)
    print(f"  {month}  {bar:<20} ${rev:>10,.0f}")`,

    questions: [
      {
        text: "What Pandas method loads a CSV file into a DataFrame?",
        options: ["pd.open_csv()", "pd.read_csv()", "pd.load_csv()", "pd.import_csv()"],
        correct: 1
      },
      {
        text: "How do you filter a DataFrame for rows where age > 18?",
        options: [
          "df.filter(age > 18)",
          "df[df['age'] > 18]",
          "df.where('age > 18')",
          "df.select(age > 18)"
        ],
        correct: 1
      },
      {
        text: "What does df.groupby('dept')['salary'].mean() return?",
        options: [
          "The mean of all salaries",
          "Mean salary for each unique department",
          "A list of departments",
          "The department with highest salary"
        ],
        correct: 1
      },
      {
        text: "What does df.dropna() do?",
        options: [
          "Removes the entire DataFrame",
          "Removes columns with null values",
          "Removes rows that contain any NaN values",
          "Fills null values with zeros"
        ],
        correct: 2
      }
    ],
    required_score: 3
  }
];

export const TRACKS = {
  basics:   { name: "Python Basics",       color: "#00d4ff", icon: "🔵" },
  logic:    { name: "Logic & Control",     color: "#00ff88", icon: "🟢" },
  oop:      { name: "Object-Oriented",     color: "#a78bfa", icon: "🟣" },
  files:    { name: "Files, APIs & Errors",color: "#ff6b35", icon: "🟠" },
  projects: { name: "Real Projects",       color: "#ffd700", icon: "🟡" },
};

export const TOTAL_LESSONS = LESSONS.length;
