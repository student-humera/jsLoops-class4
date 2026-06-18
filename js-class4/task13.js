// Each line: number * 9 + decreasing_digit = all_8s
console.log("0 * 9 + 8  = 8"); // First line is fixed

let num = ""; // Start with empty string
for (let i = 1; i <= 8; i++) { // 8 more lines
    num += i; // Build 9, 98, 987, ...
    let add = 8 - i; // 7,6,5...0
    let result = Number(num) * 9 + add;
    console.log(`${num} * 9 + ${add}  = ${result}`);
}