const pythonTopics = [
  {
    id: "print-basics",
    level: "Beginner",
    title: "1. Print & Basic Output",
    description:
      "Start with the easiest Python command: print() for words, numbers, and simple lines.",
    estimatedTime: "15 mins",
    lessons: [
      {
        id: "print-hello",
        title: "Using print() for Words",
        summary: "Show any message on the screen using print() and quotes.",
        explanation:
          "print() displays words or numbers on the screen. Always put words inside quotes like \"Hello\".",
        codeExample: `print("Hello, Python!")\nprint("Welcome to coding")\nprint('Single quotes work too')`,
        expectedOutput: `Hello, Python!\nWelcome to coding\nSingle quotes work too`,
        keyTakeaways: [
          "Put text inside \"double\" or 'single' quotes.",
          "Write print in all lowercase letters.",
          "Each print() shows a new line on the screen."
        ]
      },
      {
        id: "print-numbers",
        title: "Printing Numbers & Simple Math",
        summary: "Print numbers directly or let Python calculate inside print().",
        explanation:
          "Numbers do not need quotes. You can print a number or do simple math like + and - right inside print().",
        codeExample: `print(10)\nprint(5 + 3)\nprint("Score:", 20)`,
        expectedOutput: `10\n8\nScore: 20`,
        keyTakeaways: [
          "print(5 + 3) prints 8.",
          "print(\"5 + 3\") prints the text 5 + 3.",
          "Use a comma to print text and a number together."
        ]
      }
    ],
    quiz: [
      {
        id: "q-print-1",
        question: "Which line prints Hello on the screen?",
        options: [
          "print(\"Hello\")",
          "show(\"Hello\")",
          "Print(\"Hello\")",
          "write(\"Hello\")"
        ],
        correctIndex: 0,
        explanation: "Python uses lowercase print() to display output."
      },
      {
        id: "q-print-2",
        question: "What does print(2 + 5) display?",
        options: ["2 + 5", "25", "7", "Error"],
        correctIndex: 2,
        explanation: "Without quotes, Python adds 2 and 5 and prints 7."
      },
      {
        id: "q-print-3",
        question: "What does print(\"2 + 5\") display?",
        options: ["7", "2 + 5", "25", "Nothing"],
        correctIndex: 1,
        explanation: "Because of the quotes, Python prints the exact text 2 + 5."
      },
      {
        id: "q-print-4",
        question: "Which symbol starts a comment that Python ignores?",
        options: ["//", "#", "--", "**"],
        correctIndex: 1,
        explanation: "In Python, # starts a single-line comment."
      },
      {
        id: "q-print-5",
        question: "Which of these is a valid way to print Hi?",
        options: ["print('Hi')", "print(Hi)", "echo('Hi')", "say(\"Hi\")"],
        correctIndex: 0,
        explanation: "Both single quotes 'Hi' and double quotes \"Hi\" work in Python."
      },
      {
        id: "q-print-6",
        question: "What does print(\"Age:\", 12) output?",
        options: ["Age:12", "Age: 12", "12 Age:", "Error"],
        correctIndex: 1,
        explanation: "A comma inside print() automatically puts a space between items."
      },
      {
        id: "q-print-7",
        question: "What happens if you write PRINT(\"Hi\") in uppercase?",
        options: [
          "It prints HI",
          "It prints Hi",
          "Python gives an error because print must be lowercase",
          "It prints twice"
        ],
        correctIndex: 2,
        explanation: "Python is case-sensitive, so print must be lowercase."
      },
      {
        id: "q-print-8",
        question: "What does print(10 - 4) show?",
        options: ["6", "10 - 4", "14", "4"],
        correctIndex: 0,
        explanation: "Python subtracts 4 from 10 and prints 6."
      },
      {
        id: "q-print-9",
        question: "How many lines will two print() statements show?",
        options: ["1 line", "2 lines", "0 lines", "3 lines"],
        correctIndex: 1,
        explanation: "Each print() moves to a new line automatically."
      },
      {
        id: "q-print-10",
        question: "What does print(\"\") print?",
        options: ["\"\"", "A blank empty line", "0", "Error"],
        correctIndex: 1,
        explanation: "An empty string inside print() outputs a blank line."
      }
    ],
    tasks: [
      {
        id: "task-print-1",
        title: "Print Your Greeting",
        difficulty: "Easy",
        prompt: "Print `\"Hello, World!\"` and then print `10 + 5` on the next line.",
        starterCode: `# Write two print lines below\n`,
        requiredPatterns: ["print(", "Hello", "10 + 5"],
        hint: "Write print(\"Hello, World!\") on line 1 and print(10 + 5) on line 2.",
        solutionCode: `print("Hello, World!")\nprint(10 + 5)`,
        expectedOutput: "Hello, World!\n15"
      },
      {
        id: "task-print-2",
        title: "Print Your Name",
        difficulty: "Easy",
        prompt: "Print `\"My name is\"` and your name using `print()`.",
        starterCode: `# Print My name is Alex\n`,
        requiredPatterns: ["print(", "My name is"],
        hint: "Use quotes inside print: print(\"My name is Alex\").",
        solutionCode: `print("My name is Alex")`,
        expectedOutput: "My name is Alex"
      },
      {
        id: "task-print-3",
        title: "Print Two Lines",
        difficulty: "Easy",
        prompt: "Use two `print()` lines to show `\"Line 1\"` and `\"Line 2\"`.",
        starterCode: `# Print Line 1 and Line 2\n`,
        requiredPatterns: ["print(", "Line 1", "Line 2"],
        hint: "Write print(\"Line 1\") and then print(\"Line 2\").",
        solutionCode: `print("Line 1")\nprint("Line 2")`,
        expectedOutput: "Line 1\nLine 2"
      },
      {
        id: "task-print-4",
        title: "Print Simple Subtraction",
        difficulty: "Easy",
        prompt: "Print the result of `20 - 8` without quotes.",
        starterCode: `# Print 20 - 8\n`,
        requiredPatterns: ["print(", "20 - 8"],
        hint: "Write print(20 - 8).",
        solutionCode: `print(20 - 8)`,
        expectedOutput: "12"
      },
      {
        id: "task-print-5",
        title: "Print Text and Number",
        difficulty: "Easy",
        prompt: "Print `\"Score:\"` and `50` together separated by a comma.",
        starterCode: `# Print Score: and 50\n`,
        requiredPatterns: ["print(", "Score:", ",", "50"],
        hint: "Write print(\"Score:\", 50).",
        solutionCode: `print("Score:", 50)`,
        expectedOutput: "Score: 50"
      },
      {
        id: "task-print-6",
        title: "Print Single Quotes",
        difficulty: "Easy",
        prompt: "Print `'Python is fun'` using single quotes.",
        starterCode: `# Use single quotes inside print()\n`,
        requiredPatterns: ["print(", "'Python is fun'"],
        hint: "Write print('Python is fun').",
        solutionCode: `print('Python is fun')`,
        expectedOutput: "Python is fun"
      },
      {
        id: "task-print-7",
        title: "Print Multiplication",
        difficulty: "Easy",
        prompt: "Print the result of `4 * 5`.",
        starterCode: `# Print 4 * 5\n`,
        requiredPatterns: ["print(", "4 * 5"],
        hint: "Write print(4 * 5).",
        solutionCode: `print(4 * 5)`,
        expectedOutput: "20"
      },
      {
        id: "task-print-8",
        title: "Print a Star Line",
        difficulty: "Easy",
        prompt: "Print five stars `\"*****\"` using `print()`.",
        starterCode: `# Print five stars\n`,
        requiredPatterns: ["print(", "*****"],
        hint: "Write print(\"*****\").",
        solutionCode: `print("*****")`,
        expectedOutput: "*****"
      },
      {
        id: "task-print-9",
        title: "Add a Comment and Print",
        difficulty: "Easy",
        prompt: "Write a `#` comment on line 1, and `print(\"Done\")` on line 2.",
        starterCode: ``,
        requiredPatterns: ["#", "print(", "Done"],
        hint: "Write # My first comment on line 1 and print(\"Done\") on line 2.",
        solutionCode: `# My first comment\nprint("Done")`,
        expectedOutput: "Done"
      },
      {
        id: "task-print-10",
        title: "Print Three Numbers",
        difficulty: "Easy",
        prompt: "Print `1`, `2`, and `3` in one `print()` separated by commas.",
        starterCode: `# Print 1, 2, 3\n`,
        requiredPatterns: ["print(", "1", "2", "3", ","],
        hint: "Write print(1, 2, 3).",
        solutionCode: `print(1, 2, 3)`,
        expectedOutput: "1 2 3"
      }
    ],
    debugs: [
      {
        id: "debug-print-1",
        title: "Forgot Quotes in print()",
        buggyCode: `print(Welcome)`,
        errorMessage: "NameError: name 'Welcome' is not defined",
        question: "How do you fix this error?",
        options: [
          "Put quotes around Welcome: print(\"Welcome\")",
          "Change print to Print",
          "Remove the parentheses",
          "Add a semicolon ;"
        ],
        correctIndex: 0,
        fixedCode: `print("Welcome")`,
        explanation: "Words in print() must be inside quotes like \"Welcome\"."
      },
      {
        id: "debug-print-2",
        title: "Uppercase Print Function",
        buggyCode: `Print("Hello")`,
        errorMessage: "NameError: name 'Print' is not defined",
        question: "Why did Python reject Print(\"Hello\")?",
        options: [
          "print must be all lowercase: print(\"Hello\")",
          "Hello needs single quotes",
          "Remove parentheses",
          "Add # before Print"
        ],
        correctIndex: 0,
        fixedCode: `print("Hello")`,
        explanation: "Python is case-sensitive, so Print is not the same as print."
      },
      {
        id: "debug-print-3",
        title: "Missing Closing Quote",
        buggyCode: `print("Good morning)`,
        errorMessage: "SyntaxError: unterminated string literal",
        question: "What is missing on this line?",
        options: [
          "A closing quote \" before the )",
          "A colon at the end",
          "A second print",
          "Square brackets"
        ],
        correctIndex: 0,
        fixedCode: `print("Good morning")`,
        explanation: "Every opening quote must have a matching closing quote."
      },
      {
        id: "debug-print-4",
        title: "Missing Closing Parenthesis",
        buggyCode: `print("Hi there"`,
        errorMessage: "SyntaxError: '(' was never closed",
        question: "How do you fix this line?",
        options: [
          "Add ) at the end: print(\"Hi there\")",
          "Remove the quotes",
          "Add a colon :",
          "Use curly braces {}"
        ],
        correctIndex: 0,
        fixedCode: `print("Hi there")`,
        explanation: "Every opening ( must be closed with )."
      },
      {
        id: "debug-print-5",
        title: "Mismatched Quotes",
        buggyCode: `print("Python')`,
        errorMessage: "SyntaxError: unterminated string literal",
        question: "Why does \"Python' fail?",
        options: [
          "It starts with \" and ends with '; use matching quotes like \"Python\"",
          "Python cannot be printed",
          "Single quotes are illegal",
          "You need a comma"
        ],
        correctIndex: 0,
        fixedCode: `print("Python")`,
        explanation: "Start and end a string with the same kind of quote."
      },
      {
        id: "debug-print-6",
        title: "Missing Comma in print()",
        buggyCode: `print("Age:" 15)`,
        errorMessage: "SyntaxError: invalid syntax",
        question: "How do you print text and a number together?",
        options: [
          "Add a comma between them: print(\"Age:\", 15)",
          "Remove 15",
          "Use Print instead",
          "Remove quotes"
        ],
        correctIndex: 0,
        fixedCode: `print("Age:", 15)`,
        explanation: "Items inside print() must be separated by commas."
      },
      {
        id: "debug-print-7",
        title: "Extra Space Before print()",
        buggyCode: `  print("Start")`,
        errorMessage: "IndentationError: unexpected indent",
        question: "Why did Python raise IndentationError?",
        options: [
          "Top-level lines cannot start with extra spaces; remove the leading spaces.",
          "Start needs single quotes.",
          "print needs a colon.",
          "Spaces are forbidden inside quotes."
        ],
        correctIndex: 0,
        fixedCode: `print("Start")`,
        explanation: "Do not put spaces at the start of a normal line unless it is inside if/for/def."
      },
      {
        id: "debug-print-8",
        title: "Wrong Comment Symbol",
        buggyCode: `// This is a note\nprint("Hi")`,
        errorMessage: "SyntaxError: invalid syntax",
        question: "How do you write a comment in Python?",
        options: [
          "Use # instead of //: # This is a note",
          "Put quotes around //",
          "Use -- instead of //",
          "Comments go inside print()"
        ],
        correctIndex: 0,
        fixedCode: `# This is a note\nprint("Hi")`,
        explanation: "Python uses # for comments, not //."
      },
      {
        id: "debug-print-9",
        title: "Quotes Around Math Expression",
        buggyCode: `print("3 + 4")`,
        errorMessage: "Output Bug: prints '3 + 4' instead of 7",
        question: "Why did it print 3 + 4 instead of 7?",
        options: [
          "Quotes turn 3 + 4 into plain text; remove quotes: print(3 + 4)",
          "Python cannot add inside print()",
          "Use * instead of +",
          "Use Print instead"
        ],
        correctIndex: 0,
        fixedCode: `print(3 + 4)`,
        explanation: "Remove the quotes when you want Python to calculate math."
      },
      {
        id: "debug-print-10",
        title: "Using echo Instead of print",
        buggyCode: `echo("Hello")`,
        errorMessage: "NameError: name 'echo' is not defined",
        question: "What is the right function name in Python?",
        options: [
          "Change echo to print: print(\"Hello\")",
          "Change echo to say",
          "Put echo in quotes",
          "Add a colon"
        ],
        correctIndex: 0,
        fixedCode: `print("Hello")`,
        explanation: "In Python, the output command is always print()."
      }
    ]
  },
  {
    id: "variables-math",
    level: "Beginner",
    title: "2. Variables & Simple Math",
    description:
      "Save values in simple named boxes (variables) and do easy calculator math.",
    estimatedTime: "15 mins",
    lessons: [
      {
        id: "vars-boxes",
        title: "Saving Values in Variables",
        summary: "Store a name or number in a variable using =.",
        explanation:
          "A variable holds a value so you can reuse it. Put the name on the left and the value on the right: age = 15.",
        codeExample: `name = "Sam"\nage = 15\nprint(name)\nprint(age)`,
        expectedOutput: `Sam\n15`,
        keyTakeaways: [
          "Use = to store a value in a variable.",
          "Text needs quotes (\"Sam\"), numbers do not (15).",
          "You can update a variable anytime: age = 16."
        ]
      },
      {
        id: "vars-math",
        title: "Basic Calculator Math",
        summary: "Use +, -, *, and / with variables.",
        explanation:
          "You can add, subtract, multiply, and divide variables just like numbers.",
        codeExample: `a = 8\nb = 2\nprint(a + b)\nprint(a * b)\nprint(a / b)`,
        expectedOutput: `10\n16\n4.0`,
        keyTakeaways: [
          "+ adds, - subtracts, * multiplies, / divides.",
          "You can save the answer: total = a + b.",
          "Variable names cannot start with a number (use score1, not 1score)."
        ]
      }
    ],
    quiz: [
      {
        id: "q-vars-1",
        question: "How do you save the number 20 in a variable called score?",
        options: ["score = 20", "20 = score", "score == 20", "let score 20"],
        correctIndex: 0,
        explanation: "Write variable_name = value, so score = 20."
      },
      {
        id: "q-vars-2",
        question: "What does x = 4; y = 3; print(x * y) output?",
        options: ["7", "12", "43", "1"],
        correctIndex: 1,
        explanation: "* multiplies numbers in Python, so 4 * 3 equals 12."
      },
      {
        id: "q-vars-3",
        question: "Which variable name is NOT allowed in Python?",
        options: ["user_age", "score1", "1score", "myName"],
        correctIndex: 2,
        explanation: "Variable names cannot start with a digit like 1score."
      },
      {
        id: "q-vars-4",
        question: "If x = 5 and then we write x = 9, what does print(x) show?",
        options: ["5", "9", "59", "14"],
        correctIndex: 1,
        explanation: "The new assignment x = 9 replaces the old value 5."
      },
      {
        id: "q-vars-5",
        question: "Which operator is used for division in Python?",
        options: ["\\", "/", "%", "div"],
        correctIndex: 1,
        explanation: "The forward slash / divides two numbers."
      },
      {
        id: "q-vars-6",
        question: "What type of value is \"25\" (inside quotes)?",
        options: ["Integer (number)", "String (text)", "Boolean", "List"],
        correctIndex: 1,
        explanation: "Anything inside quotes is a string (text)."
      },
      {
        id: "q-vars-7",
        question: "What is the output of a = 10; b = 4; print(a - b)?",
        options: ["6", "14", "40", "-6"],
        correctIndex: 0,
        explanation: "10 - 4 equals 6."
      },
      {
        id: "q-vars-8",
        question: "Which symbol adds two numbers?",
        options: ["+", "&", "*", "^"],
        correctIndex: 0,
        explanation: "The plus sign + adds numbers."
      },
      {
        id: "q-vars-9",
        question: "What does score = 10; score = score + 5; print(score) output?",
        options: ["10", "5", "15", "score + 5"],
        correctIndex: 2,
        explanation: "Python adds 10 + 5 = 15 and saves 15 back into score."
      },
      {
        id: "q-vars-10",
        question: "Can a variable name contain spaces like `my age = 12`?",
        options: [
          "Yes, spaces are fine",
          "No, use an underscore like my_age = 12",
          "Only if it is a number",
          "Only inside print()"
        ],
        correctIndex: 1,
        explanation: "Spaces are not allowed in variable names; use underscores like my_age."
      }
    ],
    tasks: [
      {
        id: "task-vars-1",
        title: "Add Two Variables",
        difficulty: "Easy",
        prompt: "Create `a = 5` and `b = 7`, save `a + b` into `total`, and print `total`.",
        starterCode: `a = 5\nb = 7\n# Save sum in total and print it\n`,
        requiredPatterns: ["a = 5", "b = 7", "total", "print("],
        hint: "Write total = a + b and then print(total).",
        solutionCode: `a = 5\nb = 7\ntotal = a + b\nprint(total)`,
        expectedOutput: "12"
      },
      {
        id: "task-vars-2",
        title: "Save and Print a Name",
        difficulty: "Easy",
        prompt: "Save `\"Sara\"` in a variable `name` and print `name`.",
        starterCode: `# Create name = "Sara" and print it\n`,
        requiredPatterns: ["name =", "Sara", "print(name)"],
        hint: "Write name = \"Sara\" then print(name).",
        solutionCode: `name = "Sara"\nprint(name)`,
        expectedOutput: "Sara"
      },
      {
        id: "task-vars-3",
        title: "Multiply Price and Quantity",
        difficulty: "Easy",
        prompt: "Set `price = 10` and `qty = 3`, save `price * qty` in `bill`, and print `bill`.",
        starterCode: `price = 10\nqty = 3\n# Compute bill and print it\n`,
        requiredPatterns: ["price = 10", "qty = 3", "bill", "*", "print("],
        hint: "Write bill = price * qty and print(bill).",
        solutionCode: `price = 10\nqty = 3\nbill = price * qty\nprint(bill)`,
        expectedOutput: "30"
      },
      {
        id: "task-vars-4",
        title: "Subtract Apples",
        difficulty: "Easy",
        prompt: "Set `apples = 12` and `eaten = 4`, save `apples - eaten` in `left`, and print `left`.",
        starterCode: `apples = 12\neaten = 4\n# Compute left and print it\n`,
        requiredPatterns: ["left", "apples - eaten", "print("],
        hint: "Write left = apples - eaten and print(left).",
        solutionCode: `apples = 12\neaten = 4\nleft = apples - eaten\nprint(left)`,
        expectedOutput: "8"
      },
      {
        id: "task-vars-5",
        title: "Update a Score Variable",
        difficulty: "Easy",
        prompt: "Start `score = 10`, add `5` with `score = score + 5`, and print `score`.",
        starterCode: `score = 10\n# Add 5 to score and print it\n`,
        requiredPatterns: ["score = 10", "score + 5", "print(score)"],
        hint: "Write score = score + 5 then print(score).",
        solutionCode: `score = 10\nscore = score + 5\nprint(score)`,
        expectedOutput: "15"
      },
      {
        id: "task-vars-6",
        title: "Divide Equally",
        difficulty: "Easy",
        prompt: "Set `candies = 20` and `kids = 4`, save `candies / kids` in `each`, and print `each`.",
        starterCode: `candies = 20\nkids = 4\n# Divide candies by kids\n`,
        requiredPatterns: ["each", "candies / kids", "print("],
        hint: "Write each = candies / kids and print(each).",
        solutionCode: `candies = 20\nkids = 4\neach = candies / kids\nprint(each)`,
        expectedOutput: "5.0"
      },
      {
        id: "task-vars-7",
        title: "Double a Number",
        difficulty: "Easy",
        prompt: "Create `x = 9`, compute `doubled = x * 2`, and print `doubled`.",
        starterCode: `x = 9\n# Double x and print\n`,
        requiredPatterns: ["x = 9", "doubled", "x * 2", "print("],
        hint: "Write doubled = x * 2 and print(doubled).",
        solutionCode: `x = 9\ndoubled = x * 2\nprint(doubled)`,
        expectedOutput: "18"
      },
      {
        id: "task-vars-8",
        title: "Join Two Words",
        difficulty: "Easy",
        prompt: "Set `first = \"Py\"` and `second = \"thon\"`, join them with `+`, and print the result.",
        starterCode: `first = "Py"\nsecond = "thon"\n# Join and print\n`,
        requiredPatterns: ["first + second", "print("],
        hint: "Write word = first + second and print(word).",
        solutionCode: `first = "Py"\nsecond = "thon"\nword = first + second\nprint(word)`,
        expectedOutput: "Python"
      },
      {
        id: "task-vars-9",
        title: "Find Rectangle Area",
        difficulty: "Easy",
        prompt: "Set `width = 6` and `height = 4`, calculate `area = width * height`, and print `area`.",
        starterCode: `width = 6\nheight = 4\n# Calculate area\n`,
        requiredPatterns: ["area", "width * height", "print("],
        hint: "Write area = width * height and print(area).",
        solutionCode: `width = 6\nheight = 4\narea = width * height\nprint(area)`,
        expectedOutput: "24"
      },
      {
        id: "task-vars-10",
        title: "Swap Two Variables",
        difficulty: "Easy",
        prompt: "Given `a = 1` and `b = 2`, swap their values using `a, b = b, a` and print `a, b`.",
        starterCode: `a = 1\nb = 2\n# Swap a and b\nprint(a, b)`,
        requiredPatterns: ["a, b = b, a", "print(a, b)"],
        hint: "Write a, b = b, a before print(a, b).",
        solutionCode: `a = 1\nb = 2\na, b = b, a\nprint(a, b)`,
        expectedOutput: "2 1"
      }
    ],
    debugs: [
      {
        id: "debug-vars-1",
        title: "Number at Start of Variable Name",
        buggyCode: `1st_score = 50\nprint(1st_score)`,
        errorMessage: "SyntaxError: invalid decimal literal",
        question: "Why did Python show a SyntaxError?",
        options: [
          "Variable names cannot start with a number; rename it to first_score.",
          "50 must be inside quotes.",
          "Underscores are not allowed.",
          "print() cannot print numbers."
        ],
        correctIndex: 0,
        fixedCode: `first_score = 50\nprint(first_score)`,
        explanation: "Always start variable names with a letter or underscore, never a digit."
      },
      {
        id: "debug-vars-2",
        title: "Space Inside Variable Name",
        buggyCode: `my age = 15\nprint(my age)`,
        errorMessage: "SyntaxError: invalid syntax",
        question: "How do you fix a variable name with a space?",
        options: [
          "Replace the space with an underscore: my_age = 15",
          "Put quotes around my age",
          "Add a colon",
          "Use == instead of ="
        ],
        correctIndex: 0,
        fixedCode: `my_age = 15\nprint(my_age)`,
        explanation: "Variable names cannot contain spaces; use underscores like my_age."
      },
      {
        id: "debug-vars-3",
        title: "Value on Left Side of =",
        buggyCode: `10 = score\nprint(score)`,
        errorMessage: "SyntaxError: cannot assign to literal here",
        question: "Why does `10 = score` fail?",
        options: [
          "The variable name must be on the left: score = 10",
          "10 needs quotes",
          "score must be uppercase",
          "Use + instead of ="
        ],
        correctIndex: 0,
        fixedCode: `score = 10\nprint(score)`,
        explanation: "Always write variable_name = value, with the name on the left."
      },
      {
        id: "debug-vars-4",
        title: "Using Variable Before Creating It",
        buggyCode: `print(points)\npoints = 25`,
        errorMessage: "NameError: name 'points' is not defined",
        question: "Why does print(points) fail?",
        options: [
          "points is printed before it is created; put points = 25 first.",
          "points cannot be 25",
          "Put points in quotes",
          "Use Print"
        ],
        correctIndex: 0,
        fixedCode: `points = 25\nprint(points)`,
        explanation: "Python runs top to bottom, so define a variable before printing it."
      },
      {
        id: "debug-vars-5",
        title: "Typo in Variable Name",
        buggyCode: `color = "blue"\nprint(colr)`,
        errorMessage: "NameError: name 'colr' is not defined",
        question: "What caused this NameError?",
        options: [
          "colr is misspelled; it should be color.",
          "blue cannot have quotes",
          "color must be a number",
          "print needs two arguments"
        ],
        correctIndex: 0,
        fixedCode: `color = "blue"\nprint(color)`,
        explanation: "The variable name must match the exact spelling everywhere."
      },
      {
        id: "debug-vars-6",
        title: "Wrong Capitalization in Name",
        buggyCode: `Name = "Ali"\nprint(name)`,
        errorMessage: "NameError: name 'name' is not defined",
        question: "Why did print(name) fail?",
        options: [
          "Name and name are different; use lowercase name in both places.",
          "Ali is too short",
          "Use single quotes",
          "Add = inside print"
        ],
        correctIndex: 0,
        fixedCode: `name = "Ali"\nprint(name)`,
        explanation: "Python variable names are case-sensitive (Name is not name)."
      },
      {
        id: "debug-vars-7",
        title: "Adding Text Number and Integer",
        buggyCode: `a = "5"\nb = 3\nprint(a + b)`,
        errorMessage: "TypeError: can only concatenate str (not \"int\") to str",
        question: "Why can't Python add \"5\" and 3?",
        options: [
          "\"5\" is text because of quotes; remove quotes so a = 5.",
          "b needs quotes too",
          "Use - instead of +",
          "Variables cannot be named a and b"
        ],
        correctIndex: 0,
        fixedCode: `a = 5\nb = 3\nprint(a + b)`,
        explanation: "Numbers should not have quotes if you want to do math with them."
      },
      {
        id: "debug-vars-8",
        title: "Hyphen Inside Variable Name",
        buggyCode: `user-name = "Sam"\nprint(user-name)`,
        errorMessage: "SyntaxError: cannot assign to expression here",
        question: "Why is `user-name` not allowed?",
        options: [
          "Python treats - as minus; use an underscore: user_name.",
          "Sam needs no quotes",
          "Use == instead",
          "Put parentheses around user-name"
        ],
        correctIndex: 0,
        fixedCode: `user_name = "Sam"\nprint(user_name)`,
        explanation: "Never use a hyphen - in variable names; use an underscore _."
      },
      {
        id: "debug-vars-9",
        title: "Dividing by Zero",
        buggyCode: `total = 10\ncount = 0\nprint(total / count)`,
        errorMessage: "ZeroDivisionError: division by zero",
        question: "How do you prevent ZeroDivisionError?",
        options: [
          "Do not divide by 0; set count to a non-zero number like 2.",
          "Use * instead of /",
          "Put 0 in quotes",
          "Rename total"
        ],
        correctIndex: 0,
        fixedCode: `total = 10\ncount = 2\nprint(total / count)`,
        explanation: "Dividing any number by 0 is not allowed in math or Python."
      },
      {
        id: "debug-vars-10",
        title: "Using == Instead of = to Save",
        buggyCode: `age == 12\nprint(age)`,
        errorMessage: "NameError: name 'age' is not defined",
        question: "Why did age == 12 not create the variable?",
        options: [
          "== compares values; use a single = to save: age = 12.",
          "12 needs quotes",
          "age must be capitalized",
          "print needs =="
        ],
        correctIndex: 0,
        fixedCode: `age = 12\nprint(age)`,
        explanation: "Use one = to save a variable, and == only when comparing."
      }
    ]
  },
  {
    id: "if-else",
    level: "Beginner",
    title: "3. Decisions (if / else)",
    description:
      "Check simple rules with if, elif, and else so your code can make choices.",
    estimatedTime: "15 mins",
    lessons: [
      {
        id: "if-basic",
        title: "Simple if and else",
        summary: "Run code only when a simple rule is true.",
        explanation:
          "Use if to test a condition. Put a colon : at the end of the line, and indent (4 spaces) the lines inside.",
        codeExample: `age = 20\n\nif age >= 18:\n    print("Adult")\nelse:\n    print("Child")`,
        expectedOutput: `Adult`,
        keyTakeaways: [
          "End if and else lines with a colon (:).",
          "Indent lines inside if/else with 4 spaces.",
          "Use == to check if two values are equal."
        ]
      },
      {
        id: "if-elif",
        title: "Using elif for Extra Choices",
        summary: "Check more than two cases from top to bottom.",
        explanation:
          "elif means 'else if'. Python runs the first branch that is true.",
        codeExample: `score = 75\n\nif score >= 90:\n    print("A")\nelif score >= 50:\n    print("Pass")\nelse:\n    print("Fail")`,
        expectedOutput: `Pass`,
        keyTakeaways: [
          "Only one branch runs in an if / elif / else chain.",
          "> means greater than, < means less than.",
          "!= means not equal."
        ]
      }
    ],
    quiz: [
      {
        id: "q-if-1",
        question: "Which symbol checks if two numbers are equal?",
        options: ["=", "==", "!=", "<>"],
        correctIndex: 1,
        explanation: "= saves a value, while == checks if two values are equal."
      },
      {
        id: "q-if-2",
        question: "What must be at the end of `if x > 5`?",
        options: ["A colon :", "A semicolon ;", "A period .", "A comma ,"],
        correctIndex: 0,
        explanation: "Every if, elif, and else line ends with a colon :."
      },
      {
        id: "q-if-3",
        question: "What does `elif` stand for?",
        options: ["end if", "else if", "equal if", "every if"],
        correctIndex: 1,
        explanation: "elif is short for else if."
      },
      {
        id: "q-if-4",
        question: "If x = 3, what does `if x > 5: print(\"Big\") else: print(\"Small\")` print?",
        options: ["Big", "Small", "3", "Nothing"],
        correctIndex: 1,
        explanation: "Since 3 is not greater than 5, the else branch runs and prints Small."
      },
      {
        id: "q-if-5",
        question: "Which operator means 'not equal' in Python?",
        options: ["!=", "==", "><", "not="],
        correctIndex: 0,
        explanation: "!= checks whether two values are different."
      },
      {
        id: "q-if-6",
        question: "What does `>=` mean?",
        options: [
          "Greater than only",
          "Greater than or equal to",
          "Less than or equal to",
          "Equal only"
        ],
        correctIndex: 1,
        explanation: ">= checks if the left side is greater than or equal to the right side."
      },
      {
        id: "q-if-7",
        question: "How many spaces are normally used to indent code inside `if`?",
        options: ["0 spaces", "1 space", "4 spaces", "10 spaces"],
        correctIndex: 2,
        explanation: "4 spaces is the standard indentation in Python."
      },
      {
        id: "q-if-8",
        question: "When does the `else:` block run?",
        options: [
          "Always, every time",
          "Only when the if (and elif) checks are false",
          "Before the if check",
          "Only on errors"
        ],
        correctIndex: 1,
        explanation: "else runs as the fallback when none of the earlier checks were true."
      },
      {
        id: "q-if-9",
        question: "If `a = 10` and `b = 10`, is `a == b` True or False?",
        options: ["True", "False", "10", "Error"],
        correctIndex: 0,
        explanation: "10 equals 10, so a == b is True."
      },
      {
        id: "q-if-10",
        question: "What happens if you forget to indent the line under `if`?",
        options: [
          "It runs normally",
          "Python gives an IndentationError",
          "It skips the if",
          "It prints None"
        ],
        correctIndex: 1,
        explanation: "Python requires indentation under if:, otherwise it raises IndentationError."
      }
    ],
    tasks: [
      {
        id: "task-if-1",
        title: "Check Positive Number",
        difficulty: "Easy",
        prompt: "Check if `num > 0`. If true, print `\"Positive\"`, else print `\"Not positive\"`.",
        starterCode: `num = 8\nif num > 0:\n    # Print Positive, and add else\n`,
        requiredPatterns: ["if num > 0:", "print(", "else:"],
        hint: "Indent print(\"Positive\") under if, then add else: and print(\"Not positive\").",
        solutionCode: `num = 8\nif num > 0:\n    print("Positive")\nelse:\n    print("Not positive")`,
        expectedOutput: "Positive"
      },
      {
        id: "task-if-2",
        title: "Adult Age Check",
        difficulty: "Easy",
        prompt: "If `age >= 18`, print `\"Adult\"`, else print `\"Minor\"`.",
        starterCode: `age = 20\n# Write if/else check\n`,
        requiredPatterns: ["if age >= 18:", "Adult", "else:", "Minor"],
        hint: "Use if age >= 18: and else: with indented print lines.",
        solutionCode: `age = 20\nif age >= 18:\n    print("Adult")\nelse:\n    print("Minor")`,
        expectedOutput: "Adult"
      },
      {
        id: "task-if-3",
        title: "Pass or Fail",
        difficulty: "Easy",
        prompt: "If `marks >= 50`, print `\"Pass\"`, else print `\"Fail\"`.",
        starterCode: `marks = 65\n# Check if marks >= 50\n`,
        requiredPatterns: ["if marks >= 50:", "Pass", "else:", "Fail"],
        hint: "Write if marks >= 50: print(\"Pass\") else: print(\"Fail\").",
        solutionCode: `marks = 65\nif marks >= 50:\n    print("Pass")\nelse:\n    print("Fail")`,
        expectedOutput: "Pass"
      },
      {
        id: "task-if-4",
        title: "PIN Password Match",
        difficulty: "Easy",
        prompt: "Check if `pin == 1234`. If true, print `\"Unlocked\"`.",
        starterCode: `pin = 1234\n# Check pin == 1234\n`,
        requiredPatterns: ["if pin == 1234:", "print(", "Unlocked"],
        hint: "Use == to compare: if pin == 1234:.",
        solutionCode: `pin = 1234\nif pin == 1234:\n    print("Unlocked")`,
        expectedOutput: "Unlocked"
      },
      {
        id: "task-if-5",
        title: "Hot or Cool Weather",
        difficulty: "Easy",
        prompt: "If `temp > 30`, print `\"Hot\"`, else print `\"Nice\"`.",
        starterCode: `temp = 25\n# Write if/else\n`,
        requiredPatterns: ["if temp > 30:", "Hot", "else:", "Nice"],
        hint: "Write if temp > 30: print(\"Hot\") else: print(\"Nice\").",
        solutionCode: `temp = 25\nif temp > 30:\n    print("Hot")\nelse:\n    print("Nice")`,
        expectedOutput: "Nice"
      },
      {
        id: "task-if-6",
        title: "Check Even Number",
        difficulty: "Easy",
        prompt: "Check if `n % 2 == 0`. If true, print `\"Even\"`, else print `\"Odd\"`.",
        starterCode: `n = 6\n# Check n % 2 == 0\n`,
        requiredPatterns: ["n % 2 == 0", "Even", "else:", "Odd"],
        hint: "Use if n % 2 == 0: print(\"Even\") else: print(\"Odd\").",
        solutionCode: `n = 6\nif n % 2 == 0:\n    print("Even")\nelse:\n    print("Odd")`,
        expectedOutput: "Even"
      },
      {
        id: "task-if-7",
        title: "Grade with elif",
        difficulty: "Easy",
        prompt: "Use `if`, `elif`, and `else` to print `\"A\"` (>=90), `\"B\"` (>=75), or `\"C\"`.",
        starterCode: `score = 80\n# Use if / elif / else\n`,
        requiredPatterns: ["if ", "elif ", "else:", "print("],
        hint: "Check score >= 90 first, then elif score >= 75:, then else:.",
        solutionCode: `score = 80\nif score >= 90:\n    print("A")\nelif score >= 75:\n    print("B")\nelse:\n    print("C")`,
        expectedOutput: "B"
      },
      {
        id: "task-if-8",
        title: "Find Larger Number",
        difficulty: "Easy",
        prompt: "Given `a = 12` and `b = 9`, print `a` if `a > b` else print `b`.",
        starterCode: `a = 12\nb = 9\n# Print the bigger number\n`,
        requiredPatterns: ["if a > b:", "print(a)", "else:", "print(b)"],
        hint: "Write if a > b: print(a) else: print(b).",
        solutionCode: `a = 12\nb = 9\nif a > b:\n    print(a)\nelse:\n    print(b)`,
        expectedOutput: "12"
      },
      {
        id: "task-if-9",
        title: "Check Zero",
        difficulty: "Easy",
        prompt: "If `count == 0`, print `\"Empty\"`, else print `\"Has items\"`.",
        starterCode: `count = 0\n# Check if count is 0\n`,
        requiredPatterns: ["if count == 0:", "Empty", "else:"],
        hint: "Write if count == 0: print(\"Empty\") else: print(\"Has items\").",
        solutionCode: `count = 0\nif count == 0:\n    print("Empty")\nelse:\n    print("Has items")`,
        expectedOutput: "Empty"
      },
      {
        id: "task-if-10",
        title: "Compare Not Equal",
        difficulty: "Easy",
        prompt: "If `day != \"Sunday\"`, print `\"Study day\"`.",
        starterCode: `day = "Monday"\n# Check if day != "Sunday"\n`,
        requiredPatterns: ["if day != \"Sunday\":", "print(", "Study day"],
        hint: "Write if day != \"Sunday\": and indented print(\"Study day\").",
        solutionCode: `day = "Monday"\nif day != "Sunday":\n    print("Study day")`,
        expectedOutput: "Study day"
      }
    ],
    debugs: [
      {
        id: "debug-if-1",
        title: "Forgot Colon After if",
        buggyCode: `score = 10\nif score > 5\n    print("Good!")`,
        errorMessage: "SyntaxError: expected ':'",
        question: "How do you fix this SyntaxError?",
        options: [
          "Add a colon : at the end of if score > 5:",
          "Remove the 4 spaces before print",
          "Change > to =",
          "Put score in quotes"
        ],
        correctIndex: 0,
        fixedCode: `score = 10\nif score > 5:\n    print("Good!")`,
        explanation: "Always add a colon : at the end of an if condition."
      },
      {
        id: "debug-if-2",
        title: "Using = Instead of == in if",
        buggyCode: `x = 5\nif x = 5:\n    print("Five")`,
        errorMessage: "SyntaxError: invalid syntax",
        question: "Why does `if x = 5:` fail?",
        options: [
          "Use == to compare inside if: if x == 5:",
          "x cannot be 5",
          "Remove the colon",
          "Use Print"
        ],
        correctIndex: 0,
        fixedCode: `x = 5\nif x == 5:\n    print("Five")`,
        explanation: "Use double equals == to check if two values are equal."
      },
      {
        id: "debug-if-3",
        title: "Missing Indent Under if",
        buggyCode: `age = 20\nif age >= 18:\nprint("Adult")`,
        errorMessage: "IndentationError: expected an indented block",
        question: "How do you fix this IndentationError?",
        options: [
          "Add 4 spaces before print(\"Adult\")",
          "Remove the colon :",
          "Put age in quotes",
          "Change >= to ="
        ],
        correctIndex: 0,
        fixedCode: `age = 20\nif age >= 18:\n    print("Adult")`,
        explanation: "Lines inside an if block must be indented by 4 spaces."
      },
      {
        id: "debug-if-4",
        title: "Forgot Colon After else",
        buggyCode: `n = 2\nif n > 5:\n    print("Big")\nelse\n    print("Small")`,
        errorMessage: "SyntaxError: expected ':'",
        question: "What is missing on the `else` line?",
        options: [
          "A colon : after else -> else:",
          "A condition after else",
          "Parentheses around Small",
          "A semicolon"
        ],
        correctIndex: 0,
        fixedCode: `n = 2\nif n > 5:\n    print("Big")\nelse:\n    print("Small")`,
        explanation: "else must always be written as else: with a colon."
      },
      {
        id: "debug-if-5",
        title: "Writing else if Instead of elif",
        buggyCode: `x = 10\nif x > 20:\n    print("High")\nelse if x > 5:\n    print("Mid")`,
        errorMessage: "SyntaxError: invalid syntax",
        question: "What is the right keyword in Python?",
        options: [
          "Change `else if` to `elif`",
          "Change `else if` to `elseif`",
          "Remove the colon",
          "Use `or if`"
        ],
        correctIndex: 0,
        fixedCode: `x = 10\nif x > 20:\n    print("High")\nelif x > 5:\n    print("Mid")`,
        explanation: "Python uses the short word elif instead of else if."
      },
      {
        id: "debug-if-6",
        title: "Condition Added to else",
        buggyCode: `x = 3\nif x > 5:\n    print("Big")\nelse x <= 5:\n    print("Small")`,
        errorMessage: "SyntaxError: expected ':'",
        question: "Why does `else x <= 5:` fail?",
        options: [
          "else takes no condition; write just else: (or use elif x <= 5:).",
          "<= is not allowed in Python",
          "Remove print",
          "Use = instead"
        ],
        correctIndex: 0,
        fixedCode: `x = 3\nif x > 5:\n    print("Big")\nelse:\n    print("Small")`,
        explanation: "else never takes a condition—it catches everything else automatically."
      },
      {
        id: "debug-if-7",
        title: "Wrong Order of elif Checks",
        buggyCode: `score = 95\nif score >= 50:\n    print("Pass")\nelif score >= 90:\n    print("Grade A")`,
        errorMessage: "Output Bug: prints 'Pass' instead of 'Grade A'",
        question: "Why did 95 print Pass instead of Grade A?",
        options: [
          "95 >= 50 is checked first, so Python stops there; check >= 90 first.",
          "elif only checks numbers under 50",
          "95 needs quotes",
          "Use == instead of >="
        ],
        correctIndex: 0,
        fixedCode: `score = 95\nif score >= 90:\n    print("Grade A")\nelif score >= 50:\n    print("Pass")`,
        explanation: "Always put the highest/strictest check first in an if/elif chain."
      },
      {
        id: "debug-if-8",
        title: "Uppercase True Written Lowercase",
        buggyCode: `ready = true\nif ready:\n    print("Go")`,
        errorMessage: "NameError: name 'true' is not defined",
        question: "How do you fix `ready = true`?",
        options: [
          "Capitalize True: ready = True",
          "Write TRUE in all caps",
          "Remove ready",
          "Add a colon"
        ],
        correctIndex: 0,
        fixedCode: `ready = True\nif ready:\n    print("Go")`,
        explanation: "In Python, True and False must start with capital letters."
      },
      {
        id: "debug-if-9",
        title: "Comparing Number to Text",
        buggyCode: `age = "18"\nif age >= 18:\n    print("Adult")`,
        errorMessage: "TypeError: '>=' not supported between instances of 'str' and 'int'",
        question: "Why can't Python compare \"18\" >= 18?",
        options: [
          "\"18\" is text; remove quotes so age = 18.",
          ">= cannot be used with 18",
          "Remove the if",
          "Use = instead"
        ],
        correctIndex: 0,
        fixedCode: `age = 18\nif age >= 18:\n    print("Adult")`,
        explanation: "Compare numbers to numbers, not strings to numbers."
      },
      {
        id: "debug-if-10",
        title: "Wrong Operator => Instead of >=",
        buggyCode: `x = 10\nif x => 5:\n    print("OK")`,
        errorMessage: "SyntaxError: invalid syntax",
        question: "How do you write 'greater than or equal to'?",
        options: [
          "Write >= instead of =>: if x >= 5:",
          "Write >== instead",
          "Remove 5",
          "Put => in quotes"
        ],
        correctIndex: 0,
        fixedCode: `x = 10\nif x >= 5:\n    print("OK")`,
        explanation: "Greater than or equal to is always >= (greater sign first, equals second)."
      }
    ]
  },
  {
    id: "basic-loops",
    level: "Beginner",
    title: "4. Basic Loops (for / while)",
    description:
      "Repeat simple lines automatically using for and while loops.",
    estimatedTime: "15 mins",
    lessons: [
      {
        id: "loop-for",
        title: "Basic for Loop with range()",
        summary: "Repeat a line a fixed number of times.",
        explanation:
          "for i in range(3): repeats 3 times with i equal to 0, 1, and 2.",
        codeExample: `for i in range(3):\n    print("Hi", i)`,
        expectedOutput: `Hi 0\nHi 1\nHi 2`,
        keyTakeaways: [
          "range(3) gives 0, 1, 2.",
          "range(1, 4) gives 1, 2, 3 (stops before 4).",
          "Indent every line that should repeat."
        ]
      },
      {
        id: "loop-while",
        title: "Basic while Loop",
        summary: "Repeat while a simple number check stays true.",
        explanation:
          "A while loop repeats as long as its rule is true. Increase or decrease your counter so it stops.",
        codeExample: `n = 1\nwhile n <= 3:\n    print(n)\n    n = n + 1`,
        expectedOutput: `1\n2\n3`,
        keyTakeaways: [
          "while checks the rule before every repeat.",
          "Always update the counter inside the loop.",
          "Use break if you ever need to stop a loop early."
        ]
      }
    ],
    quiz: [
      {
        id: "q-loop-1",
        question: "How many times does `for i in range(5):` run?",
        options: ["4 times", "5 times", "6 times", "1 time"],
        correctIndex: 1,
        explanation: "range(5) produces 0, 1, 2, 3, 4 — 5 repeats total."
      },
      {
        id: "q-loop-2",
        question: "What numbers does `range(3)` produce?",
        options: ["1, 2, 3", "0, 1, 2", "0, 1, 2, 3", "1, 2"],
        correctIndex: 1,
        explanation: "range(n) starts at 0 and stops before n."
      },
      {
        id: "q-loop-3",
        question: "What numbers does `range(1, 4)` produce?",
        options: ["1, 2, 3, 4", "1, 2, 3", "0, 1, 2, 3", "2, 3, 4"],
        correctIndex: 1,
        explanation: "range(1, 4) starts at 1 and stops before 4."
      },
      {
        id: "q-loop-4",
        question: "Which keyword stops a loop right away?",
        options: ["stop", "exit", "break", "end"],
        correctIndex: 2,
        explanation: "break immediately exits the loop."
      },
      {
        id: "q-loop-5",
        question: "Which keyword skips to the next loop repeat?",
        options: ["skip", "next", "continue", "pass"],
        correctIndex: 2,
        explanation: "continue jumps straight to the next cycle of the loop."
      },
      {
        id: "q-loop-6",
        question: "What happens if `while True:` has no break inside?",
        options: [
          "It runs once",
          "It runs forever (infinite loop)",
          "It never runs",
          "It gives a SyntaxError"
        ],
        correctIndex: 1,
        explanation: "Because True never changes, the loop runs forever unless break is reached."
      },
      {
        id: "q-loop-7",
        question: "What must go at the end of `for i in range(3)`?",
        options: ["A colon :", "A semicolon ;", "A comma ,", "Nothing"],
        correctIndex: 0,
        explanation: "for and while lines always end with a colon :."
      },
      {
        id: "q-loop-8",
        question: "In `n = 1; while n < 3: print(n); n = n + 1`, what prints?",
        options: ["1 and 2", "1, 2, 3", "2 and 3", "Nothing"],
        correctIndex: 0,
        explanation: "n < 3 is true for 1 and 2, then stops when n becomes 3."
      },
      {
        id: "q-loop-9",
        question: "Can a `for` loop print each letter of `\"cat\"`?",
        options: [
          "Yes, with `for ch in \"cat\":`",
          "No, only numbers work",
          "Only with while",
          "No, strings cause an error"
        ],
        correctIndex: 0,
        explanation: "for ch in \"cat\": loops over 'c', 'a', and 't'."
      },
      {
        id: "q-loop-10",
        question: "What is the first number printed by `for i in range(2, 5): print(i)`?",
        options: ["0", "1", "2", "5"],
        correctIndex: 2,
        explanation: "range(2, 5) starts at 2."
      }
    ],
    tasks: [
      {
        id: "task-loop-1",
        title: "Print Numbers 1 to 5",
        difficulty: "Easy",
        prompt: "Use a `for` loop with `range(1, 6)` to print numbers 1 through 5.",
        starterCode: `# Write a for loop using range(1, 6)\n`,
        requiredPatterns: ["for ", "range(1, 6)", "print("],
        hint: "Write for n in range(1, 6): and indented print(n).",
        solutionCode: `for n in range(1, 6):\n    print(n)`,
        expectedOutput: "1\n2\n3\n4\n5"
      },
      {
        id: "task-loop-2",
        title: "Print Hello 3 Times",
        difficulty: "Easy",
        prompt: "Use `for i in range(3):` to print `\"Hello\"` three times.",
        starterCode: `# Repeat Hello 3 times\n`,
        requiredPatterns: ["for ", "range(3)", "print(", "Hello"],
        hint: "Write for i in range(3): and indented print(\"Hello\").",
        solutionCode: `for i in range(3):\n    print("Hello")`,
        expectedOutput: "Hello\nHello\nHello"
      },
      {
        id: "task-loop-3",
        title: "Print 0 to 4",
        difficulty: "Easy",
        prompt: "Use `for i in range(5):` to print `i`.",
        starterCode: `# Loop from 0 to 4\n`,
        requiredPatterns: ["for ", "range(5)", "print("],
        hint: "Write for i in range(5): and indented print(i).",
        solutionCode: `for i in range(5):\n    print(i)`,
        expectedOutput: "0\n1\n2\n3\n4"
      },
      {
        id: "task-loop-4",
        title: "Count with while Loop",
        difficulty: "Easy",
        prompt: "Use a `while n <= 3:` loop starting at `n = 1` to print 1, 2, 3.",
        starterCode: `n = 1\n# Write while loop below\n`,
        requiredPatterns: ["while n <= 3:", "print(", "n = n + 1"],
        hint: "Inside while n <= 3:, print(n) and update n = n + 1.",
        solutionCode: `n = 1\nwhile n <= 3:\n    print(n)\n    n = n + 1`,
        expectedOutput: "1\n2\n3"
      },
      {
        id: "task-loop-5",
        title: "Print Each Letter",
        difficulty: "Easy",
        prompt: "Loop through `\"cat\"` with `for ch in \"cat\":` and print each letter.",
        starterCode: `# Print each letter of "cat"\n`,
        requiredPatterns: ["for ", "\"cat\"", "print("],
        hint: "Write for ch in \"cat\": and indented print(ch).",
        solutionCode: `for ch in "cat":\n    print(ch)`,
        expectedOutput: "c\na\nt"
      },
      {
        id: "task-loop-6",
        title: "Sum Numbers 1 to 4",
        difficulty: "Easy",
        prompt: "Start `total = 0`, loop `for n in range(1, 5):`, add `n` to `total`, then print `total`.",
        starterCode: `total = 0\n# Add 1, 2, 3, 4 into total\n`,
        requiredPatterns: ["total = 0", "for ", "range(1, 5)", "total", "print(total)"],
        hint: "Inside the loop write total = total + n, then print(total) after the loop.",
        solutionCode: `total = 0\nfor n in range(1, 5):\n    total = total + n\nprint(total)`,
        expectedOutput: "10"
      },
      {
        id: "task-loop-7",
        title: "Print Even Numbers",
        difficulty: "Easy",
        prompt: "Use `range(2, 10, 2)` to print 2, 4, 6, 8.",
        starterCode: `# Print 2, 4, 6, 8\n`,
        requiredPatterns: ["for ", "range(2, 10, 2)", "print("],
        hint: "Write for n in range(2, 10, 2): and print(n).",
        solutionCode: `for n in range(2, 10, 2):\n    print(n)`,
        expectedOutput: "2\n4\n6\n8"
      },
      {
        id: "task-loop-8",
        title: "Countdown from 3",
        difficulty: "Easy",
        prompt: "Start `n = 3`, use `while n > 0:` to print `n` and subtract 1 each time.",
        starterCode: `n = 3\n# Countdown to 1\n`,
        requiredPatterns: ["while n > 0:", "print(", "n = n - 1"],
        hint: "Inside while n > 0:, print(n) and write n = n - 1.",
        solutionCode: `n = 3\nwhile n > 0:\n    print(n)\n    n = n - 1`,
        expectedOutput: "3\n2\n1"
      },
      {
        id: "task-loop-9",
        title: "Stop Loop with break",
        difficulty: "Easy",
        prompt: "Loop `for n in range(1, 6):`, and `if n == 3: break` after printing `n`.",
        starterCode: `for n in range(1, 6):\n    print(n)\n    # Stop when n == 3\n`,
        requiredPatterns: ["for n in range(1, 6):", "if n == 3:", "break"],
        hint: "Add if n == 3: followed by indented break.",
        solutionCode: `for n in range(1, 6):\n    print(n)\n    if n == 3:\n        break`,
        expectedOutput: "1\n2\n3"
      },
      {
        id: "task-loop-10",
        title: "Skip Number with continue",
        difficulty: "Easy",
        prompt: "Loop `for n in range(1, 5):`, use `if n == 2: continue`, and print the rest.",
        starterCode: `for n in range(1, 5):\n    # Skip 2 using continue\n    print(n)`,
        requiredPatterns: ["for n in range(1, 5):", "if n == 2:", "continue", "print(n)"],
        hint: "Put if n == 2: continue before print(n).",
        solutionCode: `for n in range(1, 5):\n    if n == 2:\n        continue\n    print(n)`,
        expectedOutput: "1\n3\n4"
      }
    ],
    debugs: [
      {
        id: "debug-loop-1",
        title: "Missing Indentation Inside Loop",
        buggyCode: `for i in range(3):\nprint(i)`,
        errorMessage: "IndentationError: expected an indented block",
        question: "How do you fix this IndentationError?",
        options: [
          "Add 4 spaces before print(i)",
          "Remove range(3)",
          "Change for to while",
          "Remove the colon"
        ],
        correctIndex: 0,
        fixedCode: `for i in range(3):\n    print(i)`,
        explanation: "Code inside a loop must be indented with 4 spaces."
      },
      {
        id: "debug-loop-2",
        title: "Forgot Colon on for Line",
        buggyCode: `for n in range(4)\n    print(n)`,
        errorMessage: "SyntaxError: expected ':'",
        question: "What is missing on the `for` line?",
        options: [
          "A colon : at the end: for n in range(4):",
          "Quotes around range(4)",
          "A semicolon ;",
          "Parentheses around n"
        ],
        correctIndex: 0,
        fixedCode: `for n in range(4):\n    print(n)`,
        explanation: "Every for loop line must end with a colon :."
      },
      {
        id: "debug-loop-3",
        title: "Infinite while Loop",
        buggyCode: `count = 1\nwhile count <= 3:\n    print(count)`,
        errorMessage: "Logic Bug: prints 1 forever without stopping",
        question: "Why does this while loop never stop?",
        options: [
          "count stays 1 forever; add count = count + 1 inside the loop.",
          "while loops cannot use <=",
          "count must start at 0",
          "print(count) stops loops"
        ],
        correctIndex: 0,
        fixedCode: `count = 1\nwhile count <= 3:\n    print(count)\n    count = count + 1`,
        explanation: "Update the loop variable inside while so the condition eventually becomes False."
      },
      {
        id: "debug-loop-4",
        title: "Forgot `in` Keyword in for Loop",
        buggyCode: `for i range(3):\n    print(i)`,
        errorMessage: "SyntaxError: invalid syntax",
        question: "What word is missing between `i` and `range(3)`?",
        options: [
          "Add `in`: for i in range(3):",
          "Add `=`",
          "Add `from`",
          "Add `to`"
        ],
        correctIndex: 0,
        fixedCode: `for i in range(3):\n    print(i)`,
        explanation: "Python for loops always follow the pattern: for item in sequence:."
      },
      {
        id: "debug-loop-5",
        title: "Off-by-One in range(1, 5)",
        buggyCode: `for n in range(1, 5):\n    print(n)`,
        errorMessage: "Output Bug: prints 1, 2, 3, 4 instead of 1 to 5",
        question: "Why did it stop at 4 instead of 5?",
        options: [
          "range(1, 5) stops before 5; use range(1, 6) to include 5.",
          "for loops always skip the last line",
          "n starts at 2",
          "Use range(5, 1)"
        ],
        correctIndex: 0,
        fixedCode: `for n in range(1, 6):\n    print(n)`,
        explanation: "range(start, stop) stops right before stop, so use 6 to reach 5."
      },
      {
        id: "debug-loop-6",
        title: "Resetting total Inside the Loop",
        buggyCode: `for n in range(1, 4):\n    total = 0\n    total = total + n\nprint(total)`,
        errorMessage: "Output Bug: prints 3 instead of 6",
        question: "Why is total equal to 3 instead of 6?",
        options: [
          "total = 0 runs on every repeat and erases the previous sum; put total = 0 before the loop.",
          "range(1, 4) only has 3",
          "+ does not work in loops",
          "print(total) must be indented"
        ],
        correctIndex: 0,
        fixedCode: `total = 0\nfor n in range(1, 4):\n    total = total + n\nprint(total)`,
        explanation: "Set starting values like total = 0 before the loop begins."
      },
      {
        id: "debug-loop-7",
        title: "Looping Over an Integer Directly",
        buggyCode: `for i in 5:\n    print(i)`,
        errorMessage: "TypeError: 'int' object is not iterable",
        question: "How do you loop 5 times in Python?",
        options: [
          "Use range(5): for i in range(5):",
          "Put 5 in quotes",
          "Use while 5:",
          "Remove the colon"
        ],
        correctIndex: 0,
        fixedCode: `for i in range(5):\n    print(i)`,
        explanation: "You cannot loop over a plain number 5; wrap it in range(5)."
      },
      {
        id: "debug-loop-8",
        title: "break Used Outside a Loop",
        buggyCode: `x = 1\nbreak`,
        errorMessage: "SyntaxError: 'break' outside loop",
        question: "Why did Python reject `break`?",
        options: [
          "break only works inside a for or while loop.",
          "break must be capitalized",
          "x must be 0",
          "break needs parentheses"
        ],
        correctIndex: 0,
        fixedCode: `for x in range(3):\n    if x == 1:\n        break\n    print(x)`,
        explanation: "break and continue can only be placed inside a loop."
      },
      {
        id: "debug-loop-9",
        title: "while Condition Never True",
        buggyCode: `n = 5\nwhile n < 3:\n    print(n)\n    n = n + 1`,
        errorMessage: "Output Bug: prints nothing at all",
        question: "Why did nothing print?",
        options: [
          "n starts at 5, and 5 < 3 is False from the start; start n = 1 or check n > 3.",
          "while cannot print variables",
          "n = n + 1 is invalid",
          "3 needs quotes"
        ],
        correctIndex: 0,
        fixedCode: `n = 1\nwhile n <= 3:\n    print(n)\n    n = n + 1`,
        explanation: "If the while condition is False at the start, the loop body runs 0 times."
      },
      {
        id: "debug-loop-10",
        title: "Misspelled range Function",
        buggyCode: `for i in rnge(3):\n    print(i)`,
        errorMessage: "NameError: name 'rnge' is not defined",
        question: "How do you fix this NameError?",
        options: [
          "Fix the spelling to range(3)",
          "Put rnge in quotes",
          "Remove (3)",
          "Change for to loop"
        ],
        correctIndex: 0,
        fixedCode: `for i in range(3):\n    print(i)`,
        explanation: "The built-in Python function is spelled range()."
      }
    ]
  },
  {
    id: "lists-dicts",
    level: "Beginner",
    title: "5. Lists & Dictionaries",
    description:
      "Keep multiple items in a simple list [ ] or name-value pairs in a dictionary { }.",
    estimatedTime: "20 mins",
    lessons: [
      {
        id: "basic-lists",
        title: "Basic Lists [ ]",
        summary: "Store a group of items in order and read them by position.",
        explanation:
          "A list uses square brackets [ ]. The first item is at position 0. Use .append() to add an item to the end.",
        codeExample: `fruits = ["apple", "banana"]\nfruits.append("mango")\n\nprint(fruits[0])\nprint(len(fruits))`,
        expectedOutput: `apple\n3`,
        keyTakeaways: [
          "Lists use square brackets: [10, 20, 30].",
          "First item is index 0: fruits[0].",
          "len(fruits) counts how many items are in the list."
        ]
      },
      {
        id: "basic-dicts",
        title: "Basic Dictionaries { }",
        summary: "Store labeled information like a name and age.",
        explanation:
          "A dictionary uses curly braces { } with key: value pairs. Use the key to look up the value.",
        codeExample: `user = {"name": "Leo", "age": 16}\nprint(user["name"])\nuser["age"] = 17\nprint(user)`,
        expectedOutput: `Leo\n{'name': 'Leo', 'age': 17}`,
        keyTakeaways: [
          "Dictionaries store pairs: {\"key\": value}.",
          "Look up a value with user[\"name\"].",
          "Update or add a key with user[\"city\"] = \"Delhi\"."
        ]
      }
    ],
    quiz: [
      {
        id: "q-ds-1",
        question: "Which brackets are used to create a list?",
        options: ["( )", "[ ]", "{ }", "< >"],
        correctIndex: 1,
        explanation: "Lists use square brackets [ ]."
      },
      {
        id: "q-ds-2",
        question: "In `nums = [10, 20, 30]`, what is `nums[0]`?",
        options: ["0", "10", "20", "30"],
        correctIndex: 1,
        explanation: "List positions start at 0, so nums[0] is 10."
      },
      {
        id: "q-ds-3",
        question: "What does `len([\"a\", \"b\", \"c\"])` return?",
        options: ["2", "3", "4", "\"c\""],
        correctIndex: 1,
        explanation: "len() returns the total number of items, which is 3."
      },
      {
        id: "q-ds-4",
        question: "Which method adds an item to the end of a list?",
        options: [".add()", ".append()", ".push()", ".put()"],
        correctIndex: 1,
        explanation: "my_list.append(item) adds the item to the end."
      },
      {
        id: "q-ds-5",
        question: "In `colors = [\"red\", \"blue\", \"green\"]`, what is `colors[2]`?",
        options: ["\"red\"", "\"blue\"", "\"green\"", "Error"],
        correctIndex: 2,
        explanation: "Positions are 0 (red), 1 (blue), 2 (green)."
      },
      {
        id: "q-ds-6",
        question: "Which brackets are used to create a dictionary?",
        options: ["[ ]", "( )", "{ }", "< >"],
        correctIndex: 2,
        explanation: "Dictionaries use curly braces { }."
      },
      {
        id: "q-ds-7",
        question: "In `pet = {\"type\": \"dog\", \"age\": 4}`, how do you print \"dog\"?",
        options: [
          "print(pet[0])",
          "print(pet[\"type\"])",
          "print(pet.dog)",
          "print(pet(type))"
        ],
        correctIndex: 1,
        explanation: "Use the key name inside square brackets: pet[\"type\"]."
      },
      {
        id: "q-ds-8",
        question: "What does `items = [1, 2]; items[0] = 9; print(items)` output?",
        options: ["[1, 2]", "[9, 2]", "[1, 9]", "Error"],
        correctIndex: 1,
        explanation: "Lists can be changed; items[0] = 9 replaces 1 with 9."
      },
      {
        id: "q-ds-9",
        question: "What is `nums[-1]` for `nums = [5, 6, 7]`?",
        options: ["5", "6", "7", "Error"],
        correctIndex: 2,
        explanation: "Index -1 gets the last item in a list."
      },
      {
        id: "q-ds-10",
        question: "How do you loop through every item in `names = [\"A\", \"B\"]`?",
        options: [
          "for n in names:",
          "loop names:",
          "each n in names:",
          "while names:"
        ],
        correctIndex: 0,
        explanation: "for n in names: visits each item one by one."
      }
    ],
    tasks: [
      {
        id: "task-ds-1",
        title: "Loop Through a List",
        difficulty: "Easy",
        prompt: "Use a `for` loop to print each item in `pets = [\"cat\", \"dog\", \"bird\"]`.",
        starterCode: `pets = ["cat", "dog", "bird"]\n# Print each pet\n`,
        requiredPatterns: ["pets =", "for ", "in pets:", "print("],
        hint: "Write for pet in pets: and on the indented line write print(pet).",
        solutionCode: `pets = ["cat", "dog", "bird"]\nfor pet in pets:\n    print(pet)`,
        expectedOutput: "cat\ndog\nbird"
      },
      {
        id: "task-ds-2",
        title: "Print the First List Item",
        difficulty: "Easy",
        prompt: "Create `nums = [10, 20, 30]` and print the first item using `nums[0]`.",
        starterCode: `nums = [10, 20, 30]\n# Print the first item\n`,
        requiredPatterns: ["nums =", "nums[0]", "print("],
        hint: "Write print(nums[0]).",
        solutionCode: `nums = [10, 20, 30]\nprint(nums[0])`,
        expectedOutput: "10"
      },
      {
        id: "task-ds-3",
        title: "Add Item with append()",
        difficulty: "Easy",
        prompt: "Add `\"green\"` to `colors = [\"red\", \"blue\"]` using `.append()`, then print `colors`.",
        starterCode: `colors = ["red", "blue"]\n# Append "green" and print colors\n`,
        requiredPatterns: ["colors.append(", "green", "print(colors)"],
        hint: "Write colors.append(\"green\") and then print(colors).",
        solutionCode: `colors = ["red", "blue"]\ncolors.append("green")\nprint(colors)`,
        expectedOutput: "['red', 'blue', 'green']"
      },
      {
        id: "task-ds-4",
        title: "Count List Length",
        difficulty: "Easy",
        prompt: "Print the length of `items = [4, 8, 12, 16]` using `len()`.",
        starterCode: `items = [4, 8, 12, 16]\n# Print length of items\n`,
        requiredPatterns: ["len(items)", "print("],
        hint: "Write print(len(items)).",
        solutionCode: `items = [4, 8, 12, 16]\nprint(len(items))`,
        expectedOutput: "4"
      },
      {
        id: "task-ds-5",
        title: "Change a List Item",
        difficulty: "Easy",
        prompt: "Change the second item in `nums = [1, 2, 3]` (`nums[1]`) to `99` and print `nums`.",
        starterCode: `nums = [1, 2, 3]\n# Change index 1 to 99\n`,
        requiredPatterns: ["nums[1] = 99", "print(nums)"],
        hint: "Write nums[1] = 99 and then print(nums).",
        solutionCode: `nums = [1, 2, 3]\nnums[1] = 99\nprint(nums)`,
        expectedOutput: "[1, 99, 3]"
      },
      {
        id: "task-ds-6",
        title: "Get Last List Item",
        difficulty: "Easy",
        prompt: "Print the last item of `letters = [\"a\", \"b\", \"c\"]` using `letters[-1]`.",
        starterCode: `letters = ["a", "b", "c"]\n# Print the last letter\n`,
        requiredPatterns: ["letters[-1]", "print("],
        hint: "Write print(letters[-1]).",
        solutionCode: `letters = ["a", "b", "c"]\nprint(letters[-1])`,
        expectedOutput: "c"
      },
      {
        id: "task-ds-7",
        title: "Read a Dictionary Value",
        difficulty: "Easy",
        prompt: "Given `book = {\"title\": \"Python\", \"pages\": 50}`, print `book[\"title\"]`.",
        starterCode: `book = {"title": "Python", "pages": 50}\n# Print the title\n`,
        requiredPatterns: ["book[\"title\"]", "print("],
        hint: "Write print(book[\"title\"]).",
        solutionCode: `book = {"title": "Python", "pages": 50}\nprint(book["title"])`,
        expectedOutput: "Python"
      },
      {
        id: "task-ds-8",
        title: "Add a Dictionary Key",
        difficulty: "Easy",
        prompt: "Add `\"grade\": \"A\"` to `student = {\"name\": \"Mia\"}` and print `student`.",
        starterCode: `student = {"name": "Mia"}\n# Add grade and print student\n`,
        requiredPatterns: ["student[\"grade\"]", "\"A\"", "print(student)"],
        hint: "Write student[\"grade\"] = \"A\" and print(student).",
        solutionCode: `student = {"name": "Mia"}\nstudent["grade"] = "A"\nprint(student)`,
        expectedOutput: "{'name': 'Mia', 'grade': 'A'}"
      },
      {
        id: "task-ds-9",
        title: "Sum Numbers in a List",
        difficulty: "Easy",
        prompt: "Print the sum of `marks = [10, 20, 30]` using `sum(marks)`.",
        starterCode: `marks = [10, 20, 30]\n# Print sum of marks\n`,
        requiredPatterns: ["sum(marks)", "print("],
        hint: "Write print(sum(marks)).",
        solutionCode: `marks = [10, 20, 30]\nprint(sum(marks))`,
        expectedOutput: "60"
      },
      {
        id: "task-ds-10",
        title: "Check if Item is in List",
        difficulty: "Easy",
        prompt: "Check `if \"apple\" in fruits:` and print `\"Found\"`.",
        starterCode: `fruits = ["apple", "pear"]\n# Check if "apple" is in fruits\n`,
        requiredPatterns: ["if \"apple\" in fruits:", "print(", "Found"],
        hint: "Write if \"apple\" in fruits: and indented print(\"Found\").",
        solutionCode: `fruits = ["apple", "pear"]\nif "apple" in fruits:\n    print("Found")`,
        expectedOutput: "Found"
      }
    ],
    debugs: [
      {
        id: "debug-ds-1",
        title: "List Position Out of Range",
        buggyCode: `nums = [10, 20, 30]\nprint(nums[3])`,
        errorMessage: "IndexError: list index out of range",
        question: "Why does nums[3] cause an IndexError?",
        options: [
          "Positions are 0, 1, and 2 — position 3 does not exist.",
          "Lists cannot hold numbers.",
          "You must use parentheses nums(3).",
          "Lists start at index 1."
        ],
        correctIndex: 0,
        fixedCode: `nums = [10, 20, 30]\nprint(nums[2])`,
        explanation: "A 3-item list has indexes 0, 1, and 2. The last item is nums[2]."
      },
      {
        id: "debug-ds-2",
        title: "Missing Dictionary Key",
        buggyCode: `user = {"name": "Sam"}\nprint(user["age"])`,
        errorMessage: "KeyError: 'age'",
        question: "Why did user[\"age\"] raise a KeyError?",
        options: [
          "\"age\" is not in the dictionary; use user.get(\"age\", 0) or add \"age\".",
          "Dictionaries cannot store names.",
          "Use curly braces user{\"age\"}.",
          "Missing colon inside print."
        ],
        correctIndex: 0,
        fixedCode: `user = {"name": "Sam"}\nprint(user.get("age", 0))`,
        explanation: "Bracket lookup crashes if the key is missing; .get(key, default) is safe."
      },
      {
        id: "debug-ds-3",
        title: "Using Parentheses Instead of Square Brackets",
        buggyCode: `items = ["a", "b", "c"]\nprint(items(0))`,
        errorMessage: "TypeError: 'list' object is not callable",
        question: "How do you read index 0 from a list?",
        options: [
          "Use square brackets: items[0]",
          "Use curly braces: items{0}",
          "Write 0[items]",
          "Remove print"
        ],
        correctIndex: 0,
        fixedCode: `items = ["a", "b", "c"]\nprint(items[0])`,
        explanation: "List indexing always uses square brackets [ ], not parentheses ( )."
      },
      {
        id: "debug-ds-4",
        title: "Using .add() on a List",
        buggyCode: `nums = [1, 2]\nnums.add(3)\nprint(nums)`,
        errorMessage: "AttributeError: 'list' object has no attribute 'add'",
        question: "Which method adds an item to a list?",
        options: [
          "Use nums.append(3) instead of nums.add(3)",
          "Use nums.plus(3)",
          "Use nums = 3",
          "Remove print"
        ],
        correctIndex: 0,
        fixedCode: `nums = [1, 2]\nnums.append(3)\nprint(nums)`,
        explanation: "Python lists use .append() to add a new item."
      },
      {
        id: "debug-ds-5",
        title: "Saving Result of .append()",
        buggyCode: `nums = [1, 2]\nnums = nums.append(3)\nprint(nums)`,
        errorMessage: "Output Bug: prints 'None' instead of [1, 2, 3]",
        question: "Why did nums become None?",
        options: [
          ".append() updates the list directly and returns None; write just nums.append(3).",
          "3 cannot be appended",
          "nums needs curly braces",
          "Use print(3)"
        ],
        correctIndex: 0,
        fixedCode: `nums = [1, 2]\nnums.append(3)\nprint(nums)`,
        explanation: "Never write nums = nums.append(3); just call nums.append(3)."
      },
      {
        id: "debug-ds-6",
        title: "Missing Comma in List",
        buggyCode: `colors = ["red" "blue"]\nprint(len(colors))`,
        errorMessage: "Output Bug: prints 1 ('redblue') instead of 2",
        question: "Why is the list length 1 instead of 2?",
        options: [
          "Missing comma between \"red\" and \"blue\": [\"red\", \"blue\"].",
          "len() cannot count strings",
          "Use single quotes",
          "Lists must have 3 items"
        ],
        correctIndex: 0,
        fixedCode: `colors = ["red", "blue"]\nprint(len(colors))`,
        explanation: "Separate every list item with a comma."
      },
      {
        id: "debug-ds-7",
        title: "Missing Quotes Around Dictionary Key",
        buggyCode: `car = {brand: "Toyota"}\nprint(car)`,
        errorMessage: "NameError: name 'brand' is not defined",
        question: "Why did {brand: \"Toyota\"} fail?",
        options: [
          "String keys need quotes: {\"brand\": \"Toyota\"}.",
          "Dictionaries use = instead of :",
          "Toyota cannot have quotes",
          "Use [ ] instead of { }"
        ],
        correctIndex: 0,
        fixedCode: `car = {"brand": "Toyota"}\nprint(car)`,
        explanation: "Text keys in a dictionary must be wrapped in quotes."
      },
      {
        id: "debug-ds-8",
        title: "Using = Instead of : in Dictionary",
        buggyCode: `user = {"name" = "Mia"}\nprint(user)`,
        errorMessage: "SyntaxError: cannot assign to literal here",
        question: "How do you separate a key and value in a dictionary?",
        options: [
          "Use a colon : instead of = -> {\"name\": \"Mia\"}",
          "Use a comma",
          "Use ==",
          "Remove quotes"
        ],
        correctIndex: 0,
        fixedCode: `user = {"name": "Mia"}\nprint(user)`,
        explanation: "Dictionary pairs always use a colon: {\"key\": value}."
      },
      {
        id: "debug-ds-9",
        title: "Wrong Method list.len()",
        buggyCode: `nums = [4, 5, 6]\nprint(nums.len())`,
        errorMessage: "AttributeError: 'list' object has no attribute 'len'",
        question: "How do you get the length of a list in Python?",
        options: [
          "Use len(nums), not nums.len()",
          "Use nums.size()",
          "Use nums.count()",
          "Use nums.length"
        ],
        correctIndex: 0,
        fixedCode: `nums = [4, 5, 6]\nprint(len(nums))`,
        explanation: "len() is a built-in function called as len(nums)."
      },
      {
        id: "debug-ds-10",
        title: "Using List Method on Empty List Pop",
        buggyCode: `items = []\nitems.pop()`,
        errorMessage: "IndexError: pop from empty list",
        question: "Why does items.pop() crash here?",
        options: [
          "The list is empty so there is nothing to remove; check if items has elements first.",
          "pop() only works on strings",
          "Empty lists are illegal",
          "Use pop(0)"
        ],
        correctIndex: 0,
        fixedCode: `items = [1]\nitems.pop()`,
        explanation: "You can only pop() from a list that has at least one item."
      }
    ]
  },
  {
    id: "basic-functions",
    level: "Beginner",
    title: "6. Basic Functions (def)",
    description:
      "Create simple reusable commands with def and send answers back with return.",
    estimatedTime: "15 mins",
    lessons: [
      {
        id: "fn-def",
        title: "Making a Simple Function",
        summary: "Save steps under a short name using def.",
        explanation:
          "def lets you group lines under a name. Then you can call that name anytime to run those lines.",
        codeExample: `def say_hi(name):\n    print("Hi", name)\n\nsay_hi("Ava")\nsay_hi("Ben")`,
        expectedOutput: `Hi Ava\nHi Ben`,
        keyTakeaways: [
          "Start a function with def name():.",
          "Don't forget the colon : and 4-space indent.",
          "Call the function using its name with parentheses: say_hi(\"Ava\")."
        ]
      },
      {
        id: "fn-return-basic",
        title: "Returning a Simple Value",
        summary: "Give back a number or word from a function with return.",
        explanation:
          "Use return when you want the function to hand back an answer so you can save it in a variable.",
        codeExample: `def add(a, b):\n    return a + b\n\nans = add(3, 4)\nprint(ans)`,
        expectedOutput: `7`,
        keyTakeaways: [
          "return sends a result back to the caller.",
          "You can save it: ans = add(3, 4).",
          "Without return, a function gives back None."
        ]
      }
    ],
    quiz: [
      {
        id: "q-fn-1",
        question: "Which keyword creates a function in Python?",
        options: ["func", "def", "function", "create"],
        correctIndex: 1,
        explanation: "Python uses def to define a function."
      },
      {
        id: "q-fn-2",
        question: "How do you run (call) a function named `hello`?",
        options: ["hello", "hello()", "call hello", "run hello()"],
        correctIndex: 1,
        explanation: "Include parentheses () to call a function: hello()."
      },
      {
        id: "q-fn-3",
        question: "What does `return` do in a function?",
        options: [
          "Sends a value back to where the function was called",
          "Prints text in red",
          "Deletes the function",
          "Loops forever"
        ],
        correctIndex: 0,
        explanation: "return passes the answer back to the caller."
      },
      {
        id: "q-fn-4",
        question: "What does `def double(n): return n * 2` give for `double(5)`?",
        options: ["5", "7", "10", "25"],
        correctIndex: 2,
        explanation: "5 * 2 equals 10."
      },
      {
        id: "q-fn-5",
        question: "What does a function return if it has NO `return` line?",
        options: ["0", "\"\"", "None", "True"],
        correctIndex: 2,
        explanation: "Without return, Python returns None."
      },
      {
        id: "q-fn-6",
        question: "What goes at the end of `def greet()`?",
        options: ["A colon :", "A semicolon ;", "A dot .", "Nothing"],
        correctIndex: 0,
        explanation: "def lines always end with a colon :."
      },
      {
        id: "q-fn-7",
        question: "Can you call the same function more than once?",
        options: [
          "No, only once",
          "Yes, as many times as you want",
          "Only twice",
          "Only inside a list"
        ],
        correctIndex: 1,
        explanation: "Functions are meant to be reused as many times as needed."
      },
      {
        id: "q-fn-8",
        question: "In `def add(a, b):`, what are `a` and `b`?",
        options: ["Loops", "Parameters (inputs)", "Lists", "Errors"],
        correctIndex: 1,
        explanation: "a and b are parameters that receive input values."
      },
      {
        id: "q-fn-9",
        question: "If you write `def hi(): print(\"Hi\")` and never call `hi()`, what prints?",
        options: ["Hi", "Nothing", "hi", "Error"],
        correctIndex: 1,
        explanation: "Defining a function does not run it until you call hi()."
      },
      {
        id: "q-fn-10",
        question: "Which line saves the result of `add(2, 3)` into `sum_val`?",
        options: [
          "sum_val = add(2, 3)",
          "add(2, 3) = sum_val",
          "sum_val == add(2, 3)",
          "def sum_val = add(2, 3)"
        ],
        correctIndex: 0,
        explanation: "Assign the function call to a variable: sum_val = add(2, 3)."
      }
    ],
    tasks: [
      {
        id: "task-fn-1",
        title: "Double a Number",
        difficulty: "Easy",
        prompt: "Finish `double(n)` so it returns `n * 2`, then print `double(6)`.",
        starterCode: `def double(n):\n    # Return n * 2\n    pass\n\nprint(double(6))`,
        requiredPatterns: ["def double(n):", "return", "n * 2"],
        hint: "Replace pass with: return n * 2.",
        solutionCode: `def double(n):\n    return n * 2\n\nprint(double(6))`,
        expectedOutput: "12"
      },
      {
        id: "task-fn-2",
        title: "Simple Greeting Function",
        difficulty: "Easy",
        prompt: "Write a function `greet()` that prints `\"Hello!\"` and call `greet()`.",
        starterCode: `# Define greet() and call it\n`,
        requiredPatterns: ["def greet():", "print(", "greet()"],
        hint: "Write def greet(): with indented print(\"Hello!\"), then call greet().",
        solutionCode: `def greet():\n    print("Hello!")\n\ngreet()`,
        expectedOutput: "Hello!"
      },
      {
        id: "task-fn-3",
        title: "Add Two Numbers Function",
        difficulty: "Easy",
        prompt: "Write `add(a, b)` that returns `a + b`, and print `add(4, 5)`.",
        starterCode: `def add(a, b):\n    # Return a + b\n    pass\n\nprint(add(4, 5))`,
        requiredPatterns: ["def add(a, b):", "return a + b", "print("],
        hint: "Replace pass with return a + b.",
        solutionCode: `def add(a, b):\n    return a + b\n\nprint(add(4, 5))`,
        expectedOutput: "9"
      },
      {
        id: "task-fn-4",
        title: "Greet by Name",
        difficulty: "Easy",
        prompt: "Write `hello(name)` to print `\"Hi\"` and `name`, then call `hello(\"Mia\")`.",
        starterCode: `def hello(name):\n    # Print Hi and name\n    pass\n\nhello("Mia")`,
        requiredPatterns: ["def hello(name):", "print(", "hello("],
        hint: "Write print(\"Hi\", name) inside hello.",
        solutionCode: `def hello(name):\n    print("Hi", name)\n\nhello("Mia")`,
        expectedOutput: "Hi Mia"
      },
      {
        id: "task-fn-5",
        title: "Square a Number",
        difficulty: "Easy",
        prompt: "Finish `square(x)` so it returns `x * x`, then print `square(5)`.",
        starterCode: `def square(x):\n    # Return x * x\n    pass\n\nprint(square(5))`,
        requiredPatterns: ["def square(x):", "return", "x * x"],
        hint: "Replace pass with return x * x.",
        solutionCode: `def square(x):\n    return x * x\n\nprint(square(5))`,
        expectedOutput: "25"
      },
      {
        id: "task-fn-6",
        title: "Subtract Two Numbers",
        difficulty: "Easy",
        prompt: "Write `sub(a, b)` that returns `a - b`, and print `sub(10, 3)`.",
        starterCode: `def sub(a, b):\n    # Return a - b\n    pass\n\nprint(sub(10, 3))`,
        requiredPatterns: ["def sub(a, b):", "return", "a - b"],
        hint: "Replace pass with return a - b.",
        solutionCode: `def sub(a, b):\n    return a - b\n\nprint(sub(10, 3))`,
        expectedOutput: "7"
      },
      {
        id: "task-fn-7",
        title: "Check Even Function",
        difficulty: "Easy",
        prompt: "Write `is_even(n)` returning `n % 2 == 0`, then print `is_even(8)`.",
        starterCode: `def is_even(n):\n    # Return n % 2 == 0\n    pass\n\nprint(is_even(8))`,
        requiredPatterns: ["def is_even(n):", "return", "n % 2 == 0"],
        hint: "Replace pass with return n % 2 == 0.",
        solutionCode: `def is_even(n):\n    return n % 2 == 0\n\nprint(is_even(8))`,
        expectedOutput: "True"
      },
      {
        id: "task-fn-8",
        title: "Multiply Three Numbers",
        difficulty: "Easy",
        prompt: "Write `triple(n)` returning `n * 3`, and print `triple(4)`.",
        starterCode: `def triple(n):\n    # Return n * 3\n    pass\n\nprint(triple(4))`,
        requiredPatterns: ["def triple(n):", "return", "n * 3"],
        hint: "Replace pass with return n * 3.",
        solutionCode: `def triple(n):\n    return n * 3\n\nprint(triple(4))`,
        expectedOutput: "12"
      },
      {
        id: "task-fn-9",
        title: "Rectangle Area Function",
        difficulty: "Easy",
        prompt: "Write `area(w, h)` returning `w * h`, and print `area(5, 3)`.",
        starterCode: `def area(w, h):\n    # Return w * h\n    pass\n\nprint(area(5, 3))`,
        requiredPatterns: ["def area(w, h):", "return", "w * h"],
        hint: "Replace pass with return w * h.",
        solutionCode: `def area(w, h):\n    return w * h\n\nprint(area(5, 3))`,
        expectedOutput: "15"
      },
      {
        id: "task-fn-10",
        title: "Default Greeting Name",
        difficulty: "Easy",
        prompt: "Write `welcome(name=\"Friend\")` to print `\"Welcome\"` and `name`, then call `welcome()`.",
        starterCode: `def welcome(name="Friend"):\n    # Print Welcome and name\n    pass\n\nwelcome()`,
        requiredPatterns: ["def welcome(name=\"Friend\"):", "print(", "welcome()"],
        hint: "Write print(\"Welcome\", name) inside welcome.",
        solutionCode: `def welcome(name="Friend"):\n    print("Welcome", name)\n\nwelcome()`,
        expectedOutput: "Welcome Friend"
      }
    ],
    debugs: [
      {
        id: "debug-fn-1",
        title: "Forgot return in Function",
        buggyCode: `def square(x):\n    ans = x * x\n\nprint(square(4))`,
        errorMessage: "Output Bug: prints 'None' instead of '16'",
        question: "Why did square(4) print None instead of 16?",
        options: [
          "The function calculated ans, but forgot `return ans`.",
          "x * x is invalid syntax.",
          "4 must be a string.",
          "def cannot do math."
        ],
        correctIndex: 0,
        fixedCode: `def square(x):\n    ans = x * x\n    return ans\n\nprint(square(4))`,
        explanation: "Add return ans so the function sends 16 back to print()."
      },
      {
        id: "debug-fn-2",
        title: "Forgot Colon After def",
        buggyCode: `def greet()\n    print("Hi")`,
        errorMessage: "SyntaxError: expected ':'",
        question: "What is missing on the `def greet()` line?",
        options: [
          "A colon : at the end: def greet():",
          "A parameter inside ()",
          "A return statement",
          "Quotes around greet"
        ],
        correctIndex: 0,
        fixedCode: `def greet():\n    print("Hi")`,
        explanation: "Every def line must end with a colon :."
      },
      {
        id: "debug-fn-3",
        title: "Forgot Parentheses When Calling Function",
        buggyCode: `def say_hi():\n    print("Hi!")\n\nsay_hi`,
        errorMessage: "Output Bug: nothing prints on the screen",
        question: "Why didn't say_hi print anything?",
        options: [
          "You need parentheses () to call it: say_hi()",
          "say_hi needs a return",
          "Underscores cannot be in function names",
          "Put say_hi in quotes"
        ],
        correctIndex: 0,
        fixedCode: `def say_hi():\n    print("Hi!")\n\nsay_hi()`,
        explanation: "Always add () after the function name to run it."
      },
      {
        id: "debug-fn-4",
        title: "Calling Function Before Defining It",
        buggyCode: `hello()\n\ndef hello():\n    print("Hello")`,
        errorMessage: "NameError: name 'hello' is not defined",
        question: "Why does calling `hello()` first fail?",
        options: [
          "Define the function with def before calling hello().",
          "hello needs a parameter",
          "Put hello in quotes",
          "Add return"
        ],
        correctIndex: 0,
        fixedCode: `def hello():\n    print("Hello")\n\nhello()`,
        explanation: "Python reads top to bottom, so define a function above where you call it."
      },
      {
        id: "debug-fn-5",
        title: "Wrong Number of Arguments",
        buggyCode: `def add(a, b):\n    return a + b\n\nprint(add(5))`,
        errorMessage: "TypeError: add() missing 1 required positional argument: 'b'",
        question: "Why did add(5) raise a TypeError?",
        options: [
          "add needs two values (a and b), like add(5, 3).",
          "add cannot return a + b",
          "5 needs quotes",
          "Remove b from def"
        ],
        correctIndex: 0,
        fixedCode: `def add(a, b):\n    return a + b\n\nprint(add(5, 3))`,
        explanation: "Pass one value for each parameter in the function."
      },
      {
        id: "debug-fn-6",
        title: "Missing Indentation Inside Function",
        buggyCode: `def show():\nprint("Ready")`,
        errorMessage: "IndentationError: expected an indented block",
        question: "How do you fix this IndentationError?",
        options: [
          "Add 4 spaces before print(\"Ready\")",
          "Remove the colon",
          "Remove ()",
          "Use def Show"
        ],
        correctIndex: 0,
        fixedCode: `def show():\n    print("Ready")`,
        explanation: "Lines inside a function must be indented with 4 spaces."
      },
      {
        id: "debug-fn-7",
        title: "Using `function` Instead of `def`",
        buggyCode: `function greet():\n    print("Hi")`,
        errorMessage: "SyntaxError: invalid syntax",
        question: "What keyword does Python use to create functions?",
        options: [
          "Replace `function` with `def`",
          "Replace `function` with `func`",
          "Replace `function` with `make`",
          "Remove the colon"
        ],
        correctIndex: 0,
        fixedCode: `def greet():\n    print("Hi")`,
        explanation: "Python always uses def to define a function."
      },
      {
        id: "debug-fn-8",
        title: "Code After return Is Never Reached",
        buggyCode: `def calc(x):\n    return x + 1\n    print("Done")`,
        errorMessage: "Output Bug: 'Done' never prints",
        question: "Why doesn't print(\"Done\") run?",
        options: [
          "return exits the function right away; put print(\"Done\") before return.",
          "Done needs single quotes",
          "x + 1 is wrong",
          "Functions cannot contain print()"
        ],
        correctIndex: 0,
        fixedCode: `def calc(x):\n    print("Done")\n    return x + 1`,
        explanation: "As soon as Python hits return, the function ends immediately."
      },
      {
        id: "debug-fn-9",
        title: "Reading Local Variable Outside Function",
        buggyCode: `def make_num():\n    secret = 7\n\nmake_num()\nprint(secret)`,
        errorMessage: "NameError: name 'secret' is not defined",
        question: "Why is `secret` not found outside `make_num()`?",
        options: [
          "Variables created inside a function stay inside it; return secret instead.",
          "secret must be 0",
          "make_num cannot be called",
          "Put secret in quotes"
        ],
        correctIndex: 0,
        fixedCode: `def make_num():\n    secret = 7\n    return secret\n\nprint(make_num())`,
        explanation: "Variables made inside a function are local—use return to send the value out."
      },
      {
        id: "debug-fn-10",
        title: "Using return Outside a Function",
        buggyCode: `x = 5\nreturn x`,
        errorMessage: "SyntaxError: 'return' outside function",
        question: "Why did `return x` fail here?",
        options: [
          "return can only be used inside a def function; use print(x) at top level.",
          "x needs quotes",
          "Use Return in uppercase",
          "Add parentheses around x"
        ],
        correctIndex: 0,
        fixedCode: `def get_x():\n    x = 5\n    return x\n\nprint(get_x())`,
        explanation: "return only works inside a function created with def."
      }
    ]
  }
];

export default pythonTopics;
