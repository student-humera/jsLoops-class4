for (let i = 5; i >= 1; i--) { // 5 rows, i = 5,4,3,2,1
    let row = "";
    for (let j = 1; j <= i; j++) { // Add i stars
        row += "* ";
    }
    console.log(row.trim()); // trim removes last space
}