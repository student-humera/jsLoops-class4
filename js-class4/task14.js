// Each line: number * 8 + row_number = decreasing_digits
let num = "";
for (let i = 1; i <= 9; i++) { // 9 lines
    num += i; // Build 1, 12, 123, ...
    let result = Number(num) * 8 + i;
    console.log(`${num} x 8 + ${i} =  ${result}`);
}