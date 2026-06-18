// Test case 1
let num1 = 48;
let num2 = 18;

// Find smaller number, GCD can't be bigger than it
let min = num1 < num2 ? num1 : num2;
let gcd = 1;

for (let i = 1; i <= min; i++) {
    // Check if i divides both numbers with no remainder
    if (num1 % i === 0 && num2 % i === 0) {
        gcd = i; // Keep updating, last one is biggest
    }
}
console.log(`The GCD of ${num1} and ${num2} is ${gcd}`); // 6

// Test case 2
num1 = 100; num2 = 75;
// Same code → GCD = 25

// Test case 3  
num1 = 17; num2 = 13;
// Same code → GCD = 1