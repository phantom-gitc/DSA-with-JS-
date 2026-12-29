// ==========================================
// Do-While Loop Practice
// ==========================================

// Q1: Repeat Hello using Do-While
function repeatMessage(count) {
  let messages = [];
  let i = 0;
  do {
    messages.push("Namaste Doston");
    i++;
  } while (i < count);
  return messages;
}

console.log("Q1 Repeat Hello:", repeatMessage(3));


// Q2: Guess the Number Game Simulation
function simulateGuessTheNumber(target, guesses) {
  let log = [];
  let index = 0;
  let won = false;

  do {
    let guess = guesses[index];
    if (guess === undefined) break;

    if (guess > target) {
      log.push(`Guess ${guess}: Number is too high`);
    } else if (guess < target) {
      log.push(`Guess ${guess}: Number is too low`);
    } else {
      log.push(`Guess ${guess}: Correct! 🤩`);
      won = true;
      break;
    }
    index++;
  } while (index < guesses.length);

  return { won, log };
}

console.log("Q2 Guess The Number Simulation:", simulateGuessTheNumber(42, [20, 60, 42]));


// Q3: Calculator
function calculate(num1, num2, operator) {
  switch (operator) {
    case "+":
      return num1 + num2;
    case "-":
      return num1 - num2;
    case "*":
      return num1 * num2;
    case "/":
      return num2 !== 0 ? num1 / num2 : "Cannot divide by zero";
    case "%":
      return num1 % num2;
    default:
      return "Invalid operator";
  }
}

console.log("Q3 Calculator (10 + 5):", calculate(10, 5, "+"));
console.log("Q3 Calculator (10 / 2):", calculate(10, 2, "/"));
console.log("Q3 Calculator (10 * 3):", calculate(10, 3, "*"));


// Q4: Count Digits using Do-While
function countDigits(number) {
  let remaining = Math.abs(number);
  let count = 0;

  do {
    count++;
    remaining = Math.floor(remaining / 10);
  } while (remaining > 0);

  return count;
}

console.log("Q4 Count Digits (5832):", countDigits(5832));
console.log("Q4 Count Digits (0):", countDigits(0));


// Q5: Factorial using a For Loop
function factorial(number) {
  if (!Number.isInteger(number) || number < 0) {
    return "Factorial is not defined for negative or non-integer numbers";
  }

  let result = 1;
  for (let i = 2; i <= number; i++) {
    result *= i;
  }
  return result;
}

console.log("Q5 Factorial (5):", factorial(5));
console.log("Q5 Factorial (0):", factorial(0));
