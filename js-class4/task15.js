// Column1: 1 to 6
// Column2: 9 down to 4  
// Column3: 0,2,4,6,8,10
for (let i = 1; i <= 6; i++) {
    let col1 = i;           // 1,2,3,4,5,6
    let col2 = 10 - i;      // 9,8,7,6,5,4
    let col3 = (i - 1) * 2; // 0,2,4,6,8,10
    console.log(col1 + " " + col2 + " " + col3);
}