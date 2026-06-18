let count = 1; // Number to print, keeps increasing
for (let i = 1; i <= 5; i++) { // 5 rows
    let row = "";
    for (let j = 1; j <= i; j++) { // Row 1 has 1 num, row 2 has 2 nums...
        row += count + "  "; // Add 2 spaces for formatting
        count++; // Next number
    }
    console.log(row);
}