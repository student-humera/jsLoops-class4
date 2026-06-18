// 5 rows. Row i has numbers 1 to 6-i
for (let i = 5; i >= 1; i--) { // i goes 5,4,3,2,1
    let row = "";
    for (let j = 1; j <= i; j++) { // Add numbers 1 to i
        row += j;
    }
    console.log(row);
}
