// 8 rows. Row i has numbers 1 to i
for (let i = 1; i <= 8; i++) { // 8 rows
    let row = "";
    for (let j = 1; j <= i; j++) { // Add numbers 1 to i
        row += j;
    }
    console.log(row);
}
