let sum = 0; // Start at 0

// Loop from 1 to 999, not including 1000
for (let i = 1; i < 1000; i++) {
    // || means OR. Check if multiple of 3 OR 5
    if (i % 3 === 0 || i % 5 === 0) {
        sum += i; // Add to sum: sum = sum + i
    }
}
console.log("The sum of all multiples of 3 and 5 below 1000 is " + sum); // 233168