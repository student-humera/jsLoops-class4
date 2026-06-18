for (let i = 1; i <= 1000; i++) {
    let output = ""; // Build string for each number
    
    if (i % 2 === 0) output += "Foo"; // Multiple of 2
    if (i % 3 === 0) output += "Fizz"; // Multiple of 3
    if (i % 5 === 0) output += "Buzz"; // Multiple of 5
    if (i % 7 === 0) output += "Bar"; // Multiple of 7
    
    // If output is empty, no condition matched, so print number
    // || means OR: print output if it exists, else print i
    console.log(output || i);
}

// Examples:
// 6 → FooFizz, 15 → FizzBuzz, 14 → FooBar, 30 → FooFizzBuzz, 210 → FooFizzBuzzBar