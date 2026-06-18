// 9 rows. Row i starts at 9, goes down to 10-i
for (let i = 1; i <= 9; i++) { // 9 rows
    let row = "";
    for (let j = 9; j >= 10 - i; j--) { 
        row += j;
    }
    console.log(row);
}
