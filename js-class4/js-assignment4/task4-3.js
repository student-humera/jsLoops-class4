let count = 1;
for (let i = 5; i >= 1; i--) { // 5 rows, i = 5,4,3,2,1
    let row = "";
    for (let j = 1; j <= i; j++) { // Row 1 has 5 nums, row 2 has 4 nums...
        row += count + "  ";
        count++;
    }
    console.log(row);
}