for (let i = 1; i <= 100; i++) {
    // Check multiple of both 3 AND 5 first
    if (i % 3 === 0 && i % 5 === 0) { // % gives remainder
        console.log("FizzBuzz"); // 15,30,45...
    } else if (i % 3 === 0) { // Only multiple of 3
        console.log("Fizz"); // 3,6,9...
    } else if (i % 5 === 0) { // Only multiple of 5
        console.log("Buzz"); // 5,10,20...
    } else {
        console.log(i); // All other numbers
    }
}

/*Shorter way using string building
for (let i = 1; i <= 100; i++) {
    let output = "";
    if (i % 3 === 0) output += "Fizz";
    if (i % 5 === 0) output += "Buzz";
    console.log(output || i); // if output empty, print i
}*/