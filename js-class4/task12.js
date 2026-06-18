// 5 rows. Row i has i+3 spaces then i number of 8's
for (let i = 1; i <= 5; i++) { // 5 rows
    let row = "";
    for (let space = 1; space <= 5 - i; space++) {
        row += " ";
    }
    // Add 8's: 1,2,3,4,5 times
    for (let j = 1; j <= i; j++) {
        row += "8";
    }
    console.log(row);
}